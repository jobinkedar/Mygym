@echo off
echo Creating workout app package for mobile...
echo.

REM Create a zip file with all necessary files
powershell Compress-Archive -Path "index.html","styles.css","app.js","workout-data.js","manifest.json","sw.js" -DestinationPath "workout-app.zip" -Force

echo ✅ Package created: workout-app.zip
echo.
echo 📱 Next steps:
echo 1. Transfer workout-app.zip to your phone
echo 2. Extract the files on your phone
echo 3. Open index.html in Chrome
echo 4. Install as PWA!
echo.
echo 🌐 Or upload to Netlify for instant access:
echo 1. Go to netlify.com
echo 2. Drag workout-app.zip to deploy area
echo 3. Get instant URL
echo 4. Open URL on your phone
echo.
pause
