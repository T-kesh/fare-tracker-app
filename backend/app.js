const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');
const cookieParser = require('cookie-parser');
const config = require('./config/env');

// Import middleware
const { generalLimiter } = require('./middleware/rateLimiter');
const { notFound, errorHandler, mongooseErrorHandler } = require('./middleware/error');

// Import routes
const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes');
const fareRoutes = require('./routes/fareRoutes');

/**
 * Express App Configuration
 * This file sets up the Express application with all middleware and routes
 */

const app = express();

// ============ SECURITY MIDDLEWARE ============

/**
 * Helmet - Sets security-related HTTP headers
 * Protects against common web vulnerabilities
 */
app.use(helmet());

/**
 * CORS - Cross-Origin Resource Sharing
 * Allows frontend app to make requests to this backend
 */
app.use(
  cors({
    origin: config.clientUrl, // Only allow requests from frontend URL
    credentials: true, // Allow cookies to be sent
  })
);

/**
 * Trust proxy - Required when behind a proxy (like on Heroku, Vercel, etc.)
 * Enables correct IP detection for rate limiting
 */
app.set('trust proxy', 1);

/**
 * MongoDB Sanitize - Prevents NoSQL injection attacks
 * Removes $ and . characters from user input
 */
app.use(mongoSanitize());

// ============ PARSING MIDDLEWARE ============

/**
 * Body Parser - Parse JSON request bodies
 * Limit to 10kb to prevent large payload attacks
 */
app.use(express.json({ limit: '10kb' }));

/**
 * URL Encoded Parser - Parse URL-encoded data
 */
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

/**
 * Cookie Parser - Parse cookies from requests
 */
app.use(cookieParser());

// ============ RATE LIMITING ============

/**
 * General rate limiter for all routes
 * Prevents abuse and DDoS attacks
 */
app.use('/api', generalLimiter);

// ============ ROUTES ============

/**
 * Health check route
 * Used to verify server is running
 */
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

/**
 * API Routes
 */
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/fares', fareRoutes);

/**
 * Welcome route
 */
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to Fare Tracker API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      auth: '/api/auth',
      profile: '/api/profile',
      fares: '/api/fares',
    },
  });
});

// ============ ERROR HANDLING ============

/**
 * Mongoose error handler (for MongoDB errors)
 */
app.use(mongooseErrorHandler);

/**
 * 404 Not Found handler
 * Catches requests to routes that don't exist
 */
app.use(notFound);

/**
 * Global error handler
 * Catches all other errors and sends formatted response
 */
app.use(errorHandler);

module.exports = app;
