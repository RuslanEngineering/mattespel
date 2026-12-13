# Bygger alla mattespel fran mallarna och innehallsfilerna.
# Kor:  powershell -ExecutionPolicy Bypass -File _kalla\bygg.ps1   (fran mappen Matte)
$ErrorActionPreference = "Stop"
$src  = $PSScriptRoot
$root = Split-Path $src -Parent
$enc  = New-Object System.Text.UTF8Encoding $false
$cfg  = [IO.File]::ReadAllText((Join-Path $src "arskurser.json"), $enc) | ConvertFrom-Json

foreach ($g in $cfg) {
  $t = [IO.File]::ReadAllText((Join-Path $src $g.mall), $enc)
  $content = [IO.File]::ReadAllText((Join-Path $src ("innehall\ak" + $g.ak + ".js")), $enc)
  $t = $t.Replace("/*@@INNEHALL@@*/", $content)
  foreach ($p in $g.PSObject.Properties) {
    if ($p.Name -cmatch '^[A-Z0-9]+$') { $t = $t.Replace("@@" + $p.Name + "@@", [string]$p.Value) }
  }
  if ($t -match "@@[A-Z0-9]+@@") { throw ("Ersattes inte i ak " + $g.ak + ": " + $Matches[0]) }
  $dir = Join-Path $root $g.mapp
  New-Item -ItemType Directory -Force $dir | Out-Null
  [IO.File]::WriteAllText((Join-Path $dir $g.fil), $t, $enc)
  Write-Output ("ak " + $g.ak + " -> " + $g.mapp + "\" + $g.fil)
}

# ---------- Startsida ----------
function Esc($s) { [Net.WebUtility]::HtmlEncode([string]$s) }
function Href($g) { [uri]::EscapeDataString($g.mapp) + "/" + $g.fil }
function Color($g) { if ($g.FARG) { $g.FARG } else { $g.FARG2 } }
$groups = @(
  @{ name = "Lågstadiet"; from = 1; to = 3 },
  @{ name = "Mellanstadiet"; from = 4; to = 6 },
  @{ name = "Högstadiet"; from = 7; to = 9 }
)
$html = ""
foreach ($s in $groups) {
  $html += "  <section>`n    <h2>" + $s.name + "</h2>`n    <div class=`"cards`">`n"
  foreach ($g in ($cfg | Where-Object { $_.ak -ge $s.from -and $_.ak -le $s.to })) {
    $html += "      <a class=`"card`" href=`"" + (Href $g) + "`"><span class=`"ak`" style=`"background:" + (Color $g) + "`">åk<b>" + $g.ak + "</b></span>" +
             "<span><span class=`"n`">" + (Esc $g.spel) + "</span><span class=`"d`">" + (Esc $g.kort) + "</span></span><span class=`"e`">" + $g.emoji + "</span></a>`n"
  }
  $html += "    </div>`n  </section>`n"
}
$idx = [IO.File]::ReadAllText((Join-Path $src "mall-index.html"), $enc).Replace("@@KORT@@", $html.TrimEnd("`n"))
[IO.File]::WriteAllText((Join-Path $root "index.html"), $idx, $enc)
Write-Output "index.html"

# ---------- Offline-lista (ny version varje bygge) ----------
$files = ($cfg | ForEach-Object { '  "./' + (Href $_) + '",' }) -join "`n"
$sw = [IO.File]::ReadAllText((Join-Path $src "mall-sw.js"), $enc).Replace("@@FILER@@", $files.TrimEnd(",")).Replace("@@VERSION@@", (Get-Date -Format "yyyyMMdd-HHmm"))
[IO.File]::WriteAllText((Join-Path $root "sw.js"), $sw, $enc)
Write-Output "sw.js"
