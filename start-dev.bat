@echo off
REM Start Development Servers Script for Windows
REM This script starts both the Next.js frontend and Flask backend

echo Starting SaluLink Clinical Analysis System...
echo.

REM Start Backend Server in new window
echo Starting Flask backend server...
start "Flask Backend" cmd /k "cd backend && venv\Scripts\activate && pip install -r requirements.txt && python app.py"

REM Wait a bit for backend to start
timeout /t 3 /nobreak > nul

REM Start Frontend Server in new window
echo Starting Next.js frontend server...
start "Next.js Frontend" cmd /k "npm run dev"

echo.
echo Servers started successfully!
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:5000
echo.
echo Close the terminal windows to stop the servers.
pause

