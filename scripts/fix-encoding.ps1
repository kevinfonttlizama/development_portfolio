# Repair encoding: undo CP1252 mis-interpretation of UTF-8 source
$ErrorActionPreference = 'Stop'
$src = "C:\Users\kevin\Desktop\development_portfolio\portfolio\src"
$files = Get-ChildItem -Path $src -Recurse -Include *.ts,*.html,*.scss,*.txt,*.xml
$cp1252 = [System.Text.Encoding]::GetEncoding(1252)
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

$mojibakePattern = [char]0x00C3,[char]0x00C2,[char]0x00E2 -join '|'

$count = 0
foreach ($f in $files) {
  $broken = [System.IO.File]::ReadAllText($f.FullName, [System.Text.Encoding]::UTF8)
  $hasMojibake = $false
  foreach ($ch in [char]0x00C3,[char]0x00C2,[char]0x00E2) {
    if ($broken.IndexOf($ch) -ge 0) { $hasMojibake = $true; break }
  }
  if (-not $hasMojibake) { continue }
  $bytes = $cp1252.GetBytes($broken)
  $repaired = [System.Text.Encoding]::UTF8.GetString($bytes)
  [System.IO.File]::WriteAllText($f.FullName, $repaired, $utf8NoBom)
  $count++
  Write-Host ("Reparado: {0}" -f $f.FullName.Substring($src.Length + 1))
}
Write-Host ("TOTAL: {0}" -f $count)
