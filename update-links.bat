@echo off
cd /d "%~dp0"
set "WT=%TEMP%\day9-push"
echo Updating links on branch day9-lingolens-lingostart (NOT main)...
git worktree remove --force "%WT%" 2>nul
git worktree prune
git fetch origin day9-lingolens-lingostart || goto fail
git worktree add -B day9-lingolens-lingostart "%WT%" origin/day9-lingolens-lingostart || goto fail
copy /Y "%~dp0rename-files\lingostart.md" "%WT%\lingostart\lingostart.md" >nul || goto fail
copy /Y "%~dp0rename-files\README.md" "%WT%\learning-log\README.md" >nul || goto fail
cd /d "%WT%"
git add lingostart/lingostart.md learning-log/README.md || goto fail
git commit -m "Update links to the new lingoprobe folder" || goto fail
git push -u origin day9-lingolens-lingostart || goto fail
cd /d "%~dp0"
git worktree remove --force "%WT%"
rmdir /S /Q "%~dp0rename-files"
echo.
echo ===== ALL DONE - you can close this window =====
pause
(goto) 2>nul & del "%~f0"
:fail
cd /d "%~dp0"
echo.
echo ===== SOMETHING WENT WRONG - take a photo of this window and send it to Claude =====
pause
