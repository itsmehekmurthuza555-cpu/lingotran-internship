@echo off
cd /d "%~dp0"
echo Saving Voice Translate to GitHub (branch task6-quizora-node, PR #4)...
git checkout task6-quizora-node
git add quizora-node quizora-voice render.yaml about-me/index.html lingoflip/README.md
git commit -m "Add Voice Translate (React + Gemini + MongoDB), security fixes, tests, fix old username links"
git push origin task6-quizora-node
echo.
echo ===== ALL DONE. You can close this window =====
pause
