$ErrorActionPreference = "Stop"
$root = Split-Path $PSScriptRoot -Parent
$outPath = Join-Path $root "live.json"
$prev = $null
if (Test-Path $outPath) {
  $prev = Get-Content $outPath -Raw -Encoding UTF8 | ConvertFrom-Json
}

$script:curlBin = if (Get-Command curl.exe -ErrorAction SilentlyContinue) { "curl.exe" } else { "curl" }
$script:tempDir = [IO.Path]::GetTempPath()

function Get-RemoteText([string]$url) {
  $lastError = "Download failed: $url"
  for ($attempt = 1; $attempt -le 2; $attempt++) {
    $tmp = Join-Path $script:tempDir ("fed-live-" + [guid]::NewGuid().ToString() + ".txt")
    try {
      & $script:curlBin --http1.1 -fsSL -A "Mozilla/5.0" --max-time 25 $url -o $tmp
      if ($LASTEXITCODE -eq 0 -and (Test-Path $tmp) -and (Get-Item $tmp).Length -gt 0) {
        return [IO.File]::ReadAllText($tmp)
      }
      $lastError = "Download failed: $url (attempt $attempt, exit $LASTEXITCODE)"
    } finally {
      if (Test-Path $tmp) { Remove-Item $tmp -Force }
    }
    Start-Sleep -Seconds 2
  }
  throw $lastError
}

function Get-PlainText([string]$html) {
  $text = [regex]::Replace($html, "(?s)<script.*?</script>", " ")
  $text = [regex]::Replace($text, "(?s)<style.*?</style>", " ")
  $text = [regex]::Replace($text, "<[^>]+>", " ")
  $text = [System.Net.WebUtility]::HtmlDecode($text)
  return [regex]::Replace($text, "\s+", " ").Trim()
}

function Get-MonthNumber([string]$name) {
  $months = @{
    january = 1; february = 2; march = 3; april = 4; may = 5; june = 6
    july = 7; august = 8; september = 9; october = 10; november = 11; december = 12
    jan = 1; feb = 2; mar = 3; apr = 4; jun = 6; jul = 7; aug = 8; sep = 9; sept = 9; oct = 10; nov = 11; dec = 12
  }
  $key = $name.ToLowerInvariant()
  if (-not $months.ContainsKey($key)) { throw "Unknown month: $name" }
  return [int]$months[$key]
}

$script:fredDown = $false

function Get-FredSeries([string]$id) {
  if ($script:fredDown) { throw "FRED unavailable" }
  try {
    $text = Get-RemoteText "https://fred.stlouisfed.org/graph/fredgraph.csv?id=$id"
  } catch {
    $script:fredDown = $true
    throw
  }
  $rows = @()
  foreach ($line in ($text -split "`r?`n")) {
    if ($line -notmatch "^(\d{4}-\d{2}-\d{2}),(.+)$") { continue }
    $value = $Matches[2].Trim()
    if ($value -eq "" -or $value -eq ".") { continue }
    $rows += [pscustomobject]@{ Date = $Matches[1]; Value = [double]$value }
  }
  if ($rows.Count -lt 2) { throw "FRED series $id has too few observations" }
  return $rows
}

function Get-LastPoint($series) {
  return $series[$series.Count - 1]
}

function Get-YearAgoPoint($series) {
  $last = Get-LastPoint $series
  $target = ([datetime]$last.Date).AddYears(-1).ToString("yyyy-MM-dd")
  $match = $series | Where-Object { $_.Date -eq $target } | Select-Object -Last 1
  if (-not $match) { throw "Missing year-ago observation for $($last.Date)" }
  return $match
}

function Get-YoY([string]$id) {
  $series = Get-FredSeries $id
  $last = Get-LastPoint $series
  $base = Get-YearAgoPoint $series
  $pct = (($last.Value / $base.Value) - 1) * 100
  return [pscustomobject]@{
    Date = $last.Date
    Value = [math]::Round($pct, 1, [MidpointRounding]::AwayFromZero)
  }
}

function Get-LastChange($series) {
  $last = Get-LastPoint $series
  for ($i = $series.Count - 2; $i -ge 0; $i--) {
    if ([math]::Abs($series[$i].Value - $last.Value) -gt 0.0001) {
      $direction = if ($last.Value -gt $series[$i].Value) { "up" } else { "down" }
      return [pscustomobject]@{ Date = $series[$i + 1].Date; Direction = $direction }
    }
  }
  return [pscustomobject]@{ Date = $series[0].Date; Direction = "flat" }
}

function Assert-Range([double]$value, [double]$min, [double]$max, [string]$name) {
  if ($value -lt $min -or $value -gt $max) { throw "$name out of range: $value" }
}

function Use-Prev($name, $fallback) {
  if ($null -ne $prev -and $null -ne $prev.$name) { return $prev.$name }
  return $fallback
}

$live = [ordered]@{
  updatedAt = [datetime]::UtcNow.ToString("yyyy-MM-ddTHH:mm:ssZ")
  asOf = (Get-Date).ToUniversalTime().ToString("yyyy-MM-dd")
  fundsLow = [double](Use-Prev "fundsLow" 4.0)
  fundsHigh = [double](Use-Prev "fundsHigh" 4.25)
  fundsDate = [string](Use-Prev "fundsDate" "2026-12-29")
  fundsChangeDate = [string](Use-Prev "fundsChangeDate" "2026-12-09")
  fundsChange = [string](Use-Prev "fundsChange" "up")
  iorb = [double](Use-Prev "iorb" 4.15)
  iorbDate = [string](Use-Prev "iorbDate" "2026-12-30")
  onRrp = [double](Use-Prev "onRrp" 4.0)
  primaryCredit = [double](Use-Prev "primaryCredit" 4.25)
  srf = [double](Use-Prev "srf" 4.25)
  pce = [double](Use-Prev "pce" 3.8)
  corePce = [double](Use-Prev "corePce" 3.4)
  pceMonth = [string](Use-Prev "pceMonth" "2026-11")
  unemployment = [double](Use-Prev "unemployment" 4.0)
  unemploymentMonth = [string](Use-Prev "unemploymentMonth" "2026-11")
  dxy = [double](Use-Prev "dxy" 106.8)
  dxyDate = [string](Use-Prev "dxyDate" "2026-12-30")
  dxyHigh21m = [double](Use-Prev "dxyHigh21m" 106.9)
  ust10y = [double](Use-Prev "ust10y" 5.07)
  ust10yDate = [string](Use-Prev "ust10yDate" "2026-12-29")
  balanceSheetT = [double](Use-Prev "balanceSheetT" 6.758)
  treasuriesT = [double](Use-Prev "treasuriesT" 4.614)
  mbsT = [double](Use-Prev "mbsT" 1.867)
  balanceDate = [string](Use-Prev "balanceDate" "2026-12-23")
  nextFomcStart = [string](Use-Prev "nextFomcStart" "2027-01-26")
  nextFomcEnd = [string](Use-Prev "nextFomcEnd" "2027-01-27")
  nextFomcKind = [string](Use-Prev "nextFomcKind" "policy")
  sources = [ordered]@{
    rates = "FRED DFEDTARL/DFEDTARU, IORB, RRPONTSYAWARD, DPCREDIT"
    inflation = "FRED PCEPI and PCEPILFE, year-over-year"
    jobs = "FRED UNRATE"
    dollar = "ICE US Dollar Index quote"
    yield = "U.S. Treasury daily par yield curve"
    balance = "FRED WALCL, WSHOTSL, WSHOMCB"
  }
}

try {
  $upper = Get-FredSeries "DFEDTARU"
  $lower = Get-FredSeries "DFEDTARL"
  $up = Get-LastPoint $upper
  $lo = Get-LastPoint $lower
  Assert-Range $lo.Value 0 20 "fundsLow"
  Assert-Range $up.Value 0 20 "fundsHigh"
  if ($up.Value -lt $lo.Value) { throw "Target range inverted" }
  $change = Get-LastChange $upper
  $live.fundsLow = $lo.Value
  $live.fundsHigh = $up.Value
  $live.fundsDate = $up.Date
  $live.fundsChangeDate = $change.Date
  $live.fundsChange = $change.Direction
} catch {
  Write-Warning "FRED funds fallback: $($_.Exception.Message)"
  try {
    $ny = Get-RemoteText "https://markets.newyorkfed.org/api/rates/unsecured/effr/last/1.json" | ConvertFrom-Json
    $row = $ny.refRates | Select-Object -First 1
    Assert-Range ([double]$row.targetRateFrom) 0 20 "fundsLow"
    Assert-Range ([double]$row.targetRateTo) 0 20 "fundsHigh"
    $live.fundsLow = [double]$row.targetRateFrom
    $live.fundsHigh = [double]$row.targetRateTo
    $live.fundsDate = [string]$row.effectiveDate
  } catch {
    Write-Warning "Funds rate fallback: $($_.Exception.Message)"
  }
}

try {
  $iorb = Get-LastPoint (Get-FredSeries "IORB")
  Assert-Range $iorb.Value 0 20 "iorb"
  $live.iorb = $iorb.Value
  $live.iorbDate = $iorb.Date
} catch {
  Write-Warning "IORB fallback: $($_.Exception.Message)"
}

try {
  $rrp = Get-LastPoint (Get-FredSeries "RRPONTSYAWARD")
  Assert-Range $rrp.Value 0 20 "onRrp"
  $live.onRrp = $rrp.Value
} catch {
  Write-Warning "ON RRP fallback: $($_.Exception.Message)"
}

try {
  $credit = Get-LastPoint (Get-FredSeries "DPCREDIT")
  Assert-Range $credit.Value 0 20 "primaryCredit"
  $live.primaryCredit = $credit.Value
  $live.srf = $credit.Value
} catch {
  Write-Warning "Primary credit fallback: $($_.Exception.Message)"
}

if ($script:fredDown) {
  try {
    $calendar = Get-RemoteText "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
    $notes = [regex]::Matches($calendar, 'href="(/newsevents/pressreleases/monetary\d{8}a1\.htm)"') | ForEach-Object { $_.Groups[1].Value } | Select-Object -Unique
    if (-not $notes) { throw "No implementation note links found" }
    $notePath = $notes | Sort-Object -Descending | Select-Object -First 1
    $note = Get-PlainText (Get-RemoteText ("https://www.federalreserve.gov" + $notePath))
    $iorb = [regex]::Match($note, "interest rate paid on reserve balances (?:to|at) ([0-9.]+) percent")
    $rrp = [regex]::Match($note, "reverse repurchase agreement operations at an offering rate of ([0-9.]+) percent")
    $srf = [regex]::Match($note, "standing overnight repurchase agreement operations at a rate of ([0-9.]+) percent")
    $credit = [regex]::Match($note, "primary credit rate to ([0-9.]+) percent")
    if (-not $iorb.Success -or -not $rrp.Success -or -not $credit.Success) { throw "Implementation note rates not found" }
    $live.iorb = [double]$iorb.Groups[1].Value
    $live.onRrp = [double]$rrp.Groups[1].Value
    $live.primaryCredit = [double]$credit.Groups[1].Value
    $live.srf = if ($srf.Success) { [double]$srf.Groups[1].Value } else { [double]$credit.Groups[1].Value }
    $live.iorbDate = [regex]::Match($notePath, "monetary(\d{4})(\d{2})(\d{2})").Groups[1].Value + "-" + [regex]::Match($notePath, "monetary(\d{4})(\d{2})(\d{2})").Groups[2].Value + "-" + [regex]::Match($notePath, "monetary(\d{4})(\d{2})(\d{2})").Groups[3].Value
    Assert-Range $live.iorb 0 20 "iorb"
    Assert-Range $live.onRrp 0 20 "onRrp"
    Assert-Range $live.primaryCredit 0 20 "primaryCredit"
  } catch {
    Write-Warning "Implementation note fallback: $($_.Exception.Message)"
  }
}

try {
  $pce = Get-YoY "PCEPI"
  $core = Get-YoY "PCEPILFE"
  Assert-Range $pce.Value -5 20 "pce"
  Assert-Range $core.Value -5 20 "corePce"
  $live.pce = $pce.Value
  $live.corePce = $core.Value
  $live.pceMonth = $pce.Date.Substring(0, 7)
} catch {
  Write-Warning "FRED PCE fallback: $($_.Exception.Message)"
  try {
    $index = Get-RemoteText "https://www.bea.gov/news/current-releases"
    $href = [regex]::Match($index, 'href="(/news/\d{4}/personal-income-and-outlays-[^"]+)"').Groups[1].Value
    if (-not $href) { throw "BEA current PCE release link not found" }
    $release = Get-PlainText (Get-RemoteText ("https://www.bea.gov" + $href))
    $headline = [regex]::Match($release, "From the same month one year ago, the PCE price index for ([A-Za-z]+) (?:increased|decreased) ([0-9.]+) percent")
    $core = [regex]::Match($release, "Excluding food and energy, the PCE price index (?:increased|decreased) ([0-9.]+) percent from one year ago")
    $slug = [regex]::Match($href, "personal-income-and-outlays-([a-z]+)-(\d{4})")
    if (-not $headline.Success -or -not $core.Success -or -not $slug.Success) { throw "BEA PCE sentences not found" }
    $live.pce = [double]$headline.Groups[2].Value
    $live.corePce = [double]$core.Groups[1].Value
    $live.pceMonth = "{0}-{1:D2}" -f $slug.Groups[2].Value, (Get-MonthNumber $slug.Groups[1].Value)
    Assert-Range $live.pce -5 20 "pce"
    Assert-Range $live.corePce -5 20 "corePce"
  } catch {
    Write-Warning "PCE fallback: $($_.Exception.Message)"
  }
}

try {
  $jobs = Get-LastPoint (Get-FredSeries "UNRATE")
  Assert-Range $jobs.Value 0 25 "unemployment"
  $live.unemployment = [math]::Round($jobs.Value, 1, [MidpointRounding]::AwayFromZero)
  $live.unemploymentMonth = $jobs.Date.Substring(0, 7)
} catch {
  Write-Warning "FRED unemployment fallback: $($_.Exception.Message)"
  try {
    $text = Get-PlainText (Get-RemoteText "https://www.bls.gov/news.release/empsit.nr0.htm")
    $rate = [regex]::Match($text, "unemployment rate changed little at ([0-9.]+) percent|unemployment rate (?:rose|fell|edged up|edged down|increased|decreased) to ([0-9.]+) percent|unemployment rate was ([0-9.]+) percent")
    $period = [regex]::Match($text, "THE EMPLOYMENT SITUATION - ([A-Z]+) (\d{4})")
    if (-not $rate.Success -or -not $period.Success) { throw "BLS unemployment sentence not found" }
    $value = @($rate.Groups[1].Value, $rate.Groups[2].Value, $rate.Groups[3].Value) | Where-Object { $_ } | Select-Object -First 1
    $live.unemployment = [double]$value
    $live.unemploymentMonth = "{0}-{1:D2}" -f $period.Groups[2].Value, (Get-MonthNumber $period.Groups[1].Value)
    Assert-Range $live.unemployment 0 25 "unemployment"
  } catch {
    Write-Warning "BLS page fallback: $($_.Exception.Message)"
    try {
      $payload = '{"seriesid":["LNS14000000"],"latest":true}'
      $tmp = Join-Path $script:tempDir ("fed-bls-" + [guid]::NewGuid().ToString() + ".json")
      & $script:curlBin --http1.1 -fsSL -A "Mozilla/5.0" --max-time 25 -H "Content-Type: application/json" -d $payload "https://api.bls.gov/publicAPI/v2/timeseries/data/" -o $tmp
      if ($LASTEXITCODE -ne 0) { throw "BLS API download failed" }
      $bls = Get-Content $tmp -Raw | ConvertFrom-Json
      Remove-Item $tmp -Force
      $point = $bls.Results.series[0].data | Select-Object -First 1
      if (-not $point) { throw "BLS API returned no unemployment point" }
      $live.unemployment = [double]$point.value
      $live.unemploymentMonth = "{0}-{1}" -f $point.year, $point.period.Substring(1, 2)
      Assert-Range $live.unemployment 0 25 "unemployment"
    } catch {
      Write-Warning "Unemployment fallback: $($_.Exception.Message)"
    }
  }
}

try {
  $treasury = Get-RemoteText "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/2026/all?type=daily_treasury_yield_curve&field_tdr_date_value=2026&page&_format=csv"
  $year = (Get-Date).ToUniversalTime().Year
  if ($year -ne 2026) {
    $treasury = Get-RemoteText "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/$year/all?type=daily_treasury_yield_curve&field_tdr_date_value=$year&page&_format=csv"
  }
  $lines = $treasury -split "`r?`n" | Where-Object { $_.Trim() -ne "" }
  $header = $lines[0].Split(",")
  $tenIndex = [array]::IndexOf($header, "10 Yr")
  if ($tenIndex -lt 0) { $tenIndex = [array]::IndexOf($header, '"10 Yr"') }
  if ($tenIndex -lt 0) { throw "Treasury CSV missing 10 Yr column" }
  $picked = $null
  foreach ($line in $lines[1..($lines.Count - 1)]) {
    $cols = [regex]::Matches($line, '(?:^|,)(?:"([^"]*)"|([^,]*))') | ForEach-Object {
      if ($_.Groups[1].Success) { $_.Groups[1].Value } else { $_.Groups[2].Value }
    }
    if ($cols.Count -le $tenIndex) { continue }
    if ($cols[$tenIndex] -eq "") { continue }
    $parsedDate = [datetime]::ParseExact($cols[0], "MM/dd/yyyy", [cultureinfo]::InvariantCulture)
    if (-not $picked -or $parsedDate -gt $picked.Parsed) {
      $picked = [pscustomobject]@{ Date = $cols[0]; Value = [double]$cols[$tenIndex]; Parsed = $parsedDate }
    }
  }
  if (-not $picked) { throw "No 10-year Treasury observation" }
  Assert-Range $picked.Value 0 20 "ust10y"
  $live.ust10y = [math]::Round($picked.Value, 2, [MidpointRounding]::AwayFromZero)
  $live.ust10yDate = $picked.Parsed.ToString("yyyy-MM-dd")
} catch {
  Write-Warning "Treasury fallback, trying FRED DGS10: $($_.Exception.Message)"
  try {
    $dgs = Get-LastPoint (Get-FredSeries "DGS10")
    Assert-Range $dgs.Value 0 20 "ust10y"
    $live.ust10y = [math]::Round($dgs.Value, 2, [MidpointRounding]::AwayFromZero)
    $live.ust10yDate = $dgs.Date
  } catch {
    Write-Warning "10-year fallback: $($_.Exception.Message)"
  }
}

try {
  $assets = Get-LastPoint (Get-FredSeries "WALCL")
  $tsy = Get-LastPoint (Get-FredSeries "WSHOTSL")
  $mbs = Get-LastPoint (Get-FredSeries "WSHOMCB")
  $live.balanceSheetT = [math]::Round($assets.Value / 1000000, 3, [MidpointRounding]::AwayFromZero)
  $live.treasuriesT = [math]::Round($tsy.Value / 1000000, 3, [MidpointRounding]::AwayFromZero)
  $live.mbsT = [math]::Round($mbs.Value / 1000000, 3, [MidpointRounding]::AwayFromZero)
  $live.balanceDate = $assets.Date
  Assert-Range $live.balanceSheetT 1 20 "balanceSheetT"
} catch {
  Write-Warning "FRED balance sheet fallback: $($_.Exception.Message)"
  try {
    $html = Get-RemoteText "https://www.federalreserve.gov/releases/h41/current/h41.htm"
    $dateMatch = [regex]::Match($html, "Wednesday</span><br><span[^>]*>([A-Za-z]{3} \d{1,2}, \d{4})</span>")
    $assets = [regex]::Match($html, 'id="t7r25c3"[\s\S]*?>([0-9,]+)</span>')
    $tsy = [regex]::Match($html, 'id="t1r3c2"[\s\S]*?>([0-9,]+)</span>')
    $mbs = [regex]::Match($html, 'id="t1r9c2"[\s\S]*?>([0-9,]+)</span>')
    if (-not $dateMatch.Success -or -not $assets.Success -or -not $tsy.Success -or -not $mbs.Success) {
      throw "H.4.1 figures not found"
    }
    $live.balanceDate = ([datetime]::ParseExact($dateMatch.Groups[1].Value, "MMM d, yyyy", [cultureinfo]::InvariantCulture)).ToString("yyyy-MM-dd")
    $live.balanceSheetT = [math]::Round(([double]($assets.Groups[1].Value -replace ",", "")) / 1000000, 3, [MidpointRounding]::AwayFromZero)
    $live.treasuriesT = [math]::Round(([double]($tsy.Groups[1].Value -replace ",", "")) / 1000000, 3, [MidpointRounding]::AwayFromZero)
    $live.mbsT = [math]::Round(([double]($mbs.Groups[1].Value -replace ",", "")) / 1000000, 3, [MidpointRounding]::AwayFromZero)
    Assert-Range $live.balanceSheetT 1 20 "balanceSheetT"
  } catch {
    Write-Warning "Balance sheet fallback: $($_.Exception.Message)"
  }
}

try {
  $chartText = Get-RemoteText "https://query1.finance.yahoo.com/v8/finance/chart/DX-Y.NYB?interval=1d&range=2y"
  $chart = $chartText | ConvertFrom-Json
  $result = $chart.chart.result[0]
  $price = [double]$result.meta.regularMarketPrice
  Assert-Range $price 50 200 "dxy"
  $stamp = [datetimeoffset]::FromUnixTimeSeconds([int64]$result.meta.regularMarketTime).UtcDateTime
  $closes = $result.indicators.quote[0].close
  $times = $result.timestamp
  $cut = [int64]$result.meta.regularMarketTime - [int64](21 * 30.4375 * 86400)
  $high = 0.0
  for ($i = 0; $i -lt $times.Count; $i++) {
    if ($null -eq $closes[$i]) { continue }
    if ([int64]$times[$i] -ge $cut -and [double]$closes[$i] -gt $high) { $high = [double]$closes[$i] }
  }
  if ($high -le 0) { $high = $price }
  $live.dxy = [math]::Round($price, 2, [MidpointRounding]::AwayFromZero)
  $live.dxyDate = $stamp.ToString("yyyy-MM-dd")
  $live.dxyHigh21m = [math]::Round($high, 2, [MidpointRounding]::AwayFromZero)
} catch {
  Write-Warning "DXY fallback: $($_.Exception.Message)"
}

$meetings = @(
  @{ Start = "2026-12-09"; End = "2026-12-10"; Kind = "policy" },
  @{ Start = "2027-01-26"; End = "2027-01-27"; Kind = "policy" },
  @{ Start = "2027-03-16"; End = "2027-03-17"; Kind = "policy" },
  @{ Start = "2027-04-27"; End = "2027-04-28"; Kind = "policy" },
  @{ Start = "2027-06-08"; End = "2027-06-09"; Kind = "policy" },
  @{ Start = "2027-07-27"; End = "2027-07-28"; Kind = "policy" },
  @{ Start = "2027-09-14"; End = "2027-09-15"; Kind = "policy" },
  @{ Start = "2027-10-26"; End = "2027-10-27"; Kind = "strategy" },
  @{ Start = "2027-11-16"; End = "2027-11-17"; Kind = "policy" },
  @{ Start = "2028-01-25"; End = "2028-01-26"; Kind = "policy" }
)
$today = (Get-Date).ToUniversalTime().ToString("yyyy-MM-dd")
$next = $meetings | Where-Object { $_.End -ge $today } | Select-Object -First 1
if ($next) {
  $live.nextFomcStart = $next.Start
  $live.nextFomcEnd = $next.End
  $live.nextFomcKind = $next.Kind
}

$dates = @($live.fundsDate, $live.pceMonth + "-01", $live.unemploymentMonth + "-01", $live.dxyDate, $live.ust10yDate, $live.balanceDate) | Sort-Object
$live.asOf = $dates[-1]

$json = $live | ConvertTo-Json -Depth 5
[IO.File]::WriteAllText($outPath, $json + "`n", [Text.UTF8Encoding]::new($false))
Write-Output "Wrote $outPath"
Write-Output ("funds={0}-{1} pce={2} u={3} dxy={4} ust10y={5} assets={6}T asOf={7}" -f $live.fundsLow, $live.fundsHigh, $live.pce, $live.unemployment, $live.dxy, $live.ust10y, $live.balanceSheetT, $live.asOf)
