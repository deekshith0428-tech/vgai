const multer = require('multer');
const ApiResponse = require('../utils/apiResponse');

// Configure multer for memory storage (buffers passed directly to Gemini & DB data URI)
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file format. Only JPEG, PNG, and WebP images are allowed.'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
});

const uploadSingleImage = (fieldname) => (req, res, next) => {
  const uploadHandler = upload.single(fieldname);
  uploadHandler(req, res, (err) => {
    if (err) {
      if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
          return ApiResponse.error(res, 'File too large. Maximum size allowed is 10MB.', 400);
        }
        return ApiResponse.error(res, `Upload error: ${err.message}`, 400);
      }
      return ApiResponse.error(res, err.message, 400);
    }
    next();
  });
};

module.exports = {
  uploadSingleImage,
};
