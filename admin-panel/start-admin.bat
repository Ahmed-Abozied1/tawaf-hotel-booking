@echo off
echo ========================================
echo    لوحة إدارة طواف - Tawaf Admin Panel
echo ========================================
echo.
echo جاري تشغيل لوحة الإدارة...
echo.

REM فتح لوحة الإدارة في المتصفح
start "" "index.html"

echo.
echo تم فتح لوحة الإدارة في المتصفح
echo.
echo بيانات الدخول الافتراضية:
echo البريد الإلكتروني: admin@tawaf.com
echo كلمة المرور: admin123
echo.
echo تأكد من تشغيل الخادم الخلفي أولاً
echo cd ..\backend && npm start
echo.
pause
