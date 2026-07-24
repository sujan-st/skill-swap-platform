const jwt = require('jsonwebtoken');

const generateAccessToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'skill_swap_super_secret_jwt_access_key_2026', {
    expiresIn: process.env.JWT_EXPIRE || '1d'
  });
};

const generateRefreshToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_REFRESH_SECRET || 'skill_swap_super_secret_jwt_refresh_key_2026', {
    expiresIn: process.env.JWT_REFRESH_EXPIRE || '7d'
  });
};

module.exports = { generateAccessToken, generateRefreshToken };
