const { validate, validationErrorHandler } = require('../utils/validation');

/**
 * Validation Middleware Factory
 * Creates middleware that validates request data against a Joi schema
 * 
 * How it works:
 * 1. Takes a Joi schema as input
 * 2. Returns a middleware function
 * 3. Middleware validates req.body against the schema
 * 4. If valid, continues to next middleware
 * 5. If invalid, sends error response
 * 
 * Usage:
 * router.post('/signup', validateRequest(registerSchema), authController.register);
 */

/**
 * Validate request body
 * @param {object} schema - Joi schema to validate against
 * @returns {function} - Express middleware function
 */
const validateRequest = (schema) => {
  return (req, res, next) => {
    // Validate the request body
    const { error, value } = validate(schema, req.body);

    if (error) {
      // Format validation errors nicely
      const errorResponse = validationErrorHandler(error);
      return res.status(400).json(errorResponse);
    }

    // Replace req.body with validated and sanitized data
    req.body = value;

    // Continue to next middleware/controller
    next();
  };
};

/**
 * Validate request query parameters
 * @param {object} schema - Joi schema to validate against
 * @returns {function} - Express middleware function
 */
const validateQuery = (schema) => {
  return (req, res, next) => {
    const { error, value } = validate(schema, req.query);

    if (error) {
      const errorResponse = validationErrorHandler(error);
      return res.status(400).json(errorResponse);
    }

    req.query = value;
    next();
  };
};

/**
 * Validate request parameters (URL params like /users/:id)
 * @param {object} schema - Joi schema to validate against
 * @returns {function} - Express middleware function
 */
const validateParams = (schema) => {
  return (req, res, next) => {
    const { error, value } = validate(schema, req.params);

    if (error) {
      const errorResponse = validationErrorHandler(error);
      return res.status(400).json(errorResponse);
    }

    req.params = value;
    next();
  };
};

module.exports = {
  validateRequest,
  validateQuery,
  validateParams,
};
