@echo off
cd /d "%~dp0"
set "WT=%TEMP%\day9-push"
echo Renaming folders on branch day9-lingolens-lingostart (NOT main)...
echo Your laptop folders and current branch are NOT touched.
git worktree remove --force "%WT%" 2>nul
git worktree prune
git fetch origin day9-lingolens-lingostart || goto fail
git worktree add -B day9-lingolens-lingostart "%WT%" origin/day9-lingolens-lingostart || goto fail
cd /d "%WT%"
mkdir lingolens
mkdir lingostart
git mv day9/lingolens.md lingolens/lingolens.md || goto fail
git mv day9/lingostart.md lingostart/lingostart.md || goto fail
git mv day8-lingoprobe lingoprobe || goto fail
copy /Y "%~dp0rename-files\lingostart.md" "lingostart\lingostart.md" >nul || goto fail
copy /Y "%~dp0rename-files\README.md" "learning-log\README.md" >nul || goto fail
git add -A lingolens lingostart lingoprobe day9 day8-lingoprobe learning-log/README.md
git commit -m "Rename folders by project: lingolens, lingostart, lingoprobe" || goto fail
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
