@echo off
REM Setup Script for SaluLink Clinical Analysis System (Windows)
REM This script installs all dependencies

echo SaluLink Clinical Analysis System - Setup
echo ============================================
echo.

REM Check for Node.js
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

REM Check for Python
where python >nul 2>&1
if %errorlevel% neq 0 (
    echo Python is not installed. Please install Python 3.8+ first.
    pause
    exit /b 1
)

echo Node.js version:
node --version
echo Python version:
python --version
echo.

REM Install Frontend Dependencies
echo Installing frontend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Failed to install frontend dependencies
    pause
    exit /b 1
)
echo Frontend dependencies installed
echo.

REM Setup Backend
echo Setting up Python backend...
cd backend

REM Create virtual environment
if not exist "venv" (
    echo Creating Python virtual environment...
    python -m venv venv
)

REM Activate virtual environment and install dependencies
call venv\Scripts\activate
echo Installing Python dependencies...
python -m pip install --upgrade pip
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo Failed to install Python dependencies
    pause
    exit /b 1
)
echo Backend dependencies installed

cd ..

REM Copy CSV files to public directory
echo.
echo Setting up data files...
if not exist "public" mkdir public
copy "Cardiovascular and Endocrine Conditions.csv" public\ >nul 2>&1
copy "Cardiovascular and Endocrine Medicine.csv" public\ >nul 2>&1
copy "Cardiovascular and Endocrine Treatments.csv" public\ >nul 2>&1
echo Data files copied to public directory

echo.
echo Setup completed successfully!
echo.
echo To start the application, run:
echo   start-dev.bat
echo.
echo Or manually start both servers:
echo   Terminal 1: cd backend ^& venv\Scripts\activate ^& python app.py
echo   Terminal 2: npm run dev
echo.
echo Then open http://localhost:3000 in your browser
pause

