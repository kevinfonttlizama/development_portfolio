$paths = @(
  "C:\Users\kevin\Desktop\development_portfolio\portfolio\src\app\contact\contact.component.ts",
  "C:\Users\kevin\Desktop\development_portfolio\portfolio\src\app\contact\contact.component.html",
  "C:\Users\kevin\Desktop\development_portfolio\portfolio\src\app\home\home.component.html",
  "C:\Users\kevin\Desktop\development_portfolio\portfolio\src\app\services\services.data.ts"
)
foreach ($p in $paths) {
  Write-Host ("=== {0} ===" -f (Split-Path $p -Leaf))
  $bytes = [System.IO.File]::ReadAllBytes($p)
  Write-Host ("Total bytes: {0}" -f $bytes.Length)
  Write-Host ("BOM: {0:X2} {1:X2} {2:X2}" -f $bytes[0],$bytes[1],$bytes[2])
  # Find first non-ASCII byte
  $foundIdx = -1
  for ($i = 0; $i -lt $bytes.Length; $i++) {
    if ($bytes[$i] -gt 127) { $foundIdx = $i; break }
  }
  if ($foundIdx -lt 0) { Write-Host "Solo ASCII"; continue }
  $end = [Math]::Min($foundIdx + 8, $bytes.Length - 1)
  $slice = $bytes[$foundIdx..$end]
  $hex = ($slice | ForEach-Object { '{0:X2}' -f $_ }) -join ' '
  Write-Host ("Primer byte no-ASCII @ {0}: {1}" -f $foundIdx, $hex)
}
