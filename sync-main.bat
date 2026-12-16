@echo off
cd /d "%~dp0"
echo Getting the merged Quizora into main...
git checkout main
git pull origin main
git branch -d task5-quizora
echo.
echo ===== ALL DONE - you can close this window =====
pause
(goto) 2>nul & del "%~f0"
