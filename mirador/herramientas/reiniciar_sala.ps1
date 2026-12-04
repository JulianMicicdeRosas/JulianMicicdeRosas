# Mirador - cerrar todo, chequear, abrir todo y chequear de nuevo.
# Lo llama el boton del escritorio ("Mirador - Reiniciar y chequear.bat").
#
#   -Apps Mirador,OBS,Resolume   que programas cierra y abre (por defecto los tres)
#   -SoloChequear                no cierra ni abre nada: solo revisa como esta todo
#   -SinPrueba                   no proyecta el patron de prueba (para no interrumpir lo que haya en las paredes)
#   -SinPausa                    no espera una tecla al final
#
# Cadena: Mirador (Chrome, ventana SALIDA) -> OBS (escena Mirador, filtro Spout "Mirador")
#         -> Resolume (composicion "Mirador sala", clip Spout "Mirador") -> splitter -> proyectores
param([string[]]$Apps = @('Mirador', 'OBS', 'Resolume'), [switch]$SoloChequear, [switch]$SinPrueba, [switch]$SinPausa)
$ErrorActionPreference = 'Continue'
# con "powershell -File ... -Apps Mirador,OBS" la lista llega como un solo texto "Mirador,OBS": se separa aca
$Apps = @($Apps | ForEach-Object { $_ -split ',' } | ForEach-Object { $_.Trim() } | Where-Object { $_ })
$Raiz = Split-Path -Parent $PSScriptRoot
$Puerto = 8766; $Cdp = 9222
$ObsExe = 'C:\Program Files\obs-studio\bin\64bit\obs64.exe'
$ArenaExe = 'C:\Program Files\Resolume Arena 6\Arena.exe'
$Comp = Join-Path ([Environment]::GetFolderPath('MyDocuments')) 'Resolume Arena 6\Compositions\Mirador sala.avc'
$ObsEscenas = Join-Path $env:APPDATA 'obs-studio\basic\scenes\Mirador.json'
$LogDir = Join-Path $Raiz 'logs'; New-Item -ItemType Directory -Force $LogDir | Out-Null
$Log = Join-Path $LogDir ('reinicio-' + (Get-Date -Format 'yyyyMMdd-HHmmss') + '.txt')
$script:Fallas = @(); $script:Avisos = @()

function Linea($estado, $texto) {
  $color = @{ 'OK' = 'Green'; 'FALLA' = 'Red'; 'AVISO' = 'Yellow'; '...' = 'Gray' }[$estado]
  Write-Host ('  [{0,-5}] ' -f $estado) -ForegroundColor $color -NoNewline; Write-Host $texto
  Add-Content -Path $Log -Value ('[{0}] [{1}] {2}' -f (Get-Date -Format 'HH:mm:ss'), $estado, $texto) -Encoding UTF8
  if ($estado -eq 'FALLA') { $script:Fallas += $texto } elseif ($estado -eq 'AVISO') { $script:Avisos += $texto }
}
function Titulo($t) { Write-Host ''; Write-Host $t -ForegroundColor Cyan; Add-Content -Path $Log -Value ('', ('== ' + $t)) -Encoding UTF8 }
function Quiere($app) { return $Apps -contains $app }

function ProcesosMirador { Get-CimInstance Win32_Process -Filter "Name='chrome.exe'" | Where-Object { $_.CommandLine -like ('*' + $Raiz + '\.chrome-mirador*') } }
function PidPuerto($p) { $c = Get-NetTCPConnection -State Listen -LocalPort $p -ErrorAction SilentlyContinue | Select-Object -First 1; if ($c) { return $c.OwningProcess } return $null }
function VentanasDe($procId) {
  if (-not ('MirWin' -as [type])) { Add-Type @'
using System; using System.Text; using System.Collections.Generic; using System.Runtime.InteropServices;
public class MirWin { public delegate bool EP(IntPtr h, IntPtr l);
 [DllImport("user32.dll")] public static extern bool EnumWindows(EP e, IntPtr l);
 [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr h, out uint p);
 [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr h);
 [DllImport("user32.dll")] public static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
 public static List<string> Titulos(uint pid){ var o=new List<string>(); EnumWindows((h,l)=>{ if(!IsWindowVisible(h)) return true; uint p; GetWindowThreadProcessId(h,out p); if(p!=pid) return true; var t=new StringBuilder(300); GetWindowText(h,t,300); if(t.Length>0) o.Add(t.ToString()); return true; }, IntPtr.Zero); return o; } }
'@ }
  return [MirWin]::Titulos([uint32]$procId)
}
function CerrarProceso($nombre, $etiqueta, $espera = 15) {
  $ps = @(Get-Process $nombre -ErrorAction SilentlyContinue); if (-not $ps.Count) { Linea 'OK' "$etiqueta ya estaba cerrado"; return }
  foreach ($p in $ps) { try { $null = $p.CloseMainWindow() } catch {} }
  $fin = (Get-Date).AddSeconds($espera); while ((Get-Date) -lt $fin -and (Get-Process $nombre -ErrorAction SilentlyContinue)) { Start-Sleep -Milliseconds 500 }
  $queda = @(Get-Process $nombre -ErrorAction SilentlyContinue)
  if ($queda.Count) { foreach ($p in $queda) { try { Stop-Process -Id $p.Id -Force -ErrorAction Stop } catch {} }; Start-Sleep 2
    if (Get-Process $nombre -ErrorAction SilentlyContinue) { Linea 'FALLA' "$etiqueta no se pudo cerrar (¿abierto como administrador?). Cerralo a mano." } else { Linea 'AVISO' "$etiqueta no cerro solo (pedia confirmacion): lo cerre a la fuerza" } }
  else { Linea 'OK' "$etiqueta cerrado" }
}
function EnviarOsc($direccion, [int]$valor) {
  $pad = { param($b) $n = 4 - ($b.Length % 4); return $b + (New-Object byte[] $n) }
  $a = & $pad ([Text.Encoding]::ASCII.GetBytes($direccion)); $t = & $pad ([Text.Encoding]::ASCII.GetBytes(',i'))
  $v = [BitConverter]::GetBytes([int32]$valor); [Array]::Reverse($v)
  $u = New-Object Net.Sockets.UdpClient; try { $pk = [byte[]]($a + $t + $v); $null = $u.Send($pk, $pk.Length, '127.0.0.1', 7000) } finally { $u.Close() }
}
function Chequeo($modo) {
  $env:MIRADOR_CDP = "$Cdp"; $o = & node (Join-Path $PSScriptRoot 'chequeo.mjs') $modo 2>$null | Select-Object -Last 1
  try { return ($o | ConvertFrom-Json) } catch { return [pscustomobject]@{ error = 'el chequeo no devolvio datos' } }
}

Write-Host ''; Write-Host '  MIRADOR - reiniciar y chequear la sala' -ForegroundColor White
Write-Host ("  " + (Get-Date -Format 'dd/MM/yyyy HH:mm') + "   programas: " + ($Apps -join ', ') + $(if ($SoloChequear) { '   (solo chequear)' } else { '' })) -ForegroundColor DarkGray

# ---------------------------------------------------------------- 1. CERRAR
if (-not $SoloChequear) {
  Titulo '1. Cerrar'
  if (Quiere 'Mirador') {
    $cm = @(ProcesosMirador); foreach ($p in $cm) { try { Stop-Process -Id $p.ProcessId -Force -ErrorAction Stop } catch {} }
    Start-Sleep 1
    if (@(ProcesosMirador).Count) { Linea 'FALLA' 'Chrome de Mirador no se pudo cerrar' } elseif ($cm.Count) { Linea 'OK' 'Chrome de Mirador cerrado' } else { Linea 'OK' 'Chrome de Mirador ya estaba cerrado' }
    $sv = PidPuerto $Puerto
    if ($sv) { try { Stop-Process -Id $sv -Force -ErrorAction Stop } catch {}; Start-Sleep 1
      if (PidPuerto $Puerto) { Linea 'FALLA' "el servidor local (puerto $Puerto) no se pudo cerrar: lo abrio otra copia como administrador. Cerra esa ventana negra a mano." } else { Linea 'OK' 'servidor local cerrado' } }
    else { Linea 'OK' 'servidor local ya estaba cerrado' }
    # consolas del lanzador que quedan esperando una tecla
    Get-CimInstance Win32_Process -Filter "Name='cmd.exe'" | Where-Object { $_.CommandLine -match 'start_sala\.bat|start_windows\.bat' } | ForEach-Object { try { Stop-Process -Id $_.ProcessId -Force -ErrorAction Stop } catch {} }
  }
  if (Quiere 'OBS') { CerrarProceso 'obs64' 'OBS' }
  if (Quiere 'Resolume') { CerrarProceso 'Arena' 'Resolume' }
  Start-Sleep 2
}

# ---------------------------------------------------------------- 2. CHEQUEAR LA PC
Titulo $(if ($SoloChequear) { '1. La PC' } else { '2. La PC, antes de abrir' })
$cam = @(Get-PnpDevice -Class Camera, Image -PresentOnly -ErrorAction SilentlyContinue | Where-Object { $_.Status -eq 'OK' })
if ($cam.Count) { Linea 'OK' ('camara conectada: ' + (($cam | ForEach-Object FriendlyName) -join ', ')) } else { Linea 'FALLA' 'no hay ninguna camara conectada' }
$mon = @(Get-CimInstance -Namespace root\wmi WmiMonitorID -ErrorAction SilentlyContinue)
if ($mon | Where-Object { $_.InstanceName -match 'HJW1836' }) { Linea 'OK' 'splitter de los proyectores conectado' } else { Linea 'FALLA' 'no veo el splitter de los proyectores (¿apagado o desenchufado?)' }
if ($mon.Count -ge 2) { Linea 'OK' "pantallas: $($mon.Count)" } else { Linea 'AVISO' "hay $($mon.Count) pantalla(s): deberian ser 2 (monitor y splitter)" }
if (Get-CimInstance Win32_VideoController | Where-Object { $_.Name -match 'NVIDIA' }) { Linea 'OK' 'placa NVIDIA presente' } else { Linea 'FALLA' 'no aparece la placa NVIDIA' }
foreach ($x in @(@('Python', 'python'), @('Node', 'node'))) { if (Get-Command $x[1] -ErrorAction SilentlyContinue) { Linea 'OK' ($x[0] + ' instalado') } else { Linea 'FALLA' ($x[0] + ' no esta instalado') } }
foreach ($x in @(@('lanzador start_sala.bat', (Join-Path $Raiz 'start_sala.bat')), @('OBS', $ObsExe), @('Resolume', $ArenaExe), @('composicion "Mirador sala"', $Comp), @('escenas de OBS', $ObsEscenas))) {
  if (Test-Path -LiteralPath $x[1]) { Linea 'OK' ($x[0] + ' en su lugar') } else { Linea 'FALLA' ($x[0] + ' no esta: ' + $x[1]) } }
if (Test-Path -LiteralPath $ObsEscenas) { $js = Get-Content -LiteralPath $ObsEscenas -Raw -Encoding UTF8
  if ($js -match 'Mirador SALIDA') { Linea 'OK' 'OBS: la escena Mirador tiene la fuente "Mirador SALIDA"' } else { Linea 'FALLA' 'OBS: falta la fuente "Mirador SALIDA" en la escena Mirador' }
  $filtro = $false; try { $oj = $js | ConvertFrom-Json; $em = $oj.sources | Where-Object { $_.id -eq 'scene' -and $_.name -eq 'Mirador' } | Select-Object -First 1; if ($em -and ($em.filters | Where-Object { $_.id -eq 'win_spout_filter' })) { $filtro = $true } } catch {}
  if ($filtro) { Linea 'OK' 'OBS: la escena Mirador tiene el filtro Spout' } else { Linea 'FALLA' 'OBS: falta el filtro Spout en la escena Mirador (clic derecho en la escena -> Filtros -> + -> Filtro Spout, nombre del emisor: Mirador)' } }
$otras = @(Get-CimInstance Win32_Process -Filter "Name='chrome.exe'" | Where-Object { $_.CommandLine -match 'chrome-mirador' -and $_.CommandLine -notlike ('*' + $Raiz + '\.chrome-mirador*') -and $_.CommandLine -notmatch '--type=' })
if ($otras.Count) { Linea 'AVISO' 'hay OTRA copia de Mirador abierta (no la de C:\Mirador). Cerrala: puede tapar a esta o confundir a OBS.' }
if (-not $SoloChequear -and (Quiere 'Mirador')) { if (PidPuerto $Puerto) { Linea 'FALLA' "el puerto $Puerto sigue ocupado" } else { Linea 'OK' "puerto $Puerto libre" } }

# ---------------------------------------------------------------- 3. ABRIR
if (-not $SoloChequear) {
  Titulo '3. Abrir'
  if (Quiere 'Mirador') {
    $r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{ CommandLine = ('cmd.exe /c set "MIRADOR_CDP=' + $Cdp + '" && call "' + (Join-Path $Raiz 'start_sala.bat') + '"'); CurrentDirectory = $Raiz }
    if ($r.ReturnValue -eq 0) { Linea '...' 'Mirador abriendo' } else { Linea 'FALLA' "no pude lanzar Mirador (codigo $($r.ReturnValue))" }
    $fin = (Get-Date).AddSeconds(40); while ((Get-Date) -lt $fin -and -not (PidPuerto $Cdp)) { Start-Sleep 1 }
  }
  if (Quiere 'OBS') {
    $r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{ CommandLine = ('"' + $ObsExe + '" --profile "Mirador" --collection "Mirador" --scene "Mirador" --disable-shutdown-check'); CurrentDirectory = (Split-Path $ObsExe) }
    if ($r.ReturnValue -eq 0) { Linea '...' 'OBS abriendo en la escena Mirador' } else { Linea 'FALLA' "no pude lanzar OBS (codigo $($r.ReturnValue))" }
    Start-Sleep 8
  }
  if (Quiere 'Resolume') {
    $r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{ CommandLine = ('"' + $ArenaExe + '" "' + $Comp + '"'); CurrentDirectory = (Split-Path $ArenaExe) }
    if ($r.ReturnValue -eq 0) { Linea '...' 'Resolume abriendo con "Mirador sala"' } else { Linea 'FALLA' "no pude lanzar Resolume (codigo $($r.ReturnValue))" }
    $fin = (Get-Date).AddSeconds(60); $lista = $false
    while ((Get-Date) -lt $fin -and -not $lista) { Start-Sleep 2; $a = Get-Process Arena -ErrorAction SilentlyContinue | Select-Object -First 1
      if ($a -and (Get-NetUDPEndpoint -LocalPort 7000 -ErrorAction SilentlyContinue | Where-Object OwningProcess -eq $a.Id)) { $lista = $true } }
    Start-Sleep 6
  }
}

# ---------------------------------------------------------------- 4. CHEQUEAR QUE FUNCIONE
Titulo $(if ($SoloChequear) { '2. Los programas' } else { '4. Que todo funcione' })
# --- Resolume: composicion correcta y clip de Mirador disparado
$arena = Get-Process Arena -ErrorAction SilentlyContinue | Select-Object -First 1
if ($arena) {
  $tit = @(VentanasDe $arena.Id)
  if ($tit | Where-Object { $_ -match 'Mirador sala' }) { Linea 'OK' 'Resolume abierto con la composicion "Mirador sala"' }
  else { Linea 'FALLA' ('Resolume esta con otra composicion: ' + (($tit | Where-Object { $_ -match 'Resolume Arena' }) -join ' ') + '. Abri "Mirador sala" desde la pestaña Compositions.') }
  if ($tit | Where-Object { $_ -eq 'Display' }) { Linea 'OK' 'Resolume: salida a los proyectores activa' } else { Linea 'FALLA' 'Resolume no tiene la ventana de salida ("Display"): Output -> Advanced..., y cerrar' }
  # clip Spout "Mirador": se busca en la composicion y se dispara por OSC (entrada OSC de Resolume, puerto 7000)
  $capa = 0; $col = 0
  try { [xml]$x = Get-Content -LiteralPath $Comp -Encoding UTF8
    foreach ($c in $x.SelectNodes('//Clip')) { $vs = $c.SelectSingleNode('.//VideoSource'); $nm = $c.SelectSingleNode('Params/Param[@name="Name"]')
      if ($vs -and $vs.type -match 'Spout' -and $nm -and $nm.value -eq 'Mirador') { $capa = [int]$c.layerIndex + 1; $col = [int]$c.columnIndex + 1 } } } catch {}
  if ($capa) {
    # solo se dispara si este script abrio Resolume: si ya estaba abierto puede tener otra obra corriendo en esa capa
    if (-not $SoloChequear -and (Quiere 'Resolume')) { EnviarOsc "/composition/layers/$capa/clips/$col/connect" 1; Start-Sleep -Milliseconds 300; EnviarOsc "/composition/layers/$capa/clips/$col/connect" 1
      Linea 'OK' "Resolume: disparado el clip Spout `"Mirador`" (capa $capa, columna $col)" }
    else { Linea 'OK' "Resolume: el clip Spout `"Mirador`" esta en la capa $capa, columna $col" } }
  else { Linea 'FALLA' 'la composicion "Mirador sala" no tiene el clip Spout "Mirador" (Sources -> Spout -> Mirador, arrastrarlo a una casilla)' }
} else { Linea 'FALLA' 'Resolume no esta abierto' }
# --- OBS
$obs = Get-Process obs64 -ErrorAction SilentlyContinue | Select-Object -First 1
if ($obs) {
  $ot = @(VentanasDe $obs.Id) | Where-Object { $_ -match 'OBS Studio' } | Select-Object -First 1
  if ($ot -match 'Perfil: Mirador' -and $ot -match 'Escenas: Mirador') { Linea 'OK' 'OBS abierto con el perfil y las escenas de Mirador' } else { Linea 'AVISO' "OBS abierto, pero revisar perfil y coleccion: $ot" }
  $ol = Get-ChildItem (Join-Path $env:APPDATA 'obs-studio\logs') -ErrorAction SilentlyContinue | Sort-Object LastWriteTime -Descending | Select-Object -First 1
  if ($ol) { $esc = Select-String -LiteralPath $ol.FullName -Pattern "Switched to scene '([^']+)'|switched Program to scene '([^']+)'" | Select-Object -Last 1
    if ($esc -and $esc.Line -match "scene 'Mirador'") { Linea 'OK' 'OBS: escena Mirador elegida' } elseif ($esc) { Linea 'AVISO' ('OBS: la ultima escena elegida no es Mirador (' + ($esc.Line -replace '^.*scene ', '') + '). Elegila y apreta Transicion.') } }
} else { Linea 'FALLA' 'OBS no esta abierto' }
# --- Mirador por dentro
if (@(ProcesosMirador).Count -and (PidPuerto $Puerto)) { Linea 'OK' 'Mirador abierto (Chrome y servidor local)' } else { Linea 'FALLA' 'Mirador no esta abierto (Chrome o el servidor local)' }
$e = Chequeo 'estado'; $intentos = 0
while (($e.error -or -not $e.arrancado) -and $intentos -lt 6 -and -not $SoloChequear) { Start-Sleep 5; $e = Chequeo 'estado'; $intentos++ }
$mirOk = $false
if ($e.error) { Linea 'FALLA' ('Mirador: ' + $e.error) }
elseif (-not $e.arrancado) { Linea 'FALLA' ('Mirador no termino de encender: ' + $e.error) }
else {
  $mirOk = $true
  if ($e.simulacion) { Linea 'FALLA' 'Mirador arranco en simulacion: no pudo abrir la camara o el modelo' } else { Linea 'OK' ('Mirador encendido con la camara ' + $e.camara) }
  if ($e.placa -match 'NVIDIA') { Linea 'OK' 'Mirador usa la placa NVIDIA' } else { Linea 'FALLA' ('Mirador NO usa la NVIDIA: ' + $e.placa) }
  if ($e.fps -ge 24) { Linea 'OK' "imagen a $($e.fps) cuadros por segundo (perfil $($e.perfil))" } elseif ($e.fps -ge 12) { Linea 'AVISO' "imagen lenta: $($e.fps) cuadros por segundo" } else { Linea 'FALLA' "Mirador casi no dibuja: $($e.fps) cuadros por segundo" }
  if ($e.errores -gt 0) { Linea 'FALLA' "Mirador tiene errores al dibujar ($($e.errores))" }
  if ($e.videoListo) { if ($e.deteccionMs -ne $null -and $e.deteccionMs -lt 150) { Linea 'OK' "deteccion de cuerpos en $($e.deteccionMs) ms" } else { Linea 'AVISO' "deteccion de cuerpos lenta: $($e.deteccionMs) ms" } } else { Linea 'FALLA' 'la camara no da imagen dentro de Mirador' }
  if ($e.errorDeteccion) { Linea 'AVISO' ('detector: ' + $e.errorDeteccion) }
  if ($e.sesion -eq 'Sala') { Linea 'OK' 'sesion "Sala" cargada' } else { Linea 'AVISO' ('la sesion cargada no es "Sala": ' + $e.sesion) }
  if ($e.sincronizado) { Linea 'OK' ('sincronizacion con la camara del ' + ([datetime]$e.sincronizado).ToLocalTime().ToString('dd/MM HH:mm')) } else { Linea 'AVISO' 'la sesion no tiene sincronizacion con la camara' }
  if ($e.salidaAbierta) { Linea 'OK' 'ventana SALIDA abierta' } else { Linea 'FALLA' 'la ventana SALIDA no esta abierta (tecla O en Mirador)' }
  if ($e.color -ne 'libre') { Linea 'AVISO' ('hay un color de toda la proyeccion puesto: ' + $e.color) }
}
# --- prueba de punta a punta con la camara
if ($mirOk -and -not $SinPrueba) {
  Titulo $(if ($SoloChequear) { '3. Prueba con la camara (patron unos segundos en las paredes)' } else { '5. Prueba con la camara (patron unos segundos en las paredes)' })
  $c = Chequeo 'cadena'
  if ($c.error) { Linea 'FALLA' ('prueba con la camara: ' + $c.error) }
  elseif ($c.diferencia -lt 10) { Linea 'FALLA' "la imagen de Mirador NO llega a las paredes (la camara no ve cambio: $($c.negro) -> $($c.patron)). Revisar: escena Mirador en OBS, clip `"Mirador`" en Resolume, que no haya otra capa encima, proyectores prendidos." }
  else {
    Linea 'OK' "la imagen de Mirador llega a las paredes (brillo $($c.negro) -> $($c.patron))"
    if ($c.demoraMs -ne $null) { if ($c.demoraMs -lt 1500) { Linea 'OK' "demora de la cadena: $([math]::Round($c.demoraMs / 1000, 1)) s" } else { Linea 'AVISO' "la cadena demora $([math]::Round($c.demoraMs / 1000, 1)) s (deberia ser menos de 1 s)" } }
    foreach ($z in $c.zonas) {
      if (-not $z.visible) { Linea '...' "proyector $($z.nombre): fuera del cuadro de la camara, no se puede comprobar" }
      elseif (($z.patron - $z.negro) -ge 12) { Linea 'OK' "proyector $($z.nombre): ilumina" }
      else { Linea 'FALLA' "proyector $($z.nombre): NO ilumina (revisar que este prendido, su cable y su salida del splitter)" } }
  }
}

# ---------------------------------------------------------------- RESUMEN
Write-Host ''
if ($script:Fallas.Count -eq 0 -and $script:Avisos.Count -eq 0) { Write-Host '  TODO BIEN. La sala esta lista.' -ForegroundColor Green }
elseif ($script:Fallas.Count -eq 0) { Write-Host "  FUNCIONA, con $($script:Avisos.Count) aviso(s) para revisar:" -ForegroundColor Yellow; $script:Avisos | ForEach-Object { Write-Host "   - $_" -ForegroundColor Yellow } }
else { Write-Host "  HAY $($script:Fallas.Count) PROBLEMA(S):" -ForegroundColor Red; $script:Fallas | ForEach-Object { Write-Host "   - $_" -ForegroundColor Red }
  if ($script:Avisos.Count) { Write-Host "  y $($script:Avisos.Count) aviso(s):" -ForegroundColor Yellow; $script:Avisos | ForEach-Object { Write-Host "   - $_" -ForegroundColor Yellow } } }
Write-Host ''; Write-Host "  (informe guardado en $Log)" -ForegroundColor DarkGray
Add-Content -Path $Log -Value ('', ("RESUMEN: {0} problema(s), {1} aviso(s)" -f $script:Fallas.Count, $script:Avisos.Count)) -Encoding UTF8
if (-not $SinPausa) { Write-Host ''; Read-Host '  Enter para cerrar esta ventana' | Out-Null }
exit $(if ($script:Fallas.Count) { 1 } else { 0 })
