@echo off
title Football Fantastic FCs - Windows Browser Test Server
cd /d "%~dp0"
if not exist "node_modules" (
  echo Installing dependencies...
  call npm install
)
echo Starting Football Fantastic FCs at http://127.0.0.1:5173 ...
call npm run play:win
pause
