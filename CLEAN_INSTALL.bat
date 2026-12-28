@echo off
echo ========================================
echo Cleaning and Installing Latest Packages
echo ========================================
echo.
echo Step 1: Removing old files...
rmdir /s /q node_modules 2>nul
del package-lock.json 2>nul
echo Done!
echo.
echo Step 2: Installing latest dependencies (2-3 minutes)...
call npm install
echo.
echo Step 3: Starting dev server...
echo.
call npm run dev
