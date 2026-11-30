@echo off
title CalGEM AR Training Tool (CARTT) - Trainer Launcher
color 0B
cls
echo ======================================================================
echo    CALIFORNIA GEOLOGIC ENERGY MANAGEMENT DIVISION (CalGEM)
echo    CARTT - Oilfield Well Control AR Training Simulator
echo ======================================================================
echo.
echo [*] Checking local environment...

:: Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed on this system.
    echo Please contact IT or install Node.js (v18+) to run CARTT.
    pause
    exit /b 1
)

:: Ensure dependencies are present
if not exist "node_modules\" (
    echo [*] First time launch detected. Installing required packages...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] npm install encountered an issue.
        pause
        exit /b 1
    )
)

echo [*] Starting CARTT local server on port 3000...
start "" http://localhost:3000
npm run dev
pause
