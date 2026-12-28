@echo off
echo ====================================
echo SEO IMPLEMENTATION VERIFICATION
echo ====================================
echo.

echo [1/5] Testing sitemap.xml generation...
curl -s http://localhost:3000/sitemap.xml > nul
if %errorlevel%==0 (
    echo ✓ Sitemap accessible
) else (
    echo ✗ Sitemap failed - ensure dev server is running
)
echo.

echo [2/5] Testing robots.txt generation...
curl -s http://localhost:3000/robots.txt > nul
if %errorlevel%==0 (
    echo ✓ Robots.txt accessible
) else (
    echo ✗ Robots.txt failed
)
echo.

echo [3/5] Checking for og-image.jpg...
if exist "public\og-image.jpg" (
    echo ✓ OG image found
) else (
    echo ✗ OG image missing - CREATE THIS FILE!
    echo   See: public\OG_IMAGE_INSTRUCTIONS.md
)
echo.

echo [4/5] Checking structured data component...
if exist "src\components\seo\StructuredData.tsx" (
    echo ✓ Structured data component created
) else (
    echo ✗ Structured data component missing
)
echo.

echo [5/5] Checking modified files...
if exist "src\app\layout.tsx" (
    echo ✓ layout.tsx exists
)
if exist "src\app\sitemap.ts" (
    echo ✓ sitemap.ts exists
)
if exist "src\app\robots.ts" (
    echo ✓ robots.ts exists
)
echo.

echo ====================================
echo NEXT STEPS:
echo ====================================
echo 1. Create og-image.jpg (1200x630) in /public/
echo 2. Run dev server: npm run dev
echo 3. Visit: http://localhost:3000
echo 4. Test sitemap: http://localhost:3000/sitemap.xml
echo 5. Test robots: http://localhost:3000/robots.txt
echo 6. Validate structured data: 
echo    https://search.google.com/test/rich-results
echo.
echo 7. After deployment, setup Google Search Console
echo.

pause
