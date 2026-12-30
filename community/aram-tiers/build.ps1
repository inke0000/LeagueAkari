param([Parameter(Mandatory=$true)][string]$Archive)
$ErrorActionPreference = 'Stop'
$source = (Resolve-Path -LiteralPath $Archive).Path
if ((Get-FileHash $source).Hash -ne '9b7819d22a50afe13f6a0b382d45ec1da60d3979d25fa7e36f99b8e93221224a') { throw 'Expected official 1.5.1 win-x64 archive' }
Push-Location $PSScriptRoot
try {
  New-Item -ItemType Directory -Path upstream-win | Out-Null
  tar -xf $source -C upstream-win
  if ($LASTEXITCODE) { throw 'Extraction failed' }
  if (Test-Path Akari-Tier) { throw 'Use a clean output directory' }
  Copy-Item upstream-win Akari-Tier -Recurse
  node pack.cjs upstream-win/resources/app.asar Akari-Tier/resources/app.asar
  if ($LASTEXITCODE) { throw 'Pack failed' }
  node manifest.cjs upstream-win
  if ($LASTEXITCODE) { throw 'Manifest failed' }
  node integration.cjs
  if ($LASTEXITCODE) { throw 'Test failed' }
  Copy-Item Start-Akari.cmd,README.md,../../LICENSE -Destination Akari-Tier
  Compress-Archive -Path Akari-Tier -DestinationPath Akari-Tier-1.5.1-win-x64.zip
} finally { Pop-Location }
