@echo off
cd /d "%~dp0"
set "PY=C:\Program Files\Epic Games\UE_5.7\Engine\Binaries\ThirdParty\Python3\Win64\python.exe"
if exist "%PY%" (
 "%PY%" -I phone.py
) else (
 py -3 -I phone.py
)
pause
