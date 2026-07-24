const User = require('../models/User');
const { generateAccessToken, generateRefreshToken } = require('../utils/generateToken');
const jwt = require('jsonwebtoken');

// @desc Register user
// @route POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { name, email, password, preferredLanguage, skillsToTeach, skillsToLearn } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'User with this email already exists' });
    }

    const user = await User.create({
      name,
      email,
      password,
      preferredLanguage: preferredLanguage || 'en',
      skillsToTeach: skillsToTeach || [],
      skillsToLearn: skillsToLearn || []
    });

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    const userData = await User.findById(user._id).select('-password');

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      accessToken,
      refreshToken,
      user: userData
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Login user
// @route POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Check if user is blocked
    if (user.role === 'user' && user.isBlocked) {
      return res.status(403).json({ success: false, message: 'Account suspended by administrator' });
    }

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    const userData = await User.findById(user._id).select('-password');

    res.json({
      success: true,
      accessToken,
      refreshToken,
      user: userData
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Refresh token
// @route POST /api/auth/refresh
exports.refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(401).json({ success: false, message: 'Refresh Token required' });
    }

    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET || 'skill_swap_super_secret_jwt_refresh_key_2026');
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid token' });
    }

    const newAccessToken = generateAccessToken(user._id);
    res.json({ success: true, accessToken: newAccessToken });
  } catch (error) {
    res.status(401).json({ success: false, message: 'Token expired or invalid' });
  }
};

// @desc Get Current Logged In User
// @route GET /api/auth/me
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Forgot password demo
// @route POST /api/auth/forgot-password
exports.forgotPassword = async (req, res) => {
  res.json({ success: true, message: 'Password reset instructions sent to your email.' });
};

// @desc Reset password demo
// @route POST /api/auth/reset-password
exports.resetPassword = async (req, res) => {
  res.json({ success: true, message: 'Password has been updated successfully.' });
};
