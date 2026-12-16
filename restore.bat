@echo off
cd /d "%~dp0"
echo Putting your files back (branch task6-quizora-node + your saved change)...
echo.
echo Saved changes in the stash:
git stash list
echo.
git reset --hard || goto fail
git checkout task6-quizora-node || goto fail
git stash pop || goto fail
echo.
git status --short
echo.
echo ===== FILES ARE BACK - you can close this window =====
pause
(goto) 2>nul & del "%~f0"
:fail
echo.
echo ===== SOMETHING WENT WRONG - take a photo of this window and send it to Claude =====
pause
