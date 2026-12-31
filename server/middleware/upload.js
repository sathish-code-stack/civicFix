import multer from 'multer';

/**
 * Files are kept in memory and uploaded directly to Cloudinary
 * by the controllers (no local disk storage).
 */
const storage = multer.memoryStorage();

export const upload = multer({
  storage,
  limits: { files: 3, fileSize: 5 * 1024 * 1024 }, // max 3 files, 5 MB each
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Only image files are allowed'));
  },
});