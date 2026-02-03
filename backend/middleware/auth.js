const { verifyAccessToken } = require('../utils/auth');
const User = require('../models/User');

/**
 * Authentication Middleware
 * This runs before protected routes to verify the user is logged in
 * 
 * How it works:
 * 1. Extract token from Authorization header
 * 2. Verify the token is valid
 * 3. Find the user in database
 * 4. Attach user info to request object
 * 5. Continue to next middleware/controller
 * 
 * If anything fails, send error response
 */

const authenticate = async (req, res, next) => {
  try {
    // Get token from Authorization header
    // Format: "Bearer <token>"
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Access token is required. Please provide a token in the Authorization header.',
      });
    }

    // Extract the token (remove "Bearer " prefix)
    const token = authHeader.substring(7);

    // Verify the token
    let decoded;
    try {
      decoded = verifyAccessToken(token);
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: error.message,
      });
    }

    // Find the user in database
    const user = await User.findById(decoded.userId);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found. Token is invalid.',
      });
    }

    // Attach user to request object for use in controllers
    req.user = user;

    // Continue to next middleware or controller
    next();
  } catch (error) {
    console.error('Authentication error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error during authentication',
    });
  }
};

/**
 * Optional authentication middleware
 * Attaches user to request if token is present, but doesn't require it
 * Useful for routes that work for both logged-in and guest users
 */
const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);

      try {
        const decoded = verifyAccessToken(token);
        const user = await User.findById(decoded.userId);
        if (user) {
          req.user = user;
        }
      } catch (error) {
        // Silently fail for optional auth
        console.log('Optional auth failed:', error.message);
      }
    }

    next();
  } catch (error) {
    // Don't block request if optional auth fails
    next();
  }
};

module.exports = { authenticate, optionalAuth };
