const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const authMiddleware = require('../middleware/authMiddleware');

// @route   POST /api/bookings
// @desc    Create a new booking
// @access  Private (Customer)
router.post('/', authMiddleware, bookingController.createBooking);

// @route   GET /api/bookings/customer
// @desc    Get bookings for the logged-in customer
// @access  Private (Customer)
router.get('/customer', authMiddleware, bookingController.getCustomerBookings);

// @route   GET /api/bookings/labour
// @desc    Get bookings for the logged-in labourer
// @access  Private (Labour)
router.get('/labour', authMiddleware, bookingController.getLabourBookings);

module.exports = router;
