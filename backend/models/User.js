const db = require('../config/database');
const bcrypt = require('bcryptjs');

const User = {
    create: (data, callback) => {
        const { username, password, email, role } = data;
        bcrypt.hash(password, 10, (err, hash) => {
            if (err) {
                return callback(err);
            }
            const sql = 'INSERT INTO users (username, password, email, role) VALUES (?, ?, ?, ?)';
            db.run(sql, [username, hash, email, role], function (err) {
                callback(err, { id: this.lastID });
            });
        });
    },

    findByEmail: (email, callback) => {
        const sql = 'SELECT * FROM users WHERE email = ?';
        db.get(sql, [email], (err, user) => {
            callback(err, user);
        });
    },

    findById: (id, callback) => {
        const sql = 'SELECT id, username, email, role FROM users WHERE id = ?';
        db.get(sql, [id], (err, user) => {
            callback(err, user);
        });
    }
};

module.exports = User;
