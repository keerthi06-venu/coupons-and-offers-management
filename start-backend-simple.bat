@echo off
echo Starting Backend Server...
cd backend
echo Backend server starting on http://localhost:8080
echo Press Ctrl+C to stop the server
java -jar target/coupons-and-offers-1.0.0.jar
pause