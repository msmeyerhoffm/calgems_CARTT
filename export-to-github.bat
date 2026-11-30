@echo off
title Export CARTT to GitHub
color 0B
cls
echo ======================================================================
echo    CALIFORNIA GEOLOGIC ENERGY MANAGEMENT DIVISION (CalGEM)
echo    CARTT - Export Project to GitHub
echo ======================================================================
echo.

:: Check git availability
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Git is not installed or not in your system PATH.
    echo Please install Git from https://git-scm.com/
    pause
    exit /b 1
)

echo Step 1: Create a new empty repository on GitHub (https://github.com/new).
echo         Do NOT check "Add a README file" or ".gitignore" when creating.
echo.
set /p REPO_URL="Step 2: Paste your GitHub repository URL (e.g. https://github.com/USERNAME/REPO.git): "

if "%REPO_URL%"=="" (
    echo [ERROR] No URL provided. Aborted.
    pause
    exit /b 1
)

echo.
if not exist ".git" (
    echo [*] Initializing local Git repository...
    git init
)

echo [*] Configuring Git remote origin...
git remote remove origin 2>nul
git remote add origin %REPO_URL%
git branch -M main

echo [*] Staging all latest changes...
git add .
git commit -m "update: CalGEM AR Training Tool (CARTT) release" 2>nul

echo [*] Pushing to GitHub (main branch)...
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ======================================================================
    echo [SUCCESS] Your repository is now live on GitHub!
    echo URL: %REPO_URL%
    echo ======================================================================
) else (
    echo.
    echo [!] If push failed due to authentication, please ensure you are signed in
    echo     to GitHub or use a Personal Access Token / GitHub CLI (gh auth login).
)

echo.
pause
