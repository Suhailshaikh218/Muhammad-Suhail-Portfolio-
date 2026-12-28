@echo off
echo ========================================
echo GitHub pe Portfolio Push Karna
echo ========================================
echo.

echo Step 1: Git Initialize...
git init

echo.
echo Step 2: All files add karna...
git add .

echo.
echo Step 3: First commit...
git commit -m "Initial commit: Portfolio website with all content"

echo.
echo Step 4: Branch rename to main...
git branch -M main

echo.
echo Step 5: Remote repository add karna...
git remote add origin https://github.com/Suhailshaikh218/Muhammad -Suhail-Portfolio-.git

echo.
echo Step 6: Push to GitHub...
git push -u origin main

echo.
echo ========================================
echo Successfully pushed to GitHub!
echo ========================================
echo.
echo Aap ab ye URL pe dekh sakte ho:
echo https://github.com/Suhailshaikh218/Muhammad -Suhail-Portfolio-
echo.
pause
