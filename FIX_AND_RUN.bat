@echo off
echo ========================================
echo Portfolio Dev Server - Quick Fix
echo ========================================
echo.
echo Cleaning up old installation...
rmdir /s /q node_modules 2>nul
del package-lock.json 2>nul
echo.
echo Installing fresh dependencies (this may take 2-3 minutes)...
call npm install
echo.
echo Starting development server...
echo.
echo Your portfolio will open at: http://localhost:3000
echo Press Ctrl+C to stop the server
echo.
call npm run dev
