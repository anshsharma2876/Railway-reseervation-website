const fs = require('fs');
const path = require('path');
const db = require('./config/database');

const schemaPath = path.resolve(__dirname, '../database/schema.sql');
const seedsPath = path.resolve(__dirname, '../database/seeds.sql');

const schema = fs.readFileSync(schemaPath, 'utf8');
const seeds = fs.readFileSync(seedsPath, 'utf8');

db.serialize(() => {
    console.log('Running schema...');
    db.exec(schema, (err) => {
        if (err) {
            console.error('Error running schema', err.message);
            return;
        }
        console.log('Schema created successfully.');

        console.log('Running seeds...');
        db.exec(seeds, (err) => {
            if (err) {
                console.error('Error running seeds', err.message);
                return;
            }
            console.log('Seed data inserted successfully.');
        });
    });
});

db.close((err) => {
    if (err) {
        console.error(err.message);
    }
    console.log('Closed the database connection.');
});
