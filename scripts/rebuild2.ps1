$ErrorActionPreference = 'Continue'
Set-Location "C:\Users\kevin\Desktop\development_portfolio\portfolio"
if (Test-Path .\dist) { cmd /c "rmdir /s /q dist" }
chcp 65001 | Out-Null
$env:LANG = "en_US.UTF-8"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
npm run prerender 2>&1 | Tee-Object -Variable buildOut | Select-Object -Last 25
Write-Host "===== VERIFY ====="
$indexPath = ".\dist\portfolio\browser\index.html"
if (Test-Path $indexPath) {
  $html = Get-Content $indexPath -Raw -Encoding UTF8
  Write-Host ("Has logos-marquee: {0}" -f $html.Contains('logos-marquee'))
  Write-Host ("Has theme-toggle:  {0}" -f $html.Contains('theme-toggle'))
  Write-Host ("Has data-theme:    {0}" -f $html.Contains('data-theme'))
  Write-Host ("Has FONTTECH:      {0}" -f $html.Contains('FONTTECH_LOGO'))
  $mojibake = $html.IndexOf([char]0x00C3) -ge 0
  Write-Host ("Mojibake:          {0}" -f $mojibake)
} else {
  Write-Host "index.html NO existe en dist"
}
