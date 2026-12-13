# Bygger alla spel och laddar upp till GitHub Pages.
# Kor fran mappen Matte:  powershell -ExecutionPolicy Bypass -File .\_kalla\publicera.ps1 "Vad som andrats"
param([string]$Meddelande = "Uppdaterade mattespelen")
$ErrorActionPreference = "Stop"
$root = Split-Path $PSScriptRoot -Parent
Set-Location $root

& powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot "bygg.ps1")
if ($LASTEXITCODE -ne 0) { throw "Bygget misslyckades" }

git add -A
git diff --cached --quiet
if ($LASTEXITCODE -eq 0) { Write-Output "Inga andringar att ladda upp."; exit 0 }
git commit -q -m $Meddelande
git push -q
if ($LASTEXITCODE -ne 0) { throw "Uppladdningen misslyckades" }
Write-Output "Uppladdat. Sidan uppdateras om 1-2 minuter: https://ruslanengineering.github.io/mattespel/"
