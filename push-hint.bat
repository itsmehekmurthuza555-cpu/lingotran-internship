@echo off
cd /d "%~dp0"
echo Pushing the new LingoFlip features to GitHub...
git checkout main
git pull
git add lingoflip
git commit -m "Replace Hear it with How to say and 50/50 hint"
git push origin main
echo.
echo ===== ALL DONE - you can close this window =====
pause
(goto) 2>nul & del "%~f0"
