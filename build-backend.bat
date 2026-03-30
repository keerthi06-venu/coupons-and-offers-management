@echo off
echo Building Backend...
cd backend
echo Cleaning and building project...
call mvn clean package -DskipTests
if %errorlevel% neq 0 (
    echo Failed to build backend. Please check Maven installation.
    pause
    exit /b
)
echo Build completed successfully!
pause