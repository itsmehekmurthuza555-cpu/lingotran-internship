@echo off
cd /d "%~dp0"
set "WT=%TEMP%\day9-push"
echo Pushing the portfolio README to branch day9-lingolens-lingostart (NOT main)...
echo Your current branch and other files are NOT touched.
git worktree remove --force "%WT%" 2>nul
git worktree prune
git fetch origin day9-lingolens-lingostart || goto fail
git worktree add -B day9-lingolens-lingostart "%WT%" origin/day9-lingolens-lingostart || goto fail
copy /Y "learning-log\README.md" "%WT%\learning-log\README.md" >nul || goto fail
cd /d "%WT%"
git add learning-log/README.md
git commit -m "Day 9: turn learning-log README into portfolio page" || goto fail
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
