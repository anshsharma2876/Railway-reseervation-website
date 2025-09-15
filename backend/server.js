const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth');
const labourRoutes = require('./routes/labour');
const dealerRoutes = require('./routes/dealers');
const bookingRoutes = require('./routes/bookings');

app.use('/api/auth', authRoutes);
app.use('/api/labour', labourRoutes);
app.use('/api/dealers', dealerRoutes);
app.use('/api/bookings', bookingRoutes);

app.get('/', (req, res) => {
    res.send('Labour Management System API');
});

// Start server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
