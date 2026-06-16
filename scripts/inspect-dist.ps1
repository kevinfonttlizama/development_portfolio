$p = "C:\Users\kevin\Desktop\development_portfolio\portfolio\dist\portfolio\browser\contacto\index.html"
$text = [System.IO.File]::ReadAllText($p, [System.Text.Encoding]::UTF8)
$idx = $text.IndexOf("Cu")
while ($idx -ge 0) {
  $sub = $text.Substring($idx, [Math]::Min(40, $text.Length - $idx))
  Write-Host ("@ {0}: {1}" -f $idx, $sub)
  $idx = $text.IndexOf("Cu", $idx + 1)
  if ($idx -gt 5000) { break }
}
Write-Host "--- bytes around 'Cu' ---"
$bytes = [System.IO.File]::ReadAllBytes($p)
$find = [System.Text.Encoding]::UTF8.GetBytes("Cu")
for ($i = 0; $i -lt $bytes.Length - 1; $i++) {
  if ($bytes[$i] -eq $find[0] -and $bytes[$i+1] -eq $find[1]) {
    $slice = $bytes[$i..([Math]::Min($i+30, $bytes.Length-1))]
    $hex = ($slice | ForEach-Object { '{0:X2}' -f $_ }) -join ' '
    Write-Host ("@ {0}: {1}" -f $i, $hex)
    break
  }
}
