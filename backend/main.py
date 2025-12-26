"""
Simple FastAPI backend for floor plan generation.
Main application entry point with route registration.
"""

import os
import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

# Load environment variables from .env (if present)
load_dotenv()

# Import the generate floor plan router
from routes.generate_floor_plan import router as generate_floor_plan_router

# Get environment variables
HOST = os.getenv("HOST", "0.0.0.0")
PORT = int(os.getenv("PORT", "8000"))
CORS_ORIGINS_STR = os.getenv("CORS_ORIGINS_STR", "http://localhost:3000")
CORS_ORIGINS = [origin.strip() for origin in CORS_ORIGINS_STR.split(",")]

# FastAPI app
app = FastAPI(title="Floor Plan Generator", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(generate_floor_plan_router)

@app.get("/")
async def root():
    """Get API information."""
    return {
        "message": "Floor Plan Generator API",
        "status": "running",
        "endpoints": {
            "POST /generate-floor-plan": "Generate complete floor plan with image"
        }
    }

@app.get("/health")
async def health():
    """Health check endpoint."""
    return {"status": "healthy"}


if __name__ == "__main__":
    uvicorn.run(app, host=HOST, port=PORT)