const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');
const { authenticate } = require('../middleware/auth');
const { validateRequest } = require('../middleware/validation');
const { updateProfileSchema } = require('../utils/validation');
const { modifyLimiter } = require('../middleware/rateLimiter');

/**
 * Profile Routes
 * Base path: /api/profile
 * All routes are protected (require authentication)
 */

/**
 * @route   GET /api/profile
 * @desc    Get user profile
 * @access  Private
 */
router.get('/', authenticate, profileController.getProfile);

/**
 * @route   PUT /api/profile
 * @desc    Update user profile
 * @access  Private
 */
router.put(
  '/',
  authenticate,
  modifyLimiter, // Rate limit profile updates
  validateRequest(updateProfileSchema),
  profileController.updateProfile
);

/**
 * @route   DELETE /api/profile
 * @desc    Delete user account
 * @access  Private
 */
router.delete('/', authenticate, profileController.deleteAccount);

module.exports = router;
