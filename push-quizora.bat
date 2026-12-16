@echo off
cd /d "%~dp0"
echo Pushing Quizora (Task 5) to GitHub...
git checkout main
git pull
git checkout -B task5-quizora
git add lingoquest README.md
git commit -m "Add Quizora: word quiz in English, Kannada and Spanish (Task 5)"
git push -u origin task5-quizora
echo.
echo Opening GitHub so you can create the pull request...
start "" "https://github.com/itsmehekmurthuza555-cpu/lingotran-internship/compare/main...task5-quizora?expand=1"
echo.
echo ===== ALL DONE - you can close this window =====
pause
(goto) 2>nul & del "%~f0"
