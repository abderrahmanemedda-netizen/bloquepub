@echo off
chcp 65001 >nul
title Bloquepub - site local
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  if exist "%ProgramFiles%\nodejs\node.exe" (
    set "PATH=%ProgramFiles%\nodejs;%PATH%"
  ) else (
    echo.
    echo Node.js n'est pas installe sur cet ordinateur.
    echo Installez la version LTS depuis https://nodejs.org/fr puis relancez ce fichier.
    echo.
    pause
    exit /b 1
  )
)

if not exist node_modules (
  echo Installation des dependances ^(une seule fois^)...
  call npm install
  if errorlevel 1 (
    echo.
    echo Echec de npm install. Verifiez votre connexion puis reessayez.
    pause
    exit /b 1
  )
)

echo.
echo Ouverture du site dans votre navigateur...
echo Laissez cette fenetre ouverte pendant la consultation. Ctrl+C pour arreter.
echo.
call npm run dev -- --open
pause
