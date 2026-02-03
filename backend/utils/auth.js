const jwt = require('jsonwebtoken');
const config = require('../config/env');

/**
 * JWT (JSON Web Token) Utilities
 * Handles creation and verification of access and refresh tokens
 * 
 * What are JWT tokens?
 * - They're like digital ID cards that prove who you are
 * - Access tokens: Short-lived (15 minutes), used for API requests
 * - Refresh tokens: Long-lived (7 days), used to get new access tokens
 */

/**
 * Generate an access token for a user
 * Access tokens are short-lived and used for authenticating API requests
 * 
 * @param {string} userId - The user's ID from database
 * @returns {string} - The generated JWT access token
 */
const generateAccessToken = (userId) => {
  return jwt.sign(
    { userId }, // Payload: data stored in the token
    config.jwt.accessSecret, // Secret key to sign the token
    { expiresIn: config.jwt.accessExpire } // Token expires in 15 minutes
  );
};

/**
 * Generate a refresh token for a user
 * Refresh tokens are long-lived and used to get new access tokens
 * 
 * @param {string} userId - The user's ID from database
 * @returns {string} - The generated JWT refresh token
 */
const generateRefreshToken = (userId) => {
  return jwt.sign(
    { userId }, // Payload: data stored in the token
    config.jwt.refreshSecret, // Different secret key for refresh tokens
    { expiresIn: config.jwt.refreshExpire } // Token expires in 7 days
  );
};

/**
 * Verify an access token
 * Checks if the token is valid and not expired
 * 
 * @param {string} token - The access token to verify
 * @returns {object} - The decoded token payload if valid
 * @throws {Error} - If token is invalid or expired
 */
const verifyAccessToken = (token) => {
  try {
    return jwt.verify(token, config.jwt.accessSecret);
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw new Error('Access token has expired');
    }
    if (error.name === 'JsonWebTokenError') {
      throw new Error('Invalid access token');
    }
    throw error;
  }
};

/**
 * Verify a refresh token
 * Checks if the refresh token is valid and not expired
 * 
 * @param {string} token - The refresh token to verify
 * @returns {object} - The decoded token payload if valid
 * @throws {Error} - If token is invalid or expired
 */
const verifyRefreshToken = (token) => {
  try {
    return jwt.verify(token, config.jwt.refreshSecret);
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw new Error('Refresh token has expired');
    }
    if (error.name === 'JsonWebTokenError') {
      throw new Error('Invalid refresh token');
    }
    throw error;
  }
};

/**
 * Generate both access and refresh tokens at once
 * Useful during login and token refresh
 * 
 * @param {string} userId - The user's ID from database
 * @returns {object} - Object containing both tokens
 */
const generateTokens = (userId) => {
  return {
    accessToken: generateAccessToken(userId),
    refreshToken: generateRefreshToken(userId),
  };
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  generateTokens,
};
