# Avisa a Bing (y a los demás buscadores de IndexNow: Yandex, Seznam, Naver) de las páginas del sitio.
# Uso: powershell -NoProfile -ExecutionPolicy Bypass -File script\indexnow.ps1            (todo el sitemap)
#      powershell -NoProfile -ExecutionPolicy Bypass -File script\indexnow.ps1 -Urls https://lavadotinacos.com/blog/x
# Córrelo después de publicar artículos o cambios. La llave es pública a propósito: vive en client/public/<llave>.txt.
param([string[]]$Urls)

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$sitio = 'lavadotinacos.com'
$llave = '40ea6de82acaf38b671e5123ac10185e'

if (-not $Urls) {
  [xml]$mapa = (Invoke-WebRequest "https://$sitio/sitemap.xml" -UseBasicParsing).Content
  $Urls = @($mapa.urlset.url | ForEach-Object { $_.loc })
}
# La llave tiene que estar publicada o IndexNow rechaza el aviso.
$publicada = (Invoke-WebRequest "https://$sitio/$llave.txt" -UseBasicParsing).Content.Trim()
if ($publicada -ne $llave) { throw "La llave no está publicada en https://$sitio/$llave.txt" }

$cuerpo = @{ host = $sitio; key = $llave; keyLocation = "https://$sitio/$llave.txt"; urlList = $Urls } | ConvertTo-Json
$r = Invoke-WebRequest 'https://api.indexnow.org/indexnow' -Method Post -ContentType 'application/json; charset=utf-8' -Body ([Text.Encoding]::UTF8.GetBytes($cuerpo)) -UseBasicParsing
"IndexNow respondió $($r.StatusCode) por $($Urls.Count) direcciones."
