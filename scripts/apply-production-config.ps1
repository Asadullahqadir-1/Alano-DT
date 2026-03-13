param(
  [string]$ConfigPath = ".\site\deploy-config.json"
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path $ConfigPath)) {
  throw "Config file not found: $ConfigPath"
}

$config = Get-Content -Raw -Path $ConfigPath | ConvertFrom-Json
$domain = ($config.siteDomain).Trim().TrimEnd('/')
$affiliate = ($config.affiliateUrl).Trim()

if ([string]::IsNullOrWhiteSpace($domain) -or [string]::IsNullOrWhiteSpace($affiliate)) {
  throw "Both siteDomain and affiliateUrl are required in $ConfigPath"
}

if (-not $domain.StartsWith("http")) {
  throw "siteDomain must include protocol, e.g. https://yourdomain.com"
}

$siteRoot = ".\site"
if (-not (Test-Path $siteRoot)) {
  throw "Site folder not found at .\\site"
}

$htmlFiles = Get-ChildItem -Path $siteRoot -Recurse -Filter "*.html"
foreach ($file in $htmlFiles) {
  $content = Get-Content -Raw -Path $file.FullName
  $content = $content.Replace("YOUR_REFERRAL_LINK", $affiliate)
  $content = $content.Replace("https://example.com", $domain)
  Set-Content -Path $file.FullName -Value $content -Encoding UTF8
}

$robotsPath = Join-Path $siteRoot "robots.txt"
if (Test-Path $robotsPath) {
  $robots = Get-Content -Raw -Path $robotsPath
  $robots = $robots.Replace("https://example.com", $domain)
  Set-Content -Path $robotsPath -Value $robots -Encoding UTF8
}

$sitemapPath = Join-Path $siteRoot "sitemap.xml"
if (Test-Path $sitemapPath) {
  $sitemap = Get-Content -Raw -Path $sitemapPath
  $sitemap = $sitemap.Replace("https://example.com", $domain)
  Set-Content -Path $sitemapPath -Value $sitemap -Encoding UTF8
}

Write-Output "Production config applied successfully."
Write-Output "Domain: $domain"
Write-Output "Affiliate URL configured across HTML pages."
Write-Output "Updated files: $($htmlFiles.Count) HTML pages + robots/sitemap (if present)."
