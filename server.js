


const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5002;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// MySQL Database Connection
const db = mysql.createConnection({
	host: 'localhost',
	user: 'root',
	password: 'Sravan@33', // Change to your MySQL password
	database: 'travel_agency'
});

db.connect((err) => {
	if (err) {
		console.error('Error connecting to MySQL:', err);
		return;
	}
	console.log('Connected to MySQL database');
});

const JWT_SECRET = 'your-secret-key-change-in-production';

// Get all destinations (for booking form)
app.get('/api/destinations', (req, res) => {
	db.query('SELECT * FROM destinations', (err, result) => {
		if (err) {
			console.error('Error fetching destinations:', err);
			return res.status(500).json({ message: 'Server error' });
		}
		res.json(result);
	});
});

// Create Booking
app.post('/api/bookings', (req, res) => {
	const { userId, destinationId, travelers, checkIn, checkOut, totalPrice, status = 'confirmed' } = req.body;
	db.query(
		'INSERT INTO bookings (user_id, destination_id, travelers, check_in, check_out, total_price, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
		[userId, destinationId, travelers, checkIn, checkOut, totalPrice, status],
		(err, result) => {
			if (err) {
				console.error('Error creating booking:', err);
				return res.status(500).json({ message: 'Server error' });
			}
			res.status(201).json({ message: 'Booking created successfully', bookingId: result.insertId });
		}
	);
});

// Get User Bookings
app.get('/api/bookings/:userId', (req, res) => {
	const { userId } = req.params;
	db.query(
		`SELECT b.*, d.name as destination_name, d.image, d.country, d.price
		 FROM bookings b
		 JOIN destinations d ON b.destination_id = d.id
		 WHERE b.user_id = ?
		 ORDER BY b.created_at DESC`,
		[userId],
		(err, result) => {
			if (err) {
				console.error('Error fetching bookings:', err);
				return res.status(500).json({ message: 'Server error' });
			}
			res.json(result);
		}
	);
});

// User Registration
app.post('/api/register', async (req, res) => {
	try {
		const { name, email, password, phone } = req.body;
		const existingUser = await new Promise((resolve, reject) => {
			db.query('SELECT * FROM users WHERE email = ?', [email], (err, result) => {
				if (err) reject(err);
				else resolve(result);
			});
		});
		if (existingUser.length > 0) {
			return res.status(400).json({ message: 'User already exists' });
		}
		const hashedPassword = await bcrypt.hash(password, 10);
		const result = await new Promise((resolve, reject) => {
			db.query('INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)', [name, email, hashedPassword, phone], (err, result) => {
				if (err) reject(err);
				else resolve(result);
			});
		});
		res.status(201).json({ message: 'User registered successfully', userId: result.insertId });
	} catch (error) {
		console.error('Registration error:', error);
		res.status(500).json({ message: 'Server error' });
	}
});

// User Login
app.post('/api/login', async (req, res) => {
	try {
		const { email, password } = req.body;
		console.log('Login attempt:', { email, password });
		const users = await new Promise((resolve, reject) => {
			db.query('SELECT * FROM users WHERE email = ?', [email], (err, result) => {
				if (err) reject(err);
				else resolve(result);
			});
		});
		console.log('User lookup result:', users);
		if (users.length === 0) {
			console.log('No user found for email:', email);
			return res.status(400).json({ message: 'Invalid credentials' });
		}
		const user = users[0];
		const isValidPassword = await bcrypt.compare(password, user.password);
		console.log('Password valid:', isValidPassword);
		if (!isValidPassword) {
			console.log('Invalid password for user:', email);
			return res.status(400).json({ message: 'Invalid credentials' });
		}
		const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, { expiresIn: '24h' });
		res.json({
			message: 'Login successful',
			token,
			user: {
				id: user.id,
				name: user.name,
				email: user.email,
				phone: user.phone
			}
		});
	} catch (error) {
		console.error('Login error:', error);
		res.status(500).json({ message: 'Server error' });
	}
});

// Start server
app.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`);
	console.log('Make sure MySQL is running and database is created');
});
