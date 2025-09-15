const db = require('../config/database');

const Booking = {
    create: (data, callback) => {
        const { customer_id, labour_id, booking_date } = data;
        const sql = 'INSERT INTO bookings (customer_id, labour_id, booking_date) VALUES (?, ?, ?)';
        db.run(sql, [customer_id, labour_id, booking_date], function (err) {
            callback(err, { id: this.lastID });
        });
    },

    getByCustomerId: (customerId, callback) => {
        const sql = 'SELECT * FROM bookings WHERE customer_id = ?';
        db.all(sql, [customerId], (err, rows) => {
            callback(err, rows);
        });
    },

    getByLabourId: (labourId, callback) => {
        const sql = 'SELECT * FROM bookings WHERE labour_id = ?';
        db.all(sql, [labourId], (err, rows) => {
            callback(err, rows);
        });
    }
};

module.exports = Booking;
