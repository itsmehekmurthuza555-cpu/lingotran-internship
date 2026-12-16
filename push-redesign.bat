@echo off
cd /d "%~dp0"
echo Making the redesign branch and pushing to GitHub...
git checkout -b redesign
git add about-me lingoflip
git commit -m "Redesign website and upgrade LingoFlip to MCQ game"
git push -u origin redesign
echo.
echo ===== ALL DONE - you can close this window =====
pause
(goto) 2>nul & del "%~f0"
