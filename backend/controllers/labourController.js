const Labour = require('../models/Labour');

// Get all labour categories
exports.getLabourCategories = (req, res) => {
    Labour.getCategories((err, categories) => {
        if (err) {
            return res.status(500).json({ message: 'Error getting categories', error: err.message });
        }
        res.json(categories);
    });
};

// Get all labour by category
exports.getLabourByCategory = (req, res) => {
    const { categoryId } = req.params;
    Labour.getLabourByCategory(categoryId, (err, labour) => {
        if (err) {
            return res.status(500).json({ message: 'Error getting labour', error: err.message });
        }
        res.json(labour);
    });
};

// Get labour profile
exports.getLabourProfile = (req, res) => {
    const { userId } = req.params;
    Labour.getProfile(userId, (err, profile) => {
        if (err) {
            return res.status(500).json({ message: 'Error getting profile', error: err.message });
        }
        res.json(profile);
    });
};
