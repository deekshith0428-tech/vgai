const bcrypt = require('bcryptjs');
const ApiResponse = require('../utils/apiResponse');
const asyncHandler = require('../utils/asyncHandler');
const User = require('../models/User');
const { updateProfileSchema, changePasswordSchema } = require('../validators/authValidator');

/**
 * @route   GET /api/users/profile
 * @desc    Get current user profile from MongoDB Atlas
 * @access  Private
 */
const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  if (!user) {
    return ApiResponse.error(res, 'User record not found.', 404);
  }
  return ApiResponse.success(res, user, 'Profile retrieved successfully.');
});

/**
 * @route   PUT /api/users/profile
 * @desc    Update profile info & notification preferences in MongoDB Atlas
 * @access  Private
 */
const updateProfile = asyncHandler(async (req, res) => {
  const validated = updateProfileSchema.parse(req.body);
  const user = await User.findById(req.user._id);

  if (!user) {
    return ApiResponse.error(res, 'User record not found.', 404);
  }

  if (validated.name) user.name = validated.name;
  if (validated.notificationPreferences) {
    user.notificationPreferences = {
      ...user.notificationPreferences,
      ...validated.notificationPreferences,
    };
  }

  await user.save();
  return ApiResponse.success(res, user.toJSON(), 'Profile updated successfully.');
});

/**
 * @route   PUT /api/users/change-password
 * @desc    Change user password in MongoDB Atlas
 * @access  Private
 */
const changePassword = asyncHandler(async (req, res) => {
  const validated = changePasswordSchema.parse(req.body);
  const user = await User.findById(req.user._id);

  if (!user) {
    return ApiResponse.error(res, 'User record not found.', 404);
  }

  const isMatch = await bcrypt.compare(validated.currentPassword, user.password);
  if (!isMatch) {
    return ApiResponse.error(res, 'Current password is incorrect.', 400);
  }

  const salt = await bcrypt.genSalt(12);
  user.password = await bcrypt.hash(validated.newPassword, salt);
  await user.save();

  return ApiResponse.success(res, null, 'Password updated successfully.');
});

module.exports = {
  getProfile,
  updateProfile,
  changePassword,
};
