@echo off
title FieldNotes - Expo
cd /d "%~dp0"
echo ==========================================
echo   FieldNotes - install and start
echo ==========================================
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo Node.js is NOT installed.
  echo Install the LTS version from https://nodejs.org then run this file again.
  pause
  exit /b
)
echo Node version:
node -v
if not exist node_modules (
  echo.
  echo Installing libraries - this takes a few minutes the first time...
  call npm install
  if errorlevel 1 (
    echo.
    echo npm install FAILED - take a screenshot of this window and send it to Claude.
    pause
    exit /b
  )
)
echo.
echo Starting Expo. Scan the QR code with the Expo Go app on your phone.
echo (Phone and laptop must be on the same Wi-Fi.)
echo.
call npx expo start
pause
