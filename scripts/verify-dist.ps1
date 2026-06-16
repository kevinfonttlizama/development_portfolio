$ErrorActionPreference = 'Continue'
Set-Location "C:\Users\kevin\Desktop\development_portfolio\portfolio"
$dist = ".\dist\portfolio\browser"
Write-Host ("dist existe: {0}" -f (Test-Path $dist))
if (Test-Path $dist) {
  Write-Host ("index.html existe: {0}" -f (Test-Path "$dist\index.html"))
  Write-Host ("subdirectorios: {0}" -f ((Get-ChildItem $dist -Directory | Measure-Object).Count))
  Get-ChildItem $dist -Directory | Select-Object -ExpandProperty Name
}
