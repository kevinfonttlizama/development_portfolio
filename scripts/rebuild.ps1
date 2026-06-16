$ErrorActionPreference = 'Stop'
Set-Location "C:\Users\kevin\Desktop\development_portfolio\portfolio"
if (Test-Path .\dist) { Remove-Item -Recurse -Force .\dist }
chcp 65001 | Out-Null
$env:LANG = "en_US.UTF-8"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
npm run prerender
