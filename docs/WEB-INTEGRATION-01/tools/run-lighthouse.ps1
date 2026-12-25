$ErrorActionPreference = 'Continue'
$base = 'https://80456a97.zhongsai-website-v2.pages.dev'
$out = 'docs\WEB-INTEGRATION-01\evidence\lighthouse'
New-Item -ItemType Directory -Force $out | Out-Null
$pages = @(
  @('en-home','/en/'),
  @('zh-home','/zh/'),
  @('en-configurator','/en/configurator/'),
  @('zh-configurator','/zh/configurator/'),
  @('en-manufacturing','/en/manufacturing-quality/'),
  @('en-engineering','/en/engineering-design/'),
  @('en-workshop','/en/steel-workshop/'),
  @('en-warehouse','/en/steel-warehouse/'),
  @('en-thailand','/en/markets/thailand/'),
  @('en-contact','/en/contact/'),
  @('en-article-eave','/en/blog/steel-structure-eave-height-clear-height-planning/'),
  @('zh-article-cost','/zh/blog/gangjiegou-changfang-zaojia-zhinan/')
)
foreach ($p in $pages) {
  foreach ($run in 1..3) {
    $file = Join-Path $out ("{0}-m{1}.json" -f $p[0], $run)
    if (Test-Path $file) { continue }
    & npx --yes lighthouse@12.8.2 ($base + $p[1]) --only-categories=performance --form-factor=mobile --throttling-method=simulate --quiet --chrome-flags="--headless=new --disable-gpu --no-sandbox" --max-wait-for-load=45000 --output=json --output-path=$file *> $null
    Write-Output ("{0} m{1} exit={2}" -f $p[0], $run, $LASTEXITCODE)
  }
}
# desktop baseline EN home
$file = Join-Path $out 'en-home-d1.json'
if (-not (Test-Path $file)) {
  & npx --yes lighthouse@12.8.2 ($base + '/en/') --only-categories=performance --form-factor=desktop --screenEmulation.mobile=false --throttling-method=simulate --quiet --chrome-flags="--headless=new --disable-gpu --no-sandbox" --max-wait-for-load=45000 --output=json --output-path=$file *> $null
  Write-Output ("en-home d1 exit={0}" -f $LASTEXITCODE)
}
Write-Output 'LIGHTHOUSE_DONE'
