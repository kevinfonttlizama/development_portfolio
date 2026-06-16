$base = "C:\Users\kevin\Desktop\development_portfolio\portfolio\dist\portfolio\browser"
$paths = @(
  "$base\index.html",
  "$base\contacto\index.html",
  "$base\blog\index.html"
)
foreach ($p in $paths) {
  Write-Host ("=== {0} ===" -f $p)
  if (-not (Test-Path $p)) { Write-Host "NO EXISTE"; continue }
  $bytes = [System.IO.File]::ReadAllBytes($p)
  Write-Host ("Size: {0}" -f $bytes.Length)
  Write-Host ("BOM: {0:X2} {1:X2} {2:X2}" -f $bytes[0],$bytes[1],$bytes[2])
  $text = [System.IO.File]::ReadAllText($p, [System.Text.Encoding]::UTF8)
  $hasMoji = $text.IndexOf([char]0x00C3) -ge 0
  $hasGood = $text.IndexOf([char]0x00E9) -ge 0 -or $text.IndexOf([char]0x00ED) -ge 0
  Write-Host ("Mojibake (Ã): {0}" -f $hasMoji)
  Write-Host ("Acentos correctos (é/í): {0}" -f $hasGood)
}
