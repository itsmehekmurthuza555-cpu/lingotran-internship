@echo off
cd /d "%~dp0"
echo Pushing the Hear it fix to GitHub...
git stash
git checkout main
git pull
git stash pop
git add lingoflip/script.js
git commit -m "Fix Hear it button in LingoFlip"
git push origin main
echo.
echo ===== ALL DONE - you can close this window =====
pause
(goto) 2>nul & del "%~f0"
