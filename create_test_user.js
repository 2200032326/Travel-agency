// Run this file with: node create_test_user.js
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Sravan@33',
    database: 'travel_agency'
});

const name = 'Test User';
const email = 'test@example.com';
const password = 'test1234';
const phone = '1234567890';

bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) throw err;
    db.query(
        'INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)',
        [name, email, hashedPassword, phone],
        (err, result) => {
            if (err) throw err;
            console.log('Test user created! Email: test@example.com, Password: test1234');
            db.end();
        }
    );
});
