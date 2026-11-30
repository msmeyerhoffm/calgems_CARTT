@echo off
title Create CARTT Desktop Shortcut
color 0A
cls
echo ======================================================================
echo    Creating CalGEM CARTT Desktop Shortcut...
echo ======================================================================
echo.

set SCRIPT_DIR=%~dp0
set TARGET_FILE=%SCRIPT_DIR%Launch-CARTT.bat
set SHORTCUT_NAME=CalGEM AR Training Tool.lnk
set DESKTOP_DIR=%USERPROFILE%\Desktop

echo Set oWS = WScript.CreateObject("WScript.Shell") > CreateShortcut.vbs
echo sLinkFile = "%DESKTOP_DIR%\%SHORTCUT_NAME%" >> CreateShortcut.vbs
echo Set oLink = oWS.CreateShortcut(sLinkFile) >> CreateShortcut.vbs
echo oLink.TargetPath = "%TARGET_FILE%" >> CreateShortcut.vbs
echo oLink.WorkingDirectory = "%SCRIPT_DIR%" >> CreateShortcut.vbs
echo oLink.Description = "Launch CalGEM AR Training Tool (CARTT) Simulator" >> CreateShortcut.vbs
echo oLink.Save >> CreateShortcut.vbs
cscript //nologo CreateShortcut.vbs
del CreateShortcut.vbs

echo [SUCCESS] Shortcut created on your Desktop:
echo "%DESKTOP_DIR%\%SHORTCUT_NAME%"
echo.
echo You can now double-click this shortcut anytime to start CARTT!
echo.
pause
