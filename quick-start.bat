@echo off
echo ========================================
echo    Tawaf Backend Quick Start
echo ========================================
echo.

echo [1/3] Checking Node.js...
node --version
if %errorlevel% neq 0 (
    echo ERROR: Node.js not found! Please install Node.js first.
    pause
    exit /b 1
)

echo.
echo [2/3] Installing dependencies...
cd backend
call npm install --silent
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies!
    pause
    exit /b 1
)

echo.
echo [3/3] Starting server...
echo.
echo ========================================
echo    Server starting on http://localhost:5000
echo    Press Ctrl+C to stop
echo ========================================
echo.

call npm run dev