$p = "C:\Users\kevin\Desktop\development_portfolio\portfolio\routes.txt"
$bytes = [System.IO.File]::ReadAllBytes($p)
Write-Host ("Primeros bytes: {0:X2} {1:X2} {2:X2} {3:X2}" -f $bytes[0],$bytes[1],$bytes[2],$bytes[3])
Write-Host ("Total: {0} bytes" -f $bytes.Length)
# Si tiene BOM, removerlo
if ($bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF) {
  Write-Host "TIENE BOM - removiendo"
  $text = [System.IO.File]::ReadAllText($p, [System.Text.Encoding]::UTF8)
  $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
  [System.IO.File]::WriteAllText($p, $text, $utf8NoBom)
  Write-Host "OK"
}
