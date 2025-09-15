const Dealer = require('../models/Dealer');

// Get all dealers
exports.getDealers = (req, res) => {
    Dealer.getAll((err, dealers) => {
        if (err) {
            return res.status(500).json({ message: 'Error getting dealers', error: err.message });
        }
        res.json(dealers);
    });
};

// Get dealer profile
exports.getDealerProfile = (req, res) => {
    const { userId } = req.params;
    Dealer.getProfile(userId, (err, profile) => {
        if (err) {
            return res.status(500).json({ message: 'Error getting profile', error: err.message });
        }
        res.json(profile);
    });
};
