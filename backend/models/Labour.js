const db = require('../config/database');

const Labour = {
    getCategories: (callback) => {
        const sql = 'SELECT * FROM labour_categories';
        db.all(sql, [], (err, rows) => {
            callback(err, rows);
        });
    },

    getLabourByCategory: (categoryId, callback) => {
        const sql = `
            SELECT u.id, u.username, lp.description, lp.rate, lp.availability
            FROM users u
            JOIN labour_profiles lp ON u.id = lp.user_id
            WHERE lp.category_id = ?
        `;
        db.all(sql, [categoryId], (err, rows) => {
            callback(err, rows);
        });
    },

    getProfile: (userId, callback) => {
        const sql = 'SELECT * FROM labour_profiles WHERE user_id = ?';
        db.get(sql, [userId], (err, row) => {
            callback(err, row);
        });
    }
};

module.exports = Labour;
