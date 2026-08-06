const ApiResponse = require('../utils/apiResponse');
const env = require('../config/env');

const errorHandler = (err, req, res, next) => {
  console.error(`[Global Error Handler] ${err.name}: ${err.message}`);
  if (err.stack && env.nodeEnv === 'development') {
    console.error(err.stack);
  }

  // Handle Mongoose Duplicate Key Error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    return ApiResponse.error(
      res,
      `An account with that ${field} already exists.`,
      400,
      [`Duplicate value for ${field}`]
    );
  }

  // Handle Mongoose Validation Error
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => e.message);
    return ApiResponse.error(res, 'Validation Error', 400, errors);
  }

  // Handle JWT Error
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return ApiResponse.error(res, 'Invalid or expired authentication token.', 401);
  }

  // Handle Zod Error
  if (err.name === 'ZodError') {
    const errors = err.errors.map((e) => `${e.path.join('.')}: ${e.message}`);
    return ApiResponse.error(res, 'Input Validation Failed', 400, errors);
  }

  const statusCode = err.statusCode || 500;
  const message = err.isOperational ? err.message : 'Internal Server Error';
  
  return ApiResponse.error(
    res,
    message,
    statusCode,
    env.nodeEnv === 'development' ? [err.message] : []
  );
};

module.exports = errorHandler;
