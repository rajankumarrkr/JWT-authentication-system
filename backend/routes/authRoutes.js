const express = require('express');
const {
  register,
  verifyOTP,
  login,
  refreshAccessToken,
  logout,
} = require('../controllers/authController');

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/verify-otp', verifyOTP);
router.post('/login', login);
router.post('/refresh', refreshAccessToken);
router.post('/logout', logout);

module.exports = router;
