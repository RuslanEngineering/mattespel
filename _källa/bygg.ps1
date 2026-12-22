# Bygger alla spel i Pluggspel (matte, svenska, engelska, geografi) från mallarna och innehållsfilerna.
# Kör:  powershell -ExecutionPolicy Bypass -File _källa\bygg.ps1   (från mappen Matte)
$ErrorActionPreference = "Stop"
$src  = $PSScriptRoot
$root = Split-Path $src -Parent
$enc  = New-Object System.Text.UTF8Encoding $false
$all  = [IO.File]::ReadAllText((Join-Path $src "arskurser.json"), $enc) | ConvertFrom-Json

function Esc($s) { [Net.WebUtility]::HtmlEncode([string]$s) }
function Href($g) { [uri]::EscapeDataString($g.mapp) + "/" + $g.fil }
function Color($g) { if ($g.FARG) { $g.FARG } else { $g.FARG2 } }
function JsStr($s) { '"' + ([string]$s).Replace('\', '\\').Replace('"', '\"') + '"' }
function Amne($g) { if ($g.amne) { [string]$g.amne } else { "ma" } }
function Prefix($g) { $a = Amne $g; if ($a -eq "ma") { "" } else { $a + "-" } }
function Sk($g) { $a = Amne $g; if ($a -eq "ma") { [string]$g.ak } else { $a + $g.ak } }
function SkJs($g) { $a = Amne $g; if ($a -eq "ma") { [string]$g.ak } else { '"' + $a + $g.ak + '"' } }
function InnehallFil($g) { Join-Path $src ("innehall\" + (Prefix $g) + "ak" + $g.ak + ".js") }
function ReglerFil($g) { Join-Path $src ("innehall\regler-" + (Prefix $g) + "ak" + $g.ak + ".js") }

# Spel vars innehåll inte är skrivet än hoppas över (syns då inte i appen)
$cfg = @($all | Where-Object {
  $ok = (Test-Path (InnehallFil $_)) -and (Test-Path (ReglerFil $_))
  if (-not $ok) { Write-Warning ("Hoppar över " + (Amne $_) + " åk " + $_.ak + ": innehållsfil saknas") }
  $ok
})

# ---------- Gemensam modul med lista över alla spel ----------
$lista = ($cfg | ForEach-Object {
  # Max stjärnor = 3 per område (stormuppdraget räknas inte)
  $txt = [IO.File]::ReadAllText((InnehallFil $_), $enc)
  $max = 3 * ([regex]::Matches($txt, '\{\s*id\s*:\s*"').Count - [regex]::Matches($txt, 'storm\s*:\s*true').Count)
  "{ak:" + $_.ak + ",amne:" + (JsStr (Amne $_)) + ",sk:" + (SkJs $_) + ",spel:" + (JsStr $_.spel) + ",emoji:" + (JsStr $_.emoji) + ",href:" + (JsStr (Href $_)) + ",key:" + (JsStr $_.NYCKEL) + ",max:" + $max + "}"
}) -join ",`n  "
$gem = [IO.File]::ReadAllText((Join-Path $src "gemensam.js"), $enc).Replace("@@SPELLISTA@@", "[`n  " + $lista + "`n]")

foreach ($g in $cfg) {
  $t = [IO.File]::ReadAllText((Join-Path $src $g.mall), $enc)
  $content = [IO.File]::ReadAllText((InnehallFil $g), $enc)
  # Delad bas för ämnet (t.ex. kartor och flaggor för geografi) läggs före innehållet
  $bas = Join-Path $src ("innehall\bas-" + (Amne $g) + ".js")
  if (Test-Path $bas) { $content = [IO.File]::ReadAllText($bas, $enc) + "`n" + $content }
  $regler  = [IO.File]::ReadAllText((ReglerFil $g), $enc)
  $t = $t.Replace("/*@@GEMENSAM@@*/", $gem).Replace("/*@@INNEHALL@@*/", $content.TrimEnd() + "`n`n" + $regler).Replace("@@AK@@", [string]$g.ak)
  $t = $t.Replace("@@AMNE@@", (Amne $g)).Replace("@@SKJS@@", (SkJs $g))
  foreach ($p in $g.PSObject.Properties) {
    if ($p.Name -cmatch '^[A-Z0-9]+$') { $t = $t.Replace("@@" + $p.Name + "@@", [string]$p.Value) }
  }
  if ($t -match "@@[A-Z0-9]+@@") { throw ("Ersattes inte i " + (Amne $g) + " åk " + $g.ak + ": " + $Matches[0]) }
  $dir = Join-Path $root $g.mapp
  New-Item -ItemType Directory -Force $dir | Out-Null
  [IO.File]::WriteAllText((Join-Path $dir $g.fil), $t, $enc)
  Write-Output ((Amne $g) + " åk " + $g.ak + " -> " + $g.mapp + "\" + $g.fil)
}

# ---------- Startsida: en flik per ämne, kort per stadium ----------
$amnen = @(
  @{ id = "ma"; namn = "Matte" },
  @{ id = "sv"; namn = "Svenska" },
  @{ id = "en"; namn = "Engelska" },
  @{ id = "ge"; namn = "Geografi" }
)
$groups = @(
  @{ name = "Lågstadiet"; from = 1; to = 3 },
  @{ name = "Mellanstadiet"; from = 4; to = 6 },
  @{ name = "Högstadiet"; from = 7; to = 9 }
)
$html = ""
foreach ($a in $amnen) {
  $spel = @($cfg | Where-Object { (Amne $_) -eq $a.id })
  if (-not $spel.Count) { continue }
  $html += "  <div class=`"amne`" data-amne=`"" + $a.id + "`" role=`"tabpanel`" aria-label=`"" + $a.namn + "`">`n"
  foreach ($s in $groups) {
    $inG = @($spel | Where-Object { $_.ak -ge $s.from -and $_.ak -le $s.to })
    if (-not $inG.Count) { continue }
    $html += "  <section>`n    <h2>" + $s.name + "</h2>`n    <div class=`"cards`">`n"
    foreach ($g in $inG) {
      $html += "      <a class=`"card`" data-sk=`"" + (Sk $g) + "`" href=`"" + (Href $g) + "`"><span class=`"ak`" style=`"background:" + (Color $g) + "`">åk<b>" + $g.ak + "</b></span>" +
               "<span><span class=`"n`">" + (Esc $g.spel) + "</span><span class=`"d`">" + (Esc $g.kort) + "</span><span class=`"prog`"></span></span><span class=`"e`">" + $g.emoji + "</span></a>`n"
    }
    $html += "    </div>`n  </section>`n"
  }
  $html += "  </div>`n"
}
$idx = [IO.File]::ReadAllText((Join-Path $src "mall-index.html"), $enc).Replace("@@KORT@@", $html.TrimEnd("`n")).Replace("/*@@GEMENSAM@@*/", $gem)
if ($idx -match "@@[A-Z0-9]+@@") { throw ("Ersattes inte i index: " + $Matches[0]) }
[IO.File]::WriteAllText((Join-Path $root "index.html"), $idx, $enc)
Write-Output "index.html"

# ---------- Offline-lista (ny version varje bygge) ----------
$files = ($cfg | ForEach-Object { '  "./' + (Href $_) + '",' }) -join "`n"
$sw = [IO.File]::ReadAllText((Join-Path $src "mall-sw.js"), $enc).Replace("@@FILER@@", $files.TrimEnd(",")).Replace("@@VERSION@@", (Get-Date -Format "yyyyMMdd-HHmm"))
[IO.File]::WriteAllText((Join-Path $root "sw.js"), $sw, $enc)
Write-Output ("sw.js (" + $cfg.Count + " spel)")
