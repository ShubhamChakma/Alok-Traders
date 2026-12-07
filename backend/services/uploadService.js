import {
  configureCloudinary,
} from "../config/cloudinary.js";

export async function uploadImage(buffer) {
  if (
    !process.env.CLOUDINARY_CLOUD_NAME ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET
  ) {
    const error = new Error(
      "Cloudinary is not configured"
    );

    error.status = 503;
    throw error;
  }

  const cloudinary = configureCloudinary();

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "alok-traders",
        resource_type: "image",
        allowed_formats: ["jpg", "jpeg", "png", "webp"],
      },

      (error, result) => {
        if (error) {
          return reject(error);
        }

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
        });
      }
    );

    stream.end(buffer);
  });
}

export async function deleteImage(publicId) {
  if (!publicId?.startsWith("alok-traders/")) {
    return;
  }

  const cloudinary = configureCloudinary();

  return cloudinary.uploader.destroy(publicId);
}