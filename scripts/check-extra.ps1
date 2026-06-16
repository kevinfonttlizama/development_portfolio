$paths = @(
  "C:\Users\kevin\Desktop\development_portfolio\portfolio\dist\portfolio\browser\servicios\desarrollo-web\index.html",
  "C:\Users\kevin\Desktop\development_portfolio\portfolio\dist\portfolio\browser\blog\como-crear-tienda-online-profesional\index.html"
)
foreach ($p in $paths) {
  Write-Host ("=== {0} ===" -f (Split-Path (Split-Path $p) -Leaf))
  if (-not (Test-Path $p)) { Write-Host "NO EXISTE"; continue }
  $text = [System.IO.File]::ReadAllText($p, [System.Text.Encoding]::UTF8)
  $hasMoji = $text.IndexOf([char]0x00C3) -ge 0
  $hasGood = $text.IndexOf([char]0x00E9) -ge 0
  Write-Host ("Mojibake: {0} | Acentos OK: {1} | Size: {2}" -f $hasMoji, $hasGood, $text.Length)
}
