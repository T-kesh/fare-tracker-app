require('dotenv').config();

/**
 * Environment Configuration
 * This file loads and validates all environment variables
 * 
 * What it does:
 * - Loads variables from .env file using dotenv
 * - Provides default values for optional settings
 * - Exports a clean config object for use throughout the app
 */

const config = {
  // Server Settings
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',

  // Database Settings
  mongodbUri: process.env.MONGODB_URI,

  // JWT Settings
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET,
    refreshSecret: process.env.JWT_REFRESH_SECRET,
    accessExpire: process.env.JWT_ACCESS_EXPIRE || '15m',
    refreshExpire: process.env.JWT_REFRESH_EXPIRE || '7d',
  },

  // CORS Settings
  clientUrl: process.env.CLIENT_URL || 'http://localhost:19006',

  // Rate Limiting
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100, // 100 requests per window
  },
};

// Validate required environment variables
const requiredEnvVars = [
  'MONGODB_URI',
  'JWT_ACCESS_SECRET',
  'JWT_REFRESH_SECRET',
];

const missingEnvVars = requiredEnvVars.filter((envVar) => !process.env[envVar]);

if (missingEnvVars.length > 0) {
  console.error('❌ Missing required environment variables:');
  missingEnvVars.forEach((envVar) => console.error(`   - ${envVar}`));
  console.error('\n💡 Please create a .env file based on .env.example');
  process.exit(1);
}

module.exports = config;
