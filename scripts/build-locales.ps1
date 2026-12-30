$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = New-Object System.Text.UTF8Encoding $false
$OutputEncoding = New-Object System.Text.UTF8Encoding $false
$root = Split-Path $PSScriptRoot -Parent
$srcDir = Join-Path $PSScriptRoot "source"
$cacheDir = Join-Path $PSScriptRoot "cache"
$localeDir = Join-Path $root "locales"
$statusPath = Join-Path $PSScriptRoot "build-status.txt"
New-Item -ItemType Directory -Force -Path $cacheDir, $localeDir | Out-Null
function Write-Status([string]$msg) {
  Add-Content -Path $statusPath -Value ((Get-Date -Format "HH:mm:ss") + " " + $msg) -Encoding UTF8
}

$targets = @(
  @{ code = "zh-TW"; tl = "zh-TW"; sl = "zh-CN"; from = "zh" },
  @{ code = "es"; tl = "es"; sl = "en"; from = "en" },
  @{ code = "fr"; tl = "fr"; sl = "en"; from = "en" },
  @{ code = "de"; tl = "de"; sl = "en"; from = "en" },
  @{ code = "ja"; tl = "ja"; sl = "en"; from = "en" },
  @{ code = "ko"; tl = "ko"; sl = "en"; from = "en" },
  @{ code = "pt"; tl = "pt"; sl = "en"; from = "en" },
  @{ code = "ru"; tl = "ru"; sl = "en"; from = "en" },
  @{ code = "ar"; tl = "ar"; sl = "en"; from = "en" },
  @{ code = "hi"; tl = "hi"; sl = "en"; from = "en" },
  @{ code = "it"; tl = "it"; sl = "en"; from = "en" },
  @{ code = "nl"; tl = "nl"; sl = "en"; from = "en" },
  @{ code = "tr"; tl = "tr"; sl = "en"; from = "en" },
  @{ code = "pl"; tl = "pl"; sl = "en"; from = "en" },
  @{ code = "vi"; tl = "vi"; sl = "en"; from = "en" },
  @{ code = "th"; tl = "th"; sl = "en"; from = "en" },
  @{ code = "id"; tl = "id"; sl = "en"; from = "en" },
  @{ code = "ms"; tl = "ms"; sl = "en"; from = "en" },
  @{ code = "sv"; tl = "sv"; sl = "en"; from = "en" },
  @{ code = "no"; tl = "no"; sl = "en"; from = "en" },
  @{ code = "da"; tl = "da"; sl = "en"; from = "en" },
  @{ code = "fi"; tl = "fi"; sl = "en"; from = "en" },
  @{ code = "el"; tl = "el"; sl = "en"; from = "en" },
  @{ code = "he"; tl = "he"; sl = "en"; from = "en" },
  @{ code = "cs"; tl = "cs"; sl = "en"; from = "en" },
  @{ code = "ro"; tl = "ro"; sl = "en"; from = "en" },
  @{ code = "hu"; tl = "hu"; sl = "en"; from = "en" },
  @{ code = "uk"; tl = "uk"; sl = "en"; from = "en" },
  @{ code = "bn"; tl = "bn"; sl = "en"; from = "en" },
  @{ code = "ur"; tl = "ur"; sl = "en"; from = "en" },
  @{ code = "fa"; tl = "fa"; sl = "en"; from = "en" },
  @{ code = "fil"; tl = "fil"; sl = "en"; from = "en" },
  @{ code = "sw"; tl = "sw"; sl = "en"; from = "en" },
  @{ code = "ta"; tl = "ta"; sl = "en"; from = "en" }
)

$skipKeys = @{
  id = $true; img = $true; num = $true; year = $true; tone = $true
  max = $true; target = $true; share = $true; rate = $true; inflation = $true
  balance = $true; answer = $true
}

function Read-Json($path) {
  return (Get-Content -Raw -Encoding UTF8 $path | ConvertFrom-Json)
}

function Merge-Extra($obj, $extra) {
  foreach ($p in $extra.PSObject.Properties) {
    $obj | Add-Member -NotePropertyName $p.Name -NotePropertyValue $p.Value -Force
  }
  return $obj
}

function Test-Translatable([string]$text) {
  if ([string]::IsNullOrWhiteSpace($text)) { return $false }
  if ($text -like "images/*") { return $false }
  return [regex]::IsMatch($text, '\p{L}')
}

function Protect-Placeholders([string]$text) {
  $map = @{}
  $i = 0
  $protected = $text
  $matches = [regex]::Matches($text, '\{[A-Za-z]+\}')
  for ($n = $matches.Count - 1; $n -ge 0; $n--) {
    $m = $matches[$n]
    $token = "[[" + $n + "]]"
    $map[$token] = $m.Value
    $protected = $protected.Remove($m.Index, $m.Length).Insert($m.Index, $token)
  }
  return @{ text = $protected; map = $map }
}

function Restore-Placeholders([string]$text, $map) {
  foreach ($k in $map.Keys) { $text = $text.Replace($k, $map[$k]) }
  return $text
}

function Split-LongText([string]$text) {
  $parts = New-Object System.Collections.Generic.List[string]
  $chunks = [regex]::Split($text, '(?<=[。！？.!?；;])')
  $buf = ""
  foreach ($chunk in $chunks) {
    if (-not $chunk) { continue }
    $candidate = $buf + $chunk
    if ($buf -and ([uri]::EscapeDataString($candidate).Length -gt 900)) {
      [void]$parts.Add($buf)
      $buf = $chunk
    } else {
      $buf = $candidate
    }
    while ([uri]::EscapeDataString($buf).Length -gt 900) {
      $take = [Math]::Min(180, $buf.Length)
      [void]$parts.Add($buf.Substring(0, $take))
      $buf = $buf.Substring($take)
    }
  }
  if ($buf) { [void]$parts.Add($buf) }
  if ($parts.Count -eq 0) { [void]$parts.Add($text) }
  return $parts.ToArray()
}

function Translate-One([string]$text, [string]$sl, [string]$tl) {
  Write-Host ("translate-one enc=" + [uri]::EscapeDataString($text).Length)
  if ([uri]::EscapeDataString($text).Length -le 1400) {
    $one = Invoke-TranslateBatch -items @($text) -sl $sl -tl $tl
    return $one[0]
  }
  $pieces = Split-LongText $text
  Write-Host ("pieces=" + $pieces.Count)
  $out = New-Object System.Collections.Generic.List[string]
  foreach ($piece in $pieces) {
    Write-Status ("piece enc=" + [uri]::EscapeDataString($piece).Length)
    $got = @(Invoke-TranslateBatch -items @($piece) -sl $sl -tl $tl)
    [void]$out.Add([string]$got[0])
    Start-Sleep -Milliseconds 120
  }
  return ($out -join "")
}

function Invoke-TranslateBatch([string[]]$items, [string]$sl, [string]$tl) {
  $qs = ($items | ForEach-Object { "q=" + [uri]::EscapeDataString($_) }) -join "&"
  $url = "https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=$sl&tl=$tl&$qs"
  $attempt = 0
  $rawText = ""
  while ($attempt -lt 6) {
    $attempt++
    try {
      $tmp = [IO.Path]::GetTempFileName()
      & curl.exe -s --max-time 40 -A "Mozilla/5.0" --url $url -o $tmp
      if (-not (Test-Path $tmp) -or (Get-Item $tmp).Length -eq 0) { throw "empty" }
      $rawText = [IO.File]::ReadAllText($tmp, [Text.Encoding]::UTF8)
      Remove-Item $tmp -Force
      if ($rawText -match "Sorry|automated queries|<html") { throw "blocked" }
      $parsed = $rawText | ConvertFrom-Json
      $list = New-Object System.Collections.Generic.List[string]
      if ($parsed -is [string]) {
        [void]$list.Add([string]$parsed)
      } else {
        foreach ($item in @($parsed)) {
          if ($item -is [System.Array]) { [void]$list.Add([string]$item[0]) }
          else { [void]$list.Add([string]$item) }
        }
      }
      if ($list.Count -ne $items.Count) { throw ("count " + $list.Count + "/" + $items.Count + " raw=" + $rawText.Substring(0, [Math]::Min(120, $rawText.Length))) }
      return ,$list.ToArray()
    } catch {
      Write-Host ("retry " + $attempt + " " + $_.Exception.Message)
      Start-Sleep -Seconds ([Math]::Min(8, $attempt * 2))
    }
  }
  throw ("Translate failed for " + $tl + " " + $rawText)
}

function Get-Cache($code) {
  $path = Join-Path $cacheDir ($code + ".json")
  $table = @{}
  if (Test-Path $path) {
    $obj = Read-Json $path
    foreach ($p in $obj.PSObject.Properties) { $table[$p.Name] = [string]$p.Value }
  }
  return $table
}

function Save-Cache($code, $table) {
  $path = Join-Path $cacheDir ($code + ".json")
  $ordered = [ordered]@{}
  foreach ($k in ($table.Keys | Sort-Object)) { $ordered[$k] = $table[$k] }
  ($ordered | ConvertTo-Json -Depth 4) | Set-Content -Encoding UTF8 $path
}

function Translate-List([string[]]$texts, [string]$sl, [string]$tl, $cache) {
  $pending = New-Object System.Collections.Generic.List[string]
  foreach ($t in $texts) {
    if (-not $cache.ContainsKey($t)) { [void]$pending.Add($t) }
  }
  $unique = $pending | Select-Object -Unique
  $batch = New-Object System.Collections.Generic.List[string]
  $batchLen = 0
  function Flush-Batch {
    if ($batch.Count -eq 0) { return }
    $translated = Invoke-TranslateBatch -items $batch.ToArray() -sl $sl -tl $tl
    for ($i = 0; $i -lt $batch.Count; $i++) { $cache[$batch[$i]] = $translated[$i] }
    $batch.Clear()
    $script:batchLen = 0
    Start-Sleep -Milliseconds 180
  }
  foreach ($text in $unique) {
    $prot = Protect-Placeholders $text
    $piece = $prot.text
    $encoded = [uri]::EscapeDataString($piece).Length + 3
    if ($encoded -gt 1400) {
      Flush-Batch
      $one = Invoke-TranslateBatch -items @($piece) -sl $sl -tl $tl
      $cache[$text] = Restore-Placeholders $one[0] $prot.map
      Start-Sleep -Milliseconds 180
      continue
    }
    if (($batchLen + $encoded) -gt 1500 -or $batch.Count -ge 12) { Flush-Batch }
    # store original text as cache key; translate protected form via side map
    [void]$batch.Add($piece)
    $batchLen += $encoded
    if (-not $script:protMaps) { $script:protMaps = @{} }
    $script:protMaps[$piece] = @{ original = $text; map = $prot.map }
  }
  if ($batch.Count -gt 0) {
    $translated = Invoke-TranslateBatch -items $batch.ToArray() -sl $sl -tl $tl
    for ($i = 0; $i -lt $batch.Count; $i++) {
      $piece = $batch[$i]
      $info = $script:protMaps[$piece]
      $cache[$info.original] = Restore-Placeholders $translated[$i] $info.map
    }
    $batch.Clear()
    Start-Sleep -Milliseconds 180
  }
}

# Fix Flush-Batch usage: rewrite Translate-List more simply below by replacing function at runtime is messy.
# The function above has a nested function and incomplete placeholder handling for batches.
# It will be replaced by the simpler implementation that follows. The parser still defines it; the call uses Translate-Texts.

function Translate-Texts([string[]]$texts, [string]$sl, [string]$tl, $cache) {
  $need = @()
  foreach ($t in ($texts | Select-Object -Unique)) {
    if (-not $cache.ContainsKey($t)) { $need += $t }
  }
  Write-Output ("need " + $need.Count)
  $i = 0
  while ($i -lt $need.Count) {
    $batch = New-Object System.Collections.Generic.List[string]
    $originals = New-Object System.Collections.Generic.List[string]
    $maps = New-Object System.Collections.Generic.List[object]
    $len = 0
    while ($i -lt $need.Count) {
      $original = $need[$i]
      $prot = Protect-Placeholders $original
      $encoded = [uri]::EscapeDataString($prot.text).Length + 3
      if ($batch.Count -gt 0 -and (($len + $encoded) -gt 1500 -or $batch.Count -ge 10 -or $encoded -gt 1400)) { break }
      if ($encoded -gt 1400 -and $batch.Count -eq 0) {
        Write-Output ("long " + $i + "/" + $need.Count + " chars=" + $prot.text.Length)
        $one = Translate-One -text $prot.text -sl $sl -tl $tl
        Write-Status ("long done i=" + $i + " outLen=" + ([string]$one).Length)
        $cache[$original] = Restore-Placeholders ([string]$one) $prot.map
        $i++
        Start-Sleep -Milliseconds 160
        continue
      }
      [void]$batch.Add($prot.text)
      [void]$originals.Add($original)
      [void]$maps.Add($prot.map)
      $len += $encoded
      $i++
    }
    if ($batch.Count -gt 0) {
      Write-Output ("batch " + $i + "/" + $need.Count + " size=" + $batch.Count)
      $translated = Invoke-TranslateBatch -items $batch.ToArray() -sl $sl -tl $tl
      for ($n = 0; $n -lt $batch.Count; $n++) {
        $cache[$originals[$n]] = Restore-Placeholders $translated[$n] $maps[$n]
      }
      Start-Sleep -Milliseconds 160
      if ($script:cacheCode -and ($i % 40 -lt $batch.Count)) { Save-Cache $script:cacheCode $cache }
    }
  }
}

function Collect-Strings($node, [string]$key, $bag) {
  if ($null -eq $node) { return }
  if ($node -is [string]) {
    if (-not $skipKeys.ContainsKey($key) -and (Test-Translatable $node)) {
      if ($node -match '<[a-zA-Z]') {
        $parts = [regex]::Split($node, '(<[^>]+>)')
        foreach ($part in $parts) {
          if ($part -and $part -notmatch '^<' -and (Test-Translatable $part)) { [void]$bag.Add($part) }
        }
      } else {
        [void]$bag.Add($node)
      }
    }
    return
  }
  if ($node -is [System.Array] -or $node -is [System.Collections.IList]) {
    foreach ($item in $node) { Collect-Strings $item $key $bag }
    return
  }
  if ($node -is [pscustomobject]) {
    foreach ($p in $node.PSObject.Properties) { Collect-Strings $p.Value $p.Name $bag }
  }
}

function Apply-Strings($node, [string]$key, $cache) {
  if ($null -eq $node) { return $null }
  if ($node -is [string]) {
    if ($skipKeys.ContainsKey($key) -or -not (Test-Translatable $node)) { return $node }
    if ($node -match '<[a-zA-Z]') {
      $parts = [regex]::Split($node, '(<[^>]+>)')
      $out = foreach ($part in $parts) {
        if ($part -and $part -notmatch '^<' -and (Test-Translatable $part) -and $cache.ContainsKey($part)) {
          $lead = if ($part -match '^\s+') { $Matches[0] } else { "" }
          $trail = if ($part -match '\s+$') { $Matches[0] } else { "" }
          $lead + ([string]$cache[$part]).Trim() + $trail
        }
        else { $part }
      }
      return ($out -join "")
    }
    if ($cache.ContainsKey($node)) { return $cache[$node] }
    return $node
  }
  if ($node -is [System.Array] -or ($node -is [System.Collections.IList] -and -not ($node -is [string]))) {
    $arr = @()
    foreach ($item in $node) { $arr += ,(Apply-Strings $item $key $cache) }
    return $arr
  }
  if ($node -is [pscustomobject]) {
    $copy = [ordered]@{}
    foreach ($p in $node.PSObject.Properties) {
      $copy[$p.Name] = Apply-Strings $p.Value $p.Name $cache
    }
    return [pscustomobject]$copy
  }
  return $node
}

function Write-Locale($code, $obj) {
  $json = $obj | ConvertTo-Json -Depth 40
  $js = "window.FED_LOCALES = window.FED_LOCALES || {};`nwindow.FED_LOCALES[`"$code`"] = $json;`n"
  $path = Join-Path $localeDir ($code + ".js")
  [IO.File]::WriteAllText($path, $js, (New-Object System.Text.UTF8Encoding $false))
  Write-Output ("locale " + $code + " " + (Get-Item $path).Length)
}

$en = Merge-Extra (Read-Json (Join-Path $srcDir "en.json")) (Read-Json (Join-Path $srcDir "extra-en.json"))
$zh = Merge-Extra (Read-Json (Join-Path $srcDir "zh.json")) (Read-Json (Join-Path $srcDir "extra-zh.json"))
Write-Locale "en" $en
Write-Locale "zh" $zh

$only = $args[0]
try {
foreach ($target in $targets) {
  if ($only -and $target.code -ne $only) { continue }
  $source = if ($target.from -eq "zh") { $zh } else { $en }
  $bag = New-Object System.Collections.Generic.List[string]
  Collect-Strings $source "" $bag
  $cache = Get-Cache $target.code
  $script:cacheCode = $target.code
  Write-Output ("translating " + $target.code + " strings=" + (($bag | Select-Object -Unique).Count) + " cached=" + $cache.Count)
  Translate-Texts -texts $bag.ToArray() -sl $target.sl -tl $target.tl -cache $cache
  Save-Cache $target.code $cache
  $translated = Apply-Strings $source "" $cache
  Write-Locale $target.code $translated
}
Write-Output "done"
Write-Status "done"
} catch {
  Write-Status ("ERROR " + $_.Exception.Message)
  throw
}
