@echo off
cd /d "%~dp0"
echo Pushing Quizora Node.js version to GitHub (new branch, NOT main)...
git checkout main
git pull
git checkout -B task6-quizora-node
git add quizora-node
git commit -m "Rebuild Quizora with Node.js and Express (shared high scores, audio kept)"
git push -u origin task6-quizora-node
echo.
echo Opening GitHub so you can create the pull request...
start "" "https://github.com/itsmehekmurthuza555-cpu/lingotran-internship/compare/main...task6-quizora-node?expand=1"
echo.
echo ===== ALL DONE - you can close this window =====
pause
(goto) 2>nul & del "%~f0"
