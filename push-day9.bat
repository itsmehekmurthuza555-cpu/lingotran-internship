@echo off
cd /d "%~dp0"
set "WT=%TEMP%\day9-push"
echo Pushing Day 9 to GitHub on branch day9-lingolens-lingostart (NOT main)...
echo Your current branch and Quizora files are NOT touched.
git worktree remove --force "%WT%" 2>nul
git worktree prune
git fetch origin main || goto fail
git worktree add -B day9-lingolens-lingostart "%WT%" origin/main || goto fail
xcopy /E /I /Y "day9" "%WT%\day9" >nul || goto fail
cd /d "%WT%"
git add day9
git commit -m "Day 9: add lingolens.md (Kannada lesson review)" || goto fail
git push -u origin day9-lingolens-lingostart || goto fail
cd /d "%~dp0"
git worktree remove --force "%WT%"
echo.
echo ===== ALL DONE - you can close this window =====
pause
(goto) 2>nul & del "%~f0"
:fail
cd /d "%~dp0"
echo.
echo ===== SOMETHING WENT WRONG - take a photo of this window and send it to Claude =====
pause
