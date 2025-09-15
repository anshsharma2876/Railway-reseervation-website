const express = require('express');
const router = express.Router();
const dealerController = require('../controllers/dealerController');

// @route   GET /api/dealers
// @desc    Get all dealers
// @access  Public
router.get('/', dealerController.getDealers);

// @route   GET /api/dealers/profile/:userId
// @desc    Get dealer profile
// @access  Public
router.get('/profile/:userId', dealerController.getDealerProfile);

module.exports = router;
