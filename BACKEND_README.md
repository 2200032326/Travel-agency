# Travel Agency Backend Setup

This guide will help you set up the MySQL backend for your Travel Agency project.

## Prerequisites

1. **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
2. **MySQL** (v8.0 or higher) - [Download here](https://dev.mysql.com/downloads/)
3. **Git** (optional) - [Download here](https://git-scm.com/)

## Quick Setup

### Option 1: Automated Setup (Windows)
```bash
# Run the setup script
.\setup.bat
```

### Option 2: Manual Setup

#### 1. Install Dependencies
```bash
npm install
```

#### 2. Set Up MySQL Database
1. Start MySQL service
2. Open MySQL command line or phpMyAdmin
3. Run the database script:
```bash
mysql -u root -p < database.sql
```

#### 3. Configure Database Connection
Edit `server.js` and update the database connection:
```javascript
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'YOUR_MYSQL_PASSWORD', // Update this
    database: 'travel_agency'
});
```

#### 4. Start the Application
```bash
# Start backend server
npm start

# Or for development with auto-restart
npm run dev
```

## Database Schema

The application creates the following tables:

- **users** - User accounts and profiles
- **destinations** - Travel destinations with categories
- **bookings** - User bookings and reservations

## API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login

### Destinations
- `GET /api/destinations` - Get all destinations
- `GET /api/destinations/:category` - Get destinations by category

### Bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/:userId` - Get user bookings
- `PUT /api/bookings/:bookingId/cancel` - Cancel booking

### Profile
- `PUT /api/profile/:userId` - Update user profile

## Features

✅ **User Authentication** - Secure login/registration with JWT tokens
✅ **Password Hashing** - Bcrypt for secure password storage
✅ **MySQL Integration** - Full database connectivity
✅ **RESTful API** - Clean API endpoints
✅ **CORS Support** - Cross-origin requests enabled
✅ **Error Handling** - Comprehensive error management
✅ **Data Validation** - Input validation and sanitization

## Troubleshooting

### Common Issues

1. **MySQL Connection Error**
   - Ensure MySQL is running
   - Check username/password in `server.js`
   - Verify database exists

2. **Port Already in Use**
   - Change port in `server.js` (line 8)
   - Kill existing process: `netstat -ano | findstr :5000`

3. **Module Not Found**
   - Run `npm install` to install dependencies
   - Check Node.js version: `node --version`

### Database Issues

1. **Table Already Exists**
   - Drop existing database: `DROP DATABASE travel_agency;`
   - Re-run `database.sql`

2. **Permission Denied**
   - Grant privileges: `GRANT ALL ON travel_agency.* TO 'root'@'localhost';`
   - Flush privileges: `FLUSH PRIVILEGES;`

## Development

### File Structure
```
travel-agency/
├── server.js          # Main backend server
├── database.sql       # Database schema
├── api.js            # Frontend API integration
├── package.json      # Dependencies
├── setup.bat         # Windows setup script
└── BACKEND_README.md # This file
```

### Environment Variables
Create a `.env` file for production:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=travel_agency
JWT_SECRET=your_jwt_secret
PORT=5000
```

## Production Deployment

1. **Security**
   - Change JWT secret
   - Use environment variables
   - Enable HTTPS
   - Set up proper CORS

2. **Database**
   - Use connection pooling
   - Set up database backups
   - Configure proper indexes

3. **Server**
   - Use PM2 for process management
   - Set up reverse proxy (Nginx)
   - Configure logging

## Support

If you encounter any issues:
1. Check the console for error messages
2. Verify MySQL is running
3. Ensure all dependencies are installed
4. Check database connection settings

## Next Steps

After setup:
1. Test user registration/login
2. Create some bookings
3. Verify data persistence
4. Customize the frontend as needed

Happy coding! 🚀
