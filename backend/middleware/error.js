/**
 * Error Handling Middleware
 * Catches all errors and sends proper error responses
 * 
 * This runs last in the middleware chain to catch any errors
 * that happened during request processing
 */

/**
 * Not Found Handler
 * Runs when a route doesn't exist
 */
const notFound = (req, res, next) => {
  const error = new Error(`Route not found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

/**
 * General Error Handler
 * Catches all errors and formats them nicely
 */
const errorHandler = (err, req, res, next) => {
  // Default to 500 Internal Server Error if no status code set
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    success: false,
    message: err.message,
    // Include stack trace only in development mode for debugging
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

/**
 * Async Error Wrapper
 * Wraps async route handlers to catch errors automatically
 * 
 * Usage: asyncHandler(async (req, res) => { ... })
 * Instead of having try-catch in every controller
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

/**
 * Mongoose/MongoDB Error Handler
 * Converts MongoDB errors to user-friendly messages
 */
const mongooseErrorHandler = (err, req, res, next) => {
  // Duplicate key error (e.g., email already exists)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    const value = err.keyValue[field];
    return res.status(400).json({
      success: false,
      message: `${field.charAt(0).toUpperCase() + field.slice(1)} '${value}' already exists`,
    });
  }

  // Validation error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((error) => error.message);
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: messages,
    });
  }

  // Cast error (e.g., invalid ID format)
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: `Invalid ${err.path}: ${err.value}`,
    });
  }

  // Pass to general error handler
  next(err);
};

/**
 * Validation Error Handler
 * Handles Joi validation errors
 */
const validationErrorHandler = (err) => {
  if (err.isJoi) {
    return {
      success: false,
      message: 'Validation failed',
      errors: err.details.map((detail) => detail.message),
    };
  }
  return null;
};

module.exports = {
  notFound,
  errorHandler,
  asyncHandler,
  mongooseErrorHandler,
  validationErrorHandler,
};
