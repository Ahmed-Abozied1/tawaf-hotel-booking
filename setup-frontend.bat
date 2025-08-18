@echo off
echo Setting up Frontend Environment...
echo.

if not exist .env.local (
    echo Creating .env.local file...
    copy env.local.example .env.local
    echo Frontend environment file created!
) else (
    echo .env.local already exists
)

echo.
echo ========================================
echo    Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Run: quick-start.bat (to start backend)
echo 2. Your frontend is already running on port 3001
echo 3. Test: http://localhost:5000/api/health
echo.
pause