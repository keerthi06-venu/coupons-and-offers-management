@echo off
echo Starting Coupons and Offers Management System...
echo.

echo Step 1: Building and starting backend server...
cd backend
echo Building backend...
call mvn clean package -DskipTests
if %errorlevel% neq 0 (
    echo Failed to build backend. Please check Maven installation.
    pause
    exit /b
)

echo Starting backend server...
start "Backend Server" cmd /k "mvn spring-boot:run"

echo.
echo Step 2: Starting frontend development server...
cd ../frontend
echo Installing frontend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Failed to install frontend dependencies.
    pause
    exit /b
)

echo Starting frontend development server...
start "Frontend Server" cmd /k "npm start"

echo.
echo Step 3: Opening application in browser...
timeout /t 5 /nobreak >nul
start "" "http://localhost:3000"

echo.
echo Application started successfully!
echo Backend: http://localhost:8080
echo Frontend: http://localhost:3000
echo.
echo Press Ctrl+C in the terminal windows to stop the servers.
pause