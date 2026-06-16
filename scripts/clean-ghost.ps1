$base = "C:\Users\kevin\Desktop\development_portfolio\portfolio\dist\portfolio\browser"
Get-ChildItem $base -Force | Where-Object { $_.Name -match '^\uFEFF' } | ForEach-Object {
  Write-Host ("Eliminando: {0}" -f $_.FullName)
  Remove-Item -Recurse -Force -LiteralPath $_.FullName
}
$dirs = Get-ChildItem $base -Directory
Write-Host ("Total dirs: {0}" -f $dirs.Count)
