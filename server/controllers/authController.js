const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const env = require('../config/env');
const ApiResponse = require('../utils/apiResponse');
const asyncHandler = require('../utils/asyncHandler');
const User = require('../models/User');
const { signupSchema, loginSchema } = require('../validators/authValidator');

// Helper to sign JWT token
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );
};

/**
 * @route   POST /api/auth/signup
 * @desc    Register a new user directly in MongoDB Atlas
 * @access  Public
 */
const signup = asyncHandler(async (req, res) => {
  const validated = signupSchema.parse(req.body);
  const emailLower = validated.email.toLowerCase();

  const existingUser = await User.findOne({ email: emailLower });
  if (existingUser) {
    return ApiResponse.error(res, 'An account with this email address already exists.', 400);
  }

  const salt = await bcrypt.genSalt(12);
  const hashedPassword = await bcrypt.hash(validated.password, salt);

  const newUser = await User.create({
    name: validated.name,
    email: emailLower,
    password: hashedPassword,
    role: validated.role || 'user',
  });

  const token = generateToken(newUser);
  const userObj = newUser.toJSON();

  return ApiResponse.success(res, { user: userObj, token }, 'Registration successful.', 201);
});

/**
 * @route   POST /api/auth/login
 * @desc    Authenticate user against MongoDB Atlas & issue JWT token
 * @access  Public
 */
const login = asyncHandler(async (req, res) => {
  const validated = loginSchema.parse(req.body);
  const emailLower = validated.email.toLowerCase();

  const user = await User.findOne({ email: emailLower });
  if (!user) {
    return ApiResponse.error(res, 'Invalid email address or password.', 401);
  }

  const isPasswordValid = await bcrypt.compare(validated.password, user.password);
  if (!isPasswordValid) {
    return ApiResponse.error(res, 'Invalid email address or password.', 401);
  }

  const token = generateToken(user);
  const userObj = user.toJSON();

  return ApiResponse.success(res, { user: userObj, token }, 'Authentication successful.');
});

module.exports = {
  signup,
  login,
};
