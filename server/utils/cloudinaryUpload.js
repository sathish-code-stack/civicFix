import { cloudinary } from '../configs/cloudinary.js';

/**
 * Upload an in-memory file buffer to Cloudinary and return its secure URL.
 */
export const uploadBufferToCloudinary = (buffer, folder = 'civic-issues') =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: 'image' },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      }
    );
    stream.end(buffer);
  });

/**
 * Upload several buffers in parallel and return their secure URLs.
 */
export const uploadManyToCloudinary = async (files = [], folder = 'civic-issues') => {
  const urls = [];
  for (const file of files) {
    const url = await uploadBufferToCloudinary(file.buffer, folder);
    urls.push(url);
  }
  return urls;
};