@echo off
title Tawaf Project Runner
color 0A

echo ========================================
echo        🏨 TAWAF PROJECT RUNNER 🏨
echo ========================================
echo.

echo [STEP 1] Setting up Frontend Environment...
if not exist .env.local (
    echo Creating .env.local...
    (
        echo # Tawaf Frontend Environment Variables
        echo NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
        echo NEXT_PUBLIC_GOOGLE_API_KEY=your_google_maps_api_key_here
        echo NEXT_PUBLIC_WHATSAPP_NUMBER=+966501874525
        echo NODE_ENV=development
    ) > .env.local
    echo ✅ Frontend environment created!
) else (
    echo ✅ Frontend environment already exists!
)

echo.
echo [STEP 2] Starting Backend Server...
echo Opening new window for backend...
start "Tawaf Backend" cmd /k "cd backend && npm install && npm run dev"

echo.
echo [STEP 3] Starting Frontend Server...
echo.
echo ⏳ Waiting 3 seconds for backend to initialize...
timeout /t 3 /nobreak >nul

echo Starting Next.js frontend...
npm run dev

echo.
echo ========================================
echo     🎉 PROJECT STARTED SUCCESSFULLY! 🎉
echo ========================================
echo.
echo 🌐 Frontend: http://localhost:3001
echo ⚙️  Backend:  http://localhost:5000
echo 📊 API Test: http://localhost:5000/api/health
echo.
pause