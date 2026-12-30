$ErrorActionPreference = "Stop"
$root = Split-Path $PSScriptRoot -Parent
$src = Get-Content -Raw -Encoding UTF8 (Join-Path $root "data.js")

function Convert-JsLiteral([string]$js) {
  $sb = New-Object System.Text.StringBuilder
  $i = 0
  $n = $js.Length
  while ($i -lt $n) {
    $ch = $js[$i]
    if ($ch -eq '`') {
      $i++
      $buf = New-Object System.Text.StringBuilder
      while ($i -lt $n -and $js[$i] -ne '`') {
        [void]$buf.Append($js[$i])
        $i++
      }
      if ($i -ge $n) { throw "Unclosed template literal" }
      $i++
      $text = $buf.ToString()
      $escaped = $text.Replace('\', '\\').Replace('"', '\"').Replace("`r", '\r').Replace("`n", '\n').Replace("`t", '\t')
      [void]$sb.Append('"')
      [void]$sb.Append($escaped)
      [void]$sb.Append('"')
      continue
    }
    if ($ch -eq '"') {
      [void]$sb.Append($ch)
      $i++
      while ($i -lt $n) {
        $c = $js[$i]
        [void]$sb.Append($c)
        if ($c -eq '\') {
          $i++
          if ($i -lt $n) { [void]$sb.Append($js[$i]) }
        } elseif ($c -eq '"') {
          $i++
          break
        }
        $i++
      }
      continue
    }
    [void]$sb.Append($ch)
    $i++
  }
  $out = $sb.ToString()
  $out = [regex]::Replace($out, '(?m)(^|[,{\[])\s*([A-Za-z_][A-Za-z0-9_]*)\s*:', '$1"$2":')
  $out = [regex]::Replace($out, ',\s*([}\]])', '$1')
  return $out
}

function Get-Block([string]$text, [string]$marker) {
  $start = $text.IndexOf($marker)
  if ($start -lt 0) { throw "Missing $marker" }
  $brace = $text.IndexOf('{', $start)
  $depth = 0
  $inStr = $false
  $inTpl = $false
  $esc = $false
  for ($i = $brace; $i -lt $text.Length; $i++) {
    $c = $text[$i]
    if ($inTpl) {
      if ($c -eq '`') { $inTpl = $false }
      continue
    }
    if ($inStr) {
      if ($esc) { $esc = $false; continue }
      if ($c -eq '\') { $esc = $true; continue }
      if ($c -eq '"') { $inStr = $false }
      continue
    }
    if ($c -eq '`') { $inTpl = $true; continue }
    if ($c -eq '"') { $inStr = $true; continue }
    if ($c -eq '{') { $depth++ }
    elseif ($c -eq '}') {
      $depth--
      if ($depth -eq 0) { return $text.Substring($brace, $i - $brace + 1) }
    }
  }
  throw "Unclosed block for $marker"
}

$outDir = Join-Path $root "scripts\source"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

foreach ($lang in @("zh", "en")) {
  $block = Get-Block $src ("  " + $lang + ":")
  $json = Convert-JsLiteral $block
  $obj = $json | ConvertFrom-Json
  $path = Join-Path $outDir ($lang + ".json")
  ($obj | ConvertTo-Json -Depth 30) | Set-Content -Encoding UTF8 $path
  Write-Output ("Wrote " + $path + " keys=" + @($obj.PSObject.Properties).Count)
}
