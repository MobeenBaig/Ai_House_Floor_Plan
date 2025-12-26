"""
Cloudinary utilities for image upload and storage.
"""

import os
from typing import Optional
from io import BytesIO

async def upload_image_to_cloudinary(
    image_bytes: bytes,
    folder: str = "floorplans",
    public_id: Optional[str] = None
) -> Optional[str]:
    """Upload image bytes to Cloudinary.

    Import `cloudinary` lazily so the module import won't fail at module
    import time if the virtualenv isn't activated. Provides a clear
    error message directing the developer to install dependencies.
    """
    try:
        import cloudinary
        import cloudinary.uploader
    except Exception as imp_err:
        msg = (
            "cloudinary module is not available. Skipping Cloudinary upload.\n"
            "To enable uploading, activate the backend virtualenv and install requirements:\n"
            "  cd backend; .venv\\Scripts\\activate; pip install -r requirements.txt"
        )
        print(msg)
        return None

    # Read credentials from environment and validate before attempting upload
    cloud_name = os.getenv("CLOUDINARY_CLOUD_NAME")
    api_key = os.getenv("CLOUDINARY_API_KEY")
    api_secret = os.getenv("CLOUDINARY_API_SECRET")

    missing = [k for k, v in (("CLOUDINARY_CLOUD_NAME", cloud_name), ("CLOUDINARY_API_KEY", api_key), ("CLOUDINARY_API_SECRET", api_secret)) if not v]
    if missing:
        print(f"Cloudinary credentials missing: {', '.join(missing)}. Skipping upload.")
        return None

    # Configure Cloudinary from environment variables
    cloudinary.config(
        cloud_name=cloud_name,
        api_key=api_key,
        api_secret=api_secret,
    )

    try:
        image_buffer = BytesIO(image_bytes)

        upload_options = {
            "folder": folder,
            "resource_type": "image",
            "transformation": [
                {"quality": "auto"},
                {"fetch_format": "auto"}
            ]
        }

        if public_id:
            upload_options["public_id"] = public_id

        result = cloudinary.uploader.upload(image_buffer, **upload_options)

        url = result.get("secure_url")
        print(f"Successfully uploaded image to Cloudinary: {url}")
        return url

    except Exception as error:
        print(f"Failed to upload image to Cloudinary: {error}")
        # Don't raise here; return None so the API can continue returning the
        # locally-generated image (base64) even if Cloudinary upload fails.
        return None