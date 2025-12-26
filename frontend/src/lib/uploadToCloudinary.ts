import cloudinary from './cloudinary';

/**
 * Upload an image to Cloudinary from a URL
 * @param imageUrl - The URL of the image to upload
 * @param folder - The folder in Cloudinary to store the image (default: 'profile-images')
 * @returns The secure URL of the uploaded image
 */
export async function uploadImageFromUrl(
  imageUrl: string,
  folder: string = 'profile-images'
): Promise<string> {
  try {
    const result = await cloudinary.uploader.upload(imageUrl, {
      folder: folder,
      resource_type: 'image',
      transformation: [
        { width: 400, height: 400, crop: 'fill', gravity: 'face' },
        { quality: 'auto' },
        { fetch_format: 'auto' }
      ]
    });

    return result.secure_url;
  } catch (error) {
    console.error('Error uploading image to Cloudinary:', error);
    throw error;
  }
}

/**
 * Upload an image to Cloudinary from a base64 data URI or raw base64 string
 * @param base64Data - data URI (data:image/png;base64,...) or raw base64
 * @param folder - target folder in Cloudinary
 * @returns secure URL of the uploaded image
 */
export async function uploadBase64Image(
  base64Data: string,
  folder: string = 'floorplans'
): Promise<string> {
  try {
    // If caller passed a raw base64 string (no data: prefix) — try to detect and add data URI
    const normalized = base64Data.startsWith('data:') ? base64Data : `data:image/png;base64,${base64Data}`;

    const result = await cloudinary.uploader.upload(normalized, {
      folder,
      resource_type: 'image',
      transformation: [
        { quality: 'auto' },
        { fetch_format: 'auto' }
      ]
    });

    return result.secure_url;
  } catch (error) {
    console.error('Error uploading base64 image to Cloudinary:', error);
    throw error;
  }
}
