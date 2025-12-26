"""
Gradio route for floor plan generation.
"""

import os
import json
import base64
from datetime import datetime
from typing import Dict, Any, List, Optional

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
try:
    from gradio_client import Client
except Exception as e:
    Client = None
    print(f"Warning: gradio_client import failed: {e}")

from utils.generate_image import generate_architectural_floor_plan_image
from utils.upload_to_cloudinary import upload_image_to_cloudinary

# Gradio API URL from environment
GRADIO_URL = os.getenv("GRADIO_URL", "https://unwinning-nematological-latoya.ngrok-free.dev/")

router = APIRouter()

# Pydantic models
class Point(BaseModel):
    x: float
    z: float

class Room(BaseModel):
    id: str
    roomType: str
    floorPolygon: List[Point]
    centroid: Optional[Point] = None
    area: Optional[float] = None

class HouseData(BaseModel):
    metadata: Optional[Dict[str, Any]] = None
    house_bbox: Optional[Dict[str, Any]] = None
    rooms: List[Room]
    edges: Optional[List[Dict[str, Any]]] = None

class PlanInput(BaseModel):
    width: float
    length: float
    bedrooms: int
    bathrooms: int
    kitchens: int
    livingRooms: int

class PlanOutput(BaseModel):
    width: float
    length: float
    bedrooms: int
    bathrooms: int
    kitchens: int
    livingRooms: int
    totalArea: float
    generatedAt: str
    message: str
    floorPlanLayout: Optional[Dict[str, Any]] = None
    floorPlanImageUrl: Optional[str] = None
    floorPlanImageCloudinaryUrl: Optional[str] = None


@router.post("/generate-floor-plan", response_model=PlanOutput)
async def generate_complete_floor_plan(request: PlanInput):
    """
    Generate a complete floor plan with image using Gradio AI.

    This endpoint:
    1. Calls Gradio AI to generate floor plan layout
    2. Generates architectural floor plan image
    3. Uploads image to Cloudinary
    """
    try:
        print("=" * 50)
        print("🏠 RECEIVED FLOOR PLAN GENERATION REQUEST")
        print("=" * 50)
        print(f"Width: {request.width} m")
        print(f"Length: {request.length} m")
        print(f"Bedrooms: {request.bedrooms}")
        print(f"Bathrooms: {request.bathrooms}")
        print(f"Kitchens: {request.kitchens}")
        print(f"Living Rooms: {request.livingRooms}")
        print("=" * 50)

        # Build room_types array
        room_types = []

        # Add bedrooms
        for i in range(request.bedrooms):
            room_types.append("bedroom")

        # Add bathrooms
        for i in range(request.bathrooms):
            room_types.append("bathroom")

        # Add kitchens
        for i in range(request.kitchens):
            room_types.append("kitchen")

        # Add living rooms
        for i in range(request.livingRooms):
            room_types.append("living_room")

        # Calculate totals
        total_rooms = len(room_types)
        total_area = request.width * request.length

        input_data = {
            "room_types": room_types,
            "total_rooms": total_rooms,
            "house_width": request.width,
            "house_height": request.length,
            "total_area": total_area
        }

        # Convert to JSON string for Gradio
        user_input = json.dumps(input_data)

        print("🔄 Sending request to Gradio API...")
        # Log and save the payload we'll send to Gradio for debugging
        try:
            print("-- Gradio payload (JSON) --")
            print(user_input)
            os.makedirs(os.path.join(os.getcwd(), "tmp"), exist_ok=True)
            with open(os.path.join(os.getcwd(), "tmp", f"gradio_payload_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json"), "w", encoding="utf-8") as f:
                f.write(json.dumps(input_data, ensure_ascii=False, indent=2))
        except Exception as _:
            pass

        result = None
        # Call Gradio API with retries if client is available
        if Client is not None:
            max_retries = 3
            retry_delay = 2  # seconds
            
            for attempt in range(max_retries):
                try:
                    print(f"Gradio API attempt {attempt + 1}/{max_retries}...")
                    client = Client(GRADIO_URL)
                    
                    # First attempt: Try to view API info to discover available endpoints
                    if attempt == 0:
                        try:
                            print("🔍 Discovering available Gradio endpoints...")
                            api_info = client.view_api(return_info=True)
                            print(f"Available endpoints: {api_info}")
                        except Exception as info_err:
                            print(f"Could not retrieve API info: {info_err}")
                    
                    # Try multiple endpoint patterns - Gradio API can vary
                    api_names_to_try = [
                        "/generate_floorplan",
                        "generate_floorplan",
                        "/predict",
                        "predict",
                        "/generate",
                        "generate",
                        "/api/predict",
                        None  # Try default endpoint (no api_name)
                    ]
                    
                    for api_name in api_names_to_try:
                        try:
                            if api_name is None:
                                print("Trying default endpoint (no api_name)...")
                                result = client.predict(user_input)
                            else:
                                result = client.predict(user_input, api_name=api_name)
                            print(f"✅ Gradio predict succeeded with api_name={api_name}")
                            break
                        except Exception as predict_err:
                            error_msg = str(predict_err)
                            if "Cannot find a function" in error_msg or "not found" in error_msg.lower():
                                print(f"API endpoint {api_name} not found, trying next...")
                                continue
                            else:
                                print(f"Gradio predict with api_name={api_name} failed: {error_msg}")
                                # For other errors (connection, timeout), break and retry
                                break
                    
                    # If we got a result, break the retry loop
                    if result is not None:
                        break
                    
                    # If this wasn't the last attempt, wait before retrying
                    if attempt < max_retries - 1:
                        print(f"Retrying in {retry_delay} seconds...")
                        import time
                        time.sleep(retry_delay)
                        
                except Exception as gr_err:
                    print(f"Gradio client connection failed (attempt {attempt + 1}): {gr_err}")
                    if attempt < max_retries - 1:
                        import time
                        time.sleep(retry_delay)
                    else:
                        result = None
        else:
            print("Gradio client not available; skipping remote call")

        gradio_output = None

        if result is not None:
            print("✅ Received response from Gradio")
            # Log raw result object and attempt to save it for inspection
            try:
                print("-- Raw Gradio result (repr) --")
                print(repr(result))

                # Extract common payload shapes from gradio result
                raw_out = getattr(result, "data", result)

                # Try to serialize and save the raw response
                try:
                    serial = json.dumps(raw_out, ensure_ascii=False, indent=2)
                except Exception:
                    serial = str(raw_out)

                try:
                    os.makedirs(os.path.join(os.getcwd(), "tmp"), exist_ok=True)
                    with open(
                        os.path.join(os.getcwd(), "tmp", f"gradio_response_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json"),
                        "w",
                        encoding="utf-8",
                    ) as f:
                        f.write(serial)
                except Exception:
                    pass

                # Parse the response into a Python object if it's a JSON string
                try:
                    if isinstance(raw_out, str):
                        gradio_output = json.loads(raw_out)
                    else:
                        gradio_output = raw_out
                except Exception as parse_err:
                    print(f"Failed to parse Gradio output as JSON: {parse_err}")
                    gradio_output = None

            except Exception as log_err:
                print(f"Error while processing Gradio result: {log_err}")
                gradio_output = None

        # If Gradio didn't return valid output, return an error to the client
        if not gradio_output:
            print("❌ Gradio did not return a valid floor plan layout; returning error to client")
            raise HTTPException(status_code=502, detail="Gradio did not return a valid floor plan layout")

        # Generate floor plan image
        floor_plan_image_url = None
        cloudinary_url = None

        if gradio_output and gradio_output.get('rooms') and len(gradio_output['rooms']) > 0:
            try:
                print("🎨 Generating floor plan image...")

                # Generate architectural image
                image_bytes = generate_architectural_floor_plan_image(gradio_output)
                print("✅ Floor plan image generated successfully")

                # Upload to Cloudinary
                print("☁️  Uploading image to Cloudinary...")
                cloudinary_url = await upload_image_to_cloudinary(
                    image_bytes,
                    folder="floorplans",
                    public_id=f"floorplan_{datetime.now().strftime('%Y%m%d_%H%M%S')}"
                )
                print(f"✅ Image uploaded to Cloudinary: {cloudinary_url}")

                # Create base64 data URL for local use
                base64_image = base64.b64encode(image_bytes).decode('utf-8')
                floor_plan_image_url = f"data:image/png;base64,{base64_image}"

            except Exception as image_error:
                print(f"❌ Failed to generate/upload floor plan image: {image_error}")
                # Continue without image - don't fail the entire request

        # Return the complete response
        response = PlanOutput(
            width=request.width,
            length=request.length,
            bedrooms=request.bedrooms,
            bathrooms=request.bathrooms,
            kitchens=request.kitchens,
            livingRooms=request.livingRooms,
            totalArea=total_area,
            generatedAt=datetime.now().isoformat(),
            message=f"Complete floor plan generated successfully for {total_area:.2f} sq m area",
            floorPlanLayout=gradio_output,
            floorPlanImageUrl=floor_plan_image_url,
            floorPlanImageCloudinaryUrl=cloudinary_url
        )

        print("✅ Complete floor plan generation finished successfully")
        return response

    except Exception as error:
        print(f"❌ ERROR in floor plan generation: {error}")
        raise HTTPException(
            status_code=500,
            detail=f"Failed to generate floor plan: {str(error)}"
        )