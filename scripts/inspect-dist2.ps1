$paths = @(
  "C:\Users\kevin\Desktop\development_portfolio\portfolio\dist\portfolio\browser\index.html",
  "C:\Users\kevin\Desktop\development_portfolio\portfolio\dist\portfolio\browser\blog\index.html",
  "C:\Users\kevin\Desktop\development_portfolio\portfolio\dist\portfolio\browser\contacto\index.html"
)
foreach ($p in $paths) {
  Write-Host ("=== {0} ===" -f $p)
  $text = [System.IO.File]::ReadAllText($p, [System.Text.Encoding]::UTF8)
  # buscar todas las posiciones de Ã y mostrar contexto
  $count = 0
  $idx = 0
  while (($idx = $text.IndexOf([char]0x00C3, $idx)) -ge 0) {
    $start = [Math]::Max(0, $idx - 15)
    $len = [Math]::Min(35, $text.Length - $start)
    $ctx = $text.Substring($start, $len) -replace "[`r`n]", ' '
    Write-Host ("  @{0}: {1}" -f $idx, $ctx)
    $count++
    if ($count -ge 5) { break }
    $idx++
  }
  Write-Host ("  Total Ã: {0}+" -f $count)
}
