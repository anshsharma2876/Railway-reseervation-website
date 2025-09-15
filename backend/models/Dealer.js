const db = require('../config/database');

const Dealer = {
    getAll: (callback) => {
        const sql = `
            SELECT u.id, u.username, dp.company_name, dp.materials, dp.address
            FROM users u
            JOIN dealer_profiles dp ON u.id = dp.user_id
            WHERE u.role = 'dealer'
        `;
        db.all(sql, [], (err, rows) => {
            callback(err, rows);
        });
    },

    getProfile: (userId, callback) => {
        const sql = 'SELECT * FROM dealer_profiles WHERE user_id = ?';
        db.get(sql, [userId], (err, row) => {
            callback(err, row);
        });
    }
};

module.exports = Dealer;
