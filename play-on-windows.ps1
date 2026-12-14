Set-Location -Path $PSScriptRoot
if (-not (Test-Path "node_modules")) {
  Write-Host "Installing dependencies..." -ForegroundColor Cyan
  npm install
}
Write-Host "Starting Football Fantastic FCs in your Windows browser at http://127.0.0.1:5173 ..." -ForegroundColor Green
npm run play:win
