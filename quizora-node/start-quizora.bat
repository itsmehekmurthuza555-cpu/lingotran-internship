@echo off
cd /d "%~dp0"
echo Installing what Quizora needs (only slow the first time)...
call npm install
echo.
echo Opening Quizora in your browser...
start "" cmd /c "timeout /t 3 >nul & start http://localhost:3000"
echo Keep this window open while you play. Close it to stop the game.
echo.
call npm start
pause
