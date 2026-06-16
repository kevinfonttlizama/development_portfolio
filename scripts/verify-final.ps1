$ErrorActionPreference = 'Continue'
$indexPath = "C:\Users\kevin\Desktop\development_portfolio\portfolio\dist\portfolio\browser\index.html"
$html = Get-Content $indexPath -Raw -Encoding UTF8
Write-Host ("logos-marquee:  {0}" -f $html.Contains('logos-marquee'))
Write-Host ("theme-toggle:   {0}" -f $html.Contains('theme-toggle'))
Write-Host ("data-theme:     {0}" -f $html.Contains('data-theme'))
Write-Host ("FONTTECH_LOGO:  {0}" -f $html.Contains('FONTTECH_LOGO'))
Write-Host ("Mojibake:       {0}" -f ($html.IndexOf([char]0x00C3) -ge 0))
Write-Host ("data-tone:      {0}" -f $html.Contains('data-tone'))
# Conteo de img con data-tone
$matches = [regex]::Matches($html, 'data-tone="(\w+)"')
Write-Host ("Total logos con data-tone: {0}" -f $matches.Count)
