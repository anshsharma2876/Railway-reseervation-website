const express = require('express');
const router = express.Router();
const labourController = require('../controllers/labourController');
const authMiddleware = require('../middleware/authMiddleware');

// @route   GET /api/labour/categories
// @desc    Get all labour categories
// @access  Public
router.get('/categories', labourController.getLabourCategories);

// @route   GET /api/labour/category/:categoryId
// @desc    Get all labour by category
// @access  Public
router.get('/category/:categoryId', labourController.getLabourByCategory);

// @route   GET /api/labour/profile/:userId
// @desc    Get labour profile
// @access  Public
router.get('/profile/:userId', labourController.getLabourProfile);

module.exports = router;
