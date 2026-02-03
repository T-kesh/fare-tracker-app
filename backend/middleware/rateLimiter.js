const rateLimit = require('express-rate-limit');
const config = require('../config/env');

/**
 * Rate Limiting Middleware
 * Prevents users from making too many requests too quickly
 * 
 * Why we need this:
 * - Protects against brute force attacks (trying many passwords)
 * - Prevents server overload
 * - Stops spam and abuse
 * 
 * How it works:
 * - Tracks requests by IP address
 * - If too many requests in a time window, temporarily blocks them
 * - Default: 100 requests per 15 minutes
 */

/**
 * General API rate limiter
 * Applies to all API routes
 */
const generalLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs, // Time window (15 minutes)
  max: config.rateLimit.max, // Max requests per window (100)
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.',
  },
  standardHeaders: true, // Include rate limit info in `RateLimit-*` headers
  legacyHeaders: false, // Disable `X-RateLimit-*` headers
  // Skip rate limiting for successful requests (optional optimization)
  skipSuccessfulRequests: false,
});

/**
 * Strict rate limiter for authentication routes
 * Lower limits to prevent brute force attacks
 */
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Only 10 login/signup attempts per 15 minutes
  message: {
    success: false,
    message: 'Too many authentication attempts. Please try again in 15 minutes.',
  },
  standardHeaders: true,
  legacyHeaders: false,
  // Skip failed requests don't count against limit (only successful ones)
  skipFailedRequests: true,
});

/**
 * Rate limiter for data modification operations
 * Moderate limits for creating/updating/deleting data
 */
const modifyLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 30, // 30 create/update/delete operations per minute
  message: {
    success: false,
    message: 'Too many modifications. Please slow down.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * Lenient rate limiter for read operations
 * Higher limits for viewing data
 */
const readLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 60, // 60 read operations per minute
  message: {
    success: false,
    message: 'Too many requests. Please slow down.',
  },
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true, // Only count failed requests
});

module.exports = {
  generalLimiter,
  authLimiter,
  modifyLimiter,
  readLimiter,
};
