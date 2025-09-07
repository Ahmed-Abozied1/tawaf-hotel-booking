@echo off
title Tawaf Project - Quick Start
color 0A

echo ========================================
echo        🏨 TAWAF PROJECT RUNNER 🏨
echo ========================================
echo.

echo [INFO] Starting the project...
echo [INFO] Frontend will run on: http://localhost:3001
echo [INFO] Backend will run on:  http://localhost:5000
echo.

echo [STEP 1] Creating environment file...
if not exist .env.local (
    (
        echo NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
        echo NEXT_PUBLIC_GOOGLE_API_KEY=your_google_maps_api_key_here
        echo NEXT_PUBLIC_WHATSAPP_NUMBER=+966501874525
        echo NODE_ENV=development
    ) > .env.local
    echo ✅ Environment file created!
) else (
    echo ✅ Environment file exists!
)

echo.
echo [STEP 2] Starting Frontend...
start "Tawaf Frontend" cmd /k "npm run dev"

echo.
echo [STEP 3] Starting Backend...
start "Tawaf Backend" cmd /k "cd backend && npm install && npm run dev"

echo.
echo ========================================
echo     🎉 PROJECT STARTED SUCCESSFULLY! 🎉
echo ========================================
echo.
echo 🌐 Frontend: http://localhost:3001
echo ⚙️  Backend:  http://localhost:5000/api/health
echo.
echo The project is now running in separate windows.
echo Close this window when you're done.
echo.
pause