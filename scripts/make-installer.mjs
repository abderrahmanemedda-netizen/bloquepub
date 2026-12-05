import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const releaseDir = path.join(root, "release");
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const repository = "abderrahmanemedda-netizen/bloquepub";
const archive = "Bloquepub-windows-x64.zip";
const base = `https://github.com/${repository}/releases/latest/download`;

// Le fichier .bat est écrit sans accents : la page de code de la console Windows
// (cp850) afficherait incorrectement ceux encodés en UTF-8.
const script = `@echo off
setlocal EnableExtensions EnableDelayedExpansion
title Bloquepub - installation

set "VERSION=${pkg.version}"
set "BASE=${base}"
set "ARCHIVE=${archive}"
set "WORK=%TEMP%\\Bloquepub-install"
set "DEST=%LOCALAPPDATA%\\Bloquepub"

echo ==================================================
echo  Bloquepub !VERSION! - installation pour Windows
echo ==================================================
echo  Depot : ${repository}
echo  Source: !BASE!
echo  Cible : !DEST!
echo.

where curl.exe >nul 2>nul
if errorlevel 1 (
  echo [ERREUR] curl.exe est introuvable : Windows 10 1803 ou plus recent est requis.
  pause
  exit /b 1
)

if exist "!WORK!" rmdir /s /q "!WORK!"
mkdir "!WORK!"

echo [1/5] Telechargement de !ARCHIVE! (environ 151 Mo) ...
curl -L --fail --show-error --output "!WORK!\\!ARCHIVE!" "!BASE!/!ARCHIVE!"
if errorlevel 1 (
  echo [ERREUR] Telechargement impossible. La Release n'est sans doute pas publiee :
  echo          !BASE!/!ARCHIVE!
  pause
  exit /b 1
)

echo [2/5] Verification de l'empreinte SHA-256 ...
curl -L --fail --show-error --output "!WORK!\\sha256.txt" "!BASE!/!ARCHIVE!.sha256"
if errorlevel 1 (
  echo [ERREUR] Empreinte SHA-256 introuvable : installation annulee.
  pause
  exit /b 1
)
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='Stop'; $expected=(((Get-Content -LiteralPath '%WORK%\\sha256.txt' -Raw) -split ' ')[0]).ToUpper(); $actual=(Get-FileHash -LiteralPath '%WORK%\\%ARCHIVE%' -Algorithm SHA256).Hash; if ($actual -ne $expected) { Write-Host ('  [ERREUR] empreinte invalide : ' + $actual); exit 1 }; Write-Host '  Empreinte verifiee.'"
if errorlevel 1 (
  echo [ERREUR] Le fichier telecharge ne correspond pas a l'empreinte publiee.
  pause
  exit /b 1
)

echo [3/5] Extraction dans !DEST! ...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='Stop'; Expand-Archive -LiteralPath '%WORK%\\%ARCHIVE%' -DestinationPath '%WORK%\\x' -Force; New-Item -ItemType Directory -Force -Path '%DEST%' | Out-Null; Copy-Item -Path '%WORK%\\x\\Bloquepub\\*' -Destination '%DEST%' -Recurse -Force; Write-Host '  Fichiers installes.'"
if errorlevel 1 (
  echo [ERREUR] Extraction impossible : fermez Bloquepub puis relancez ce fichier.
  pause
  exit /b 1
)

echo [4/5] Creation du raccourci dans le menu Demarrer ...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='Stop'; $ws=New-Object -ComObject WScript.Shell; $dir=Join-Path $env:APPDATA 'Microsoft\\Windows\\Start Menu\\Programs'; $lnk=Join-Path $dir 'Bloquepub.lnk'; $s=$ws.CreateShortcut($lnk); $s.TargetPath='%DEST%\\Bloquepub.exe'; $s.WorkingDirectory='%DEST%'; $s.IconLocation='%DEST%\\Bloquepub.exe,0'; $s.Description='Bloquepub - bloqueur de publicites libre'; $s.Save(); Write-Host ('  Raccourci : ' + $lnk)"

echo [5/5] Nettoyage puis lancement ...
rmdir /s /q "!WORK!"
start "" "%DEST%\\Bloquepub.exe"

echo.
echo Bloquepub est installe. Vous le retrouverez dans le menu Demarrer.
pause
endlocal
`;

fs.mkdirSync(releaseDir, { recursive: true });
const setupPath = path.join(releaseDir, "Bloquepub-Setup.bat");
fs.writeFileSync(setupPath, script.replace(/\n/g, "\r\n"));

console.log(`Installeur prêt : ${setupPath} (${(fs.statSync(setupPath).size / 1024).toFixed(1)} Ko)`);
console.log(`Assets à publier dans la Release : Bloquepub-Setup.bat, ${archive}, ${archive}.sha256`);
