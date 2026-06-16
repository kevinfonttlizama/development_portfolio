$ErrorActionPreference = 'Stop'
$path = "C:\Users\kevin\Desktop\development_portfolio\portfolio\src\sitemap.xml"
$today = (Get-Date -Format 'yyyy-MM-dd')

$blogPosts = @(
  @{ slug='como-desarrollar-negocio-online-chile-2026';        date='2026-01-15'; prio='0.85' }
  @{ slug='beneficios-agente-ia-en-tu-sistema-2026';            date='2026-01-22'; prio='0.85' }
  @{ slug='como-evitar-estafas-con-desarrolladores';            date='2026-01-29'; prio='0.80' }
  @{ slug='como-crear-tienda-online-profesional';               date='2026-02-05'; prio='0.80' }
  @{ slug='como-crear-aplicacion-movil-profesional';            date='2026-02-10'; prio='0.80' }
  @{ slug='como-hacer-real-una-idea-de-negocio';                date='2026-02-15'; prio='0.75' }
  @{ slug='freelance-vs-agencia-desarrollo-software-chile-2026';date='2026-02-20'; prio='0.80' }
  @{ slug='pagina-web-vs-aplicacion-web-diferencias';           date='2026-02-22'; prio='0.80' }
  @{ slug='cuanto-cuesta-app-movil-chile-2026';                 date='2026-02-25'; prio='0.85' }
  @{ slug='cuanto-cuesta-pagina-web-profesional-chile-2026';    date='2026-02-27'; prio='0.85' }
  @{ slug='freelance-vs-agencia-desarrollador-web-chile';       date='2026-02-28'; prio='0.75' }
  @{ slug='de-excel-a-web-app-cuando-dar-el-salto-chile';       date='2026-03-01'; prio='0.75' }
)

$services = @(
  'desarrollo-web','desarrollo-movil','agentes-ia','desarrollo-apis',
  'pentesting','seo-posicionamiento','ia-aplicada','web-scraping',
  'devops-servidores','software-escritorio'
)

$xml = New-Object System.Text.StringBuilder
[void]$xml.AppendLine('<?xml version="1.0" encoding="UTF-8"?>')
[void]$xml.AppendLine('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')

# Home
[void]$xml.AppendLine("  <url><loc>https://fonttech.cl/</loc><lastmod>$today</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>")
# Servicios index
[void]$xml.AppendLine("  <url><loc>https://fonttech.cl/servicios</loc><lastmod>$today</lastmod><changefreq>monthly</changefreq><priority>0.95</priority></url>")
# Cada servicio
foreach ($s in $services) {
  [void]$xml.AppendLine("  <url><loc>https://fonttech.cl/servicios/$s</loc><lastmod>$today</lastmod><changefreq>monthly</changefreq><priority>0.9</priority></url>")
}
# Contacto
[void]$xml.AppendLine("  <url><loc>https://fonttech.cl/contacto</loc><lastmod>$today</lastmod><changefreq>monthly</changefreq><priority>0.85</priority></url>")
# Blog index
[void]$xml.AppendLine("  <url><loc>https://fonttech.cl/blog</loc><lastmod>$today</lastmod><changefreq>weekly</changefreq><priority>0.9</priority></url>")
# Blog posts
foreach ($p in $blogPosts) {
  [void]$xml.AppendLine("  <url><loc>https://fonttech.cl/blog/$($p.slug)</loc><lastmod>$($p.date)</lastmod><changefreq>monthly</changefreq><priority>$($p.prio)</priority></url>")
}
[void]$xml.AppendLine('</urlset>')

$xml.ToString() | Set-Content -Encoding UTF8 $path
Write-Host "OK: sitemap.xml regenerado"
