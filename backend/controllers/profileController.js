const User = require('../models/User');
const { asyncHandler } = require('../middleware/error');

/**
 * Profile Controller
 * Handles user profile operations
 */

/**
 * @route   GET /api/profile
 * @desc    Get user profile
 * @access  Private
 */
const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  res.json({
    success: true,
    data: {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        profilePicture: user.profilePicture,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    },
  });
});

/**
 * @route   PUT /api/profile
 * @desc    Update user profile
 * @access  Private
 */
const updateProfile = asyncHandler(async (req, res) => {
  const { name, profilePicture } = req.body;

  const user = await User.findById(req.user._id);

  // Update fields if provided
  if (name !== undefined) {
    user.name = name;
  }
  if (profilePicture !== undefined) {
    user.profilePicture = profilePicture;
  }

  await user.save();

  res.json({
    success: true,
    message: 'Profile updated successfully',
    data: {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        profilePicture: user.profilePicture,
        updatedAt: user.updatedAt,
      },
    },
  });
});

/**
 * @route   DELETE /api/profile
 * @desc    Delete user account
 * @access  Private
 */
const deleteAccount = asyncHandler(async (req, res) => {
  // Delete user and all their fare entries
  await User.findByIdAndDelete(req.user._id);
  
  // Also delete all fare entries for this user
  const FareEntry = require('../models/FareEntry');
  await FareEntry.deleteMany({ user: req.user._id });

  // Clear cookies
  res.clearCookie('refreshToken');

  res.json({
    success: true,
    message: 'Account deleted successfully',
  });
});

module.exports = {
  getProfile,
  updateProfile,
  deleteAccount,
};
