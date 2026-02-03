const Joi = require('joi');

/**
 * Validation Schemas using Joi
 * Joi helps ensure that data sent to our API is correct and safe
 * 
 * Think of it like a checklist:
 * - Is the email format correct?
 * - Is the password long enough?
 * - Are all required fields present?
 */

/**
 * User Registration Validation
 * Checks data when a new user signs up
 */
const registerSchema = Joi.object({
  name: Joi.string()
    .min(2)
    .max(50)
    .required()
    .trim()
    .messages({
      'string.min': 'Name must be at least 2 characters long',
      'string.max': 'Name cannot exceed 50 characters',
      'any.required': 'Name is required',
    }),
  
  email: Joi.string()
    .email()
    .required()
    .lowercase()
    .trim()
    .messages({
      'string.email': 'Please provide a valid email address',
      'any.required': 'Email is required',
    }),
  
  password: Joi.string()
    .min(6)
    .required()
    .messages({
      'string.min': 'Password must be at least 6 characters long',
      'any.required': 'Password is required',
    }),
});

/**
 * User Login Validation
 * Checks data when a user tries to log in
 */
const loginSchema = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .lowercase()
    .trim()
    .messages({
      'string.email': 'Please provide a valid email address',
      'any.required': 'Email is required',
    }),
  
  password: Joi.string()
    .required()
    .messages({
      'any.required': 'Password is required',
    }),
});

/**
 * Profile Update Validation
 * Checks data when updating user profile
 */
const updateProfileSchema = Joi.object({
  name: Joi.string()
    .min(2)
    .max(50)
    .trim()
    .messages({
      'string.min': 'Name must be at least 2 characters long',
      'string.max': 'Name cannot exceed 50 characters',
    }),
  
  profilePicture: Joi.string()
    .uri()
    .allow(null, '')
    .messages({
      'string.uri': 'Profile picture must be a valid URL',
    }),
}).min(1); // At least one field must be provided

/**
 * Fare Entry Creation Validation
 * Checks data when adding a new fare entry
 */
const createFareEntrySchema = Joi.object({
  price: Joi.number()
    .positive()
    .required()
    .messages({
      'number.positive': 'Price must be a positive number',
      'any.required': 'Price is required',
    }),
  
  transportType: Joi.string()
    .valid('bus', 'taxi', 'bike', 'motorcycle', 'train', 'car', 'boat', 'other')
    .required()
    .lowercase()
    .messages({
      'any.only': 'Transport type must be one of: bus, taxi, bike, motorcycle, train, car, boat, or other',
      'any.required': 'Transport type is required',
    }),
  
  distance: Joi.number()
    .positive()
    .allow(null)
    .messages({
      'number.positive': 'Distance must be a positive number',
    }),
  
  startPoint: Joi.string()
    .max(100)
    .required()
    .trim()
    .messages({
      'string.max': 'Start point cannot exceed 100 characters',
      'any.required': 'Start point is required',
    }),
  
  endPoint: Joi.string()
    .max(100)
    .required()
    .trim()
    .messages({
      'string.max': 'End point cannot exceed 100 characters',
      'any.required': 'End point is required',
    }),
  
  trafficLevel: Joi.string()
    .valid('low', 'medium', 'high')
    .lowercase()
    .messages({
      'any.only': 'Traffic level must be one of: low, medium, or high',
    }),
  
  date: Joi.date()
    .max('now')
    .messages({
      'date.max': 'Date cannot be in the future',
    }),
  
  notes: Joi.string()
    .max(500)
    .allow(null, '')
    .trim()
    .messages({
      'string.max': 'Notes cannot exceed 500 characters',
    }),
});

/**
 * Fare Entry Update Validation
 * Checks data when updating an existing fare entry
 * (All fields optional, but at least one must be provided)
 */
const updateFareEntrySchema = Joi.object({
  price: Joi.number()
    .positive()
    .messages({
      'number.positive': 'Price must be a positive number',
    }),
  
  transportType: Joi.string()
    .valid('bus', 'taxi', 'bike', 'motorcycle', 'train', 'car', 'boat', 'other')
    .lowercase()
    .messages({
      'any.only': 'Transport type must be one of: bus, taxi, bike, motorcycle, train, car, boat, or other',
    }),
  
  distance: Joi.number()
    .positive()
    .allow(null)
    .messages({
      'number.positive': 'Distance must be a positive number',
    }),
  
  startPoint: Joi.string()
    .max(100)
    .trim()
    .messages({
      'string.max': 'Start point cannot exceed 100 characters',
    }),
  
  endPoint: Joi.string()
    .max(100)
    .trim()
    .messages({
      'string.max': 'End point cannot exceed 100 characters',
    }),
  
  trafficLevel: Joi.string()
    .valid('low', 'medium', 'high')
    .lowercase()
    .messages({
      'any.only': 'Traffic level must be one of: low, medium, or high',
    }),
  
  date: Joi.date()
    .max('now')
    .messages({
      'date.max': 'Date cannot be in the future',
    }),
  
  notes: Joi.string()
    .max(500)
    .allow(null, '')
    .trim()
    .messages({
      'string.max': 'Notes cannot exceed 500 characters',
    }),
}).min(1); // At least one field must be provided

/**
 * Validate data against a schema
 * @param {object} schema - Joi schema to validate against
 * @param {object} data - Data to validate
 * @returns {object} - { error, value }
 */
const validate = (schema, data) => {
  return schema.validate(data, {
    abortEarly: false, // Return all errors, not just the first one
    stripUnknown: true, // Remove fields that aren't in the schema
  });
};

module.exports = {
  registerSchema,
  loginSchema,
  updateProfileSchema,
  createFareEntrySchema,
  updateFareEntrySchema,
  validate,
};
