@echo off
cd /d "%~dp0"
echo Installing project packages...
call npm.cmd install
if errorlevel 1 goto failed
echo Starting Student Management...
call npm.cmd start
goto end
:failed
echo Installation failed. Check Node.js and internet connection.
pause
:end
