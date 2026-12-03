@echo off
rem ---------------------------------------------------------------------------
rem  Poesia Tipografica - ACTUALIZAR a la ultima version (doble clic)
rem  Baja la version nueva de GitHub y la copia encima del programa sin tocar
rem  .env, ajustes, grabaciones ni dependencias (los archivos reemplazados quedan
rem  en respaldos\). Si falta la web en vivo, la configura con charlas-sys-claves.txt.
rem  Sirve dentro de la carpeta del programa o suelto (Descargas, Escritorio): lo busca.
rem ---------------------------------------------------------------------------
setlocal
chcp 65001 >nul
rem se copia a TEMP y corre desde ahi: la actualizacion reemplaza este mismo archivo
if /i not "%~1"=="--copia" (
  copy /y "%~f0" "%TEMP%\flat_actualizar.bat" >nul
  "%TEMP%\flat_actualizar.bat" --copia "%~dp0"
  exit /b
)
set "AQUI=%~2"
set "TMPD=%TEMP%\flat_actualizacion"
set "ZIP=https://github.com/JulianMicicdeRosas/JulianMicicdeRosas/archive/refs/heads/charlas-flat.zip"
title Actualizando Poesia Tipografica
echo.
echo  Bajando la version nueva...
if exist "%TMPD%" rmdir /s /q "%TMPD%"
mkdir "%TMPD%"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ProgressPreference='SilentlyContinue'; [Net.ServicePointManager]::SecurityProtocol='Tls12'; Invoke-WebRequest -UseBasicParsing '%ZIP%' -OutFile '%TMPD%\v.zip'; Expand-Archive -Force '%TMPD%\v.zip' '%TMPD%'"
set "NUEVA=%TMPD%\JulianMicicdeRosas-charlas-flat\poesia-tipografica"
if not exist "%NUEVA%\tools\actualizar.py" (
  echo  [!] No se pudo bajar la version nueva. Revisa la conexion a internet y volve a probar.
  pause
  exit /b 1
)
set "PROGARG="
if exist "%AQUI%server.py" set "PROGARG=--programa "%AQUI%.""
set "PY="
if exist "%AQUI%.venv\Scripts\python.exe" set "PY="%AQUI%.venv\Scripts\python.exe""
if not defined PY ( where py >nul 2>nul && set "PY=py -3" )
if not defined PY ( where python >nul 2>nul && set "PY=python" )
if not defined PY (
  for /f "delims=" %%P in ('powershell -NoProfile -Command "Get-ChildItem -Path $env:USERPROFILE -Filter python.exe -Recurse -Depth 6 -ErrorAction SilentlyContinue ^| Where-Object { $_.FullName -like '*poesia-tipografica\.venv\Scripts\python.exe' } ^| Select-Object -First 1 -ExpandProperty FullName"') do set "PY="%%P""
)
if not defined PY (
  echo  [!] No encontre Python. Abri el programa una vez con start_instalacion.bat y volve a probar.
  pause
  exit /b 1
)
%PY% "%NUEVA%\tools\actualizar.py" --nueva "%NUEVA%" %PROGARG%
echo.
pause
