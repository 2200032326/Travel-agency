@echo off
echo ========================================
echo Travel Agency Backend Setup
echo ========================================
echo.

echo Installing Node.js dependencies...
npm install

echo.
echo ========================================
echo Database Setup Instructions
echo ========================================
echo.
echo 1. Make sure MySQL is installed and running
echo 2. Open MySQL command line or phpMyAdmin
echo 3. Run the following command:
echo    mysql -u root -p ^< database.sql
echo.
echo Or copy and paste the contents of database.sql
echo into your MySQL client and execute it.
echo.
echo ========================================
echo Starting the application...
echo ========================================
echo.

echo Starting backend server...
start "Backend Server" cmd /k "npm start"

echo.
echo Backend server is starting on http://localhost:5000
echo Frontend will be available at http://localhost:5000
echo.
echo Press any key to continue...
pause > nul
