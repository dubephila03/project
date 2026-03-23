@echo off
cd /d "C:\Users\Bube\Downloads\New folder\project"
echo Deleting node_modules...
if exist node_modules for /d %%i in (node_modules) do rd /s /q "%%i"
echo Deleting package-lock.json...
if exist package-lock.json del package-lock.json
echo Deleting bun.lock...
if exist bun.lock del bun.lock
echo Cleanup complete!
pause
