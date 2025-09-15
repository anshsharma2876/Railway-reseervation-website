const Booking = require('../models/Booking');

// Create a new booking
exports.createBooking = (req, res) => {
    const { labour_id, booking_date } = req.body;
    const customer_id = req.user.id; // from authMiddleware

    Booking.create({ customer_id, labour_id, booking_date }, (err, booking) => {
        if (err) {
            return res.status(500).json({ message: 'Error creating booking', error: err.message });
        }
        res.status(201).json({ message: 'Booking created successfully', bookingId: booking.id });
    });
};

// Get bookings for the logged-in customer
exports.getCustomerBookings = (req, res) => {
    const customer_id = req.user.id;
    Booking.getByCustomerId(customer_id, (err, bookings) => {
        if (err) {
            return res.status(500).json({ message: 'Error getting bookings', error: err.message });
        }
        res.json(bookings);
    });
};

// Get bookings for the logged-in labourer
exports.getLabourBookings = (req, res) => {
    const labour_id = req.user.id;
    Booking.getByLabourId(labour_id, (err, bookings) => {
        if (err) {
            return res.status(500).json({ message: 'Error getting bookings', error: err.message });
        }
        res.json(bookings);
    });
};
