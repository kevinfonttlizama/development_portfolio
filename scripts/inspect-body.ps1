$p = "C:\Users\kevin\Desktop\development_portfolio\portfolio\dist\portfolio\browser\contacto\index.html"
$text = [System.IO.File]::ReadAllText($p, [System.Text.Encoding]::UTF8)
# Buscar "<h1" y mostrar contexto
$idx = $text.IndexOf("<h1")
while ($idx -ge 0) {
  $len = [Math]::Min(120, $text.Length - $idx)
  $ctx = $text.Substring($idx, $len) -replace "[`r`n]", ' '
  Write-Host ("H1 @{0}: {1}" -f $idx, $ctx)
  $idx = $text.IndexOf("<h1", $idx+1)
}
Write-Host "---"
$idx = $text.IndexOf("body")
$bodyStart = $text.IndexOf("<body", 0)
$bodyEnd = $text.IndexOf("</body>", $bodyStart)
$bodyText = $text.Substring($bodyStart, $bodyEnd - $bodyStart)
$count = 0
$pos = 0
while (($pos = $bodyText.IndexOf([char]0x00C3, $pos)) -ge 0) {
  $count++
  $pos++
  if ($count -le 5) {
    $start = [Math]::Max(0, $pos - 20)
    $len = [Math]::Min(50, $bodyText.Length - $start)
    Write-Host ("Body mojibake @{0}: {1}" -f $pos, ($bodyText.Substring($start, $len) -replace "[`r`n]", ' '))
  }
}
Write-Host ("Mojibake en BODY total: {0}" -f $count)
