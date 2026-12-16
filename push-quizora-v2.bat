@echo off
cd /d "%~dp0"
echo Saving the Render setup to GitHub (branch task6-quizora-node, PR #4)...
git checkout task6-quizora-node
git add quizora-node render.yaml
git commit -m "Render setup: game and free database created together"
git push origin task6-quizora-node
echo.
echo ===== ALL DONE. You can close this window =====
pause
(goto) 2>nul & del "%~f0"
