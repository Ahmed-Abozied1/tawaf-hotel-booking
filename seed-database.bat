@echo off
echo Seeding Tawaf Database...
cd backend
echo Installing dependencies...
call npm install
echo.
echo Seeding database with sample data...
call npm run seed
echo.
echo Database seeded successfully!
pause