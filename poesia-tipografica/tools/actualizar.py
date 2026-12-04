"""
Actualiza el programa de la sala (o de una Mac) a la última versión publicada, sin perder nada de lo propio.

Lo abren actualizar_windows.bat / actualizar_mac.command (que bajan la versión nueva y la descomprimen). Hace:
  1. busca la carpeta del programa (poesia-tipografica, la que tiene server.py y .env);
  2. guarda una copia de cada archivo que va a reemplazar (respaldos/AAAA-MM-DD_HHMM/);
  3. copia la versión nueva encima (nunca toca .env, .venv, node_modules, grabaciones ni ajustes);
  4. si al .env le faltan DIFUSION_URL y DIFUSION_CLAVE (la web en vivo), las toma de charlas-sys-claves.txt
     (Descargas, Escritorio o Documentos) o las pide;
  5. suma los logos nuevos a Documentos/Ciclo FLAT/logos/<grupo> si esa carpeta ya tiene logos propios
     (ésos tienen prioridad sobre los del programa: si no, los nuevos no se verían).
  6. crea el ícono «Poesía Tipográfica (FLAT)» en el escritorio (abre el show con el arranque de siempre).

Uso:  python tools/actualizar.py --nueva <carpeta poesia-tipografica descomprimida> [--programa <carpeta actual>] [--si]
"""

from __future__ import annotations

import argparse
import filecmp
import os
import re
import shutil
import sys
import time

NO_TOCAR_DIRS = {".venv", "node_modules", "dist", "logs", "respaldos", "__pycache__", ".chrome-kiosk", ".chrome-ventana",
                 ".git", "grabaciones"}
NO_TOCAR_ARCH = {".env"}
NO_TOCAR_RUTAS = {os.path.join("web", "charlas-sys", "config.php"), os.path.join("web", "charlas-sys", "datos")}
LOGO_EXT = {".png", ".jpg", ".jpeg", ".svg", ".webp", ".gif"}
URL_SALA = "https://elzorroazul.studio/charlas-sys"


def home_dirs() -> list[str]:
    h = os.path.expanduser("~")
    out = []
    for d in ("Desktop", "Escritorio", "Documents", "Documentos", "Downloads", "Descargas", "OneDrive",
              os.path.join("OneDrive", "Desktop"), os.path.join("OneDrive", "Escritorio"),
              os.path.join("OneDrive", "Documents"), os.path.join("OneDrive", "Documentos"), ""):
        p = os.path.join(h, d)
        if os.path.isdir(p):
            out.append(p)
    if sys.platform == "win32":
        for letra in "CDE":
            if os.path.isdir(f"{letra}:\\"):
                out.append(f"{letra}:\\")
    return out


def es_programa(p: str) -> bool:
    return os.path.isfile(os.path.join(p, "server.py")) and os.path.isdir(os.path.join(p, "src"))


def buscar_programas(excluir: str) -> list[str]:
    """Carpetas del programa instaladas (con server.py), las que tienen .env primero."""
    vistos, encontrados = set(), []
    for base in home_dirs():
        for raiz, dirs, _ in os.walk(base):
            if raiz[len(base):].count(os.sep) >= 4:
                dirs[:] = []
                continue
            dirs[:] = [d for d in dirs if not d.startswith(".") and d not in NO_TOCAR_DIRS and d not in ("AppData", "Library", "Windows", "Program Files", "Program Files (x86)", "$Recycle.Bin")]
            real = os.path.realpath(raiz)
            if real in vistos or real.startswith(os.path.realpath(excluir)):
                continue
            vistos.add(real)
            if es_programa(raiz):
                encontrados.append(real)
                dirs[:] = []
    encontrados.sort(key=lambda p: (not os.path.isfile(os.path.join(p, ".env")), -os.path.getmtime(p)))
    return encontrados


def no_tocar(rel: str) -> bool:
    partes = rel.split(os.sep)
    if any(p in NO_TOCAR_DIRS for p in partes[:-1]) or partes[-1] in NO_TOCAR_ARCH:
        return True
    return any(rel == r or rel.startswith(r + os.sep) for r in NO_TOCAR_RUTAS) or partes[-1].startswith("settings.local.json")


def copiar_version(nueva: str, prog: str) -> tuple[int, int, str]:
    sello = time.strftime("%Y-%m-%d_%H%M")
    resp = os.path.join(prog, "respaldos", sello)
    nuevos = cambiados = 0
    for raiz, dirs, archivos in os.walk(nueva):
        rel_dir = os.path.relpath(raiz, nueva)
        dirs[:] = [d for d in dirs if not no_tocar(os.path.normpath(os.path.join(rel_dir, d, "x")))]
        for a in archivos:
            rel = os.path.normpath(os.path.join(rel_dir, a))
            if no_tocar(rel):
                continue
            src, dst = os.path.join(raiz, a), os.path.join(prog, rel)
            if os.path.exists(dst):
                if filecmp.cmp(src, dst, shallow=False):
                    continue
                os.makedirs(os.path.dirname(os.path.join(resp, rel)), exist_ok=True)
                shutil.copy2(dst, os.path.join(resp, rel))
                cambiados += 1
            else:
                nuevos += 1
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            shutil.copy2(src, dst)
    return nuevos, cambiados, resp


def leer_env(path: str) -> str:
    try:
        with open(path, encoding="utf-8-sig") as fh:
            return fh.read()
    except OSError:
        return ""


def valor(texto: str, nombre: str) -> str:
    m = re.search(rf"^\s*{nombre}\s*=\s*(.*?)\s*$", texto, re.M)
    return m.group(1).strip().strip('"').strip("'") if m else ""


def claves_de_archivo() -> tuple[str, str]:
    for base in home_dirs():
        for raiz, dirs, archivos in os.walk(base):
            if raiz[len(base):].count(os.sep) >= 2:
                dirs[:] = []
            dirs[:] = [d for d in dirs if not d.startswith(".") and d not in NO_TOCAR_DIRS and d != "AppData"]
            for a in archivos:
                if a.lower().startswith("charlas-sys-claves") and a.lower().endswith(".txt"):
                    t = leer_env(os.path.join(raiz, a))
                    if valor(t, "DIFUSION_CLAVE"):
                        return valor(t, "DIFUSION_URL") or URL_SALA, valor(t, "DIFUSION_CLAVE")
    return "", ""


def probar_clave(url: str, clave: str) -> tuple[bool, str]:
    """Le manda a la página un saludo vacío con la clave de la sala (lo mismo que hace el show): ¿la acepta?"""
    import json
    import ssl
    import urllib.error
    import urllib.request
    api = url if "?" in url else url.rstrip("/") + ("" if url.rstrip("/").endswith(".php") else "/api.php")
    api = re.sub(r"^http://", "https://", api) + ("&" if "?" in api else "?") + "a=pub"
    req = urllib.request.Request(api, data=json.dumps({"eventos": [], "ctl_n": -1, "ajustes_ctl_n": -1}).encode(),
                                 headers={"Content-Type": "application/json", "X-Clave-Emisor": clave,
                                          "User-Agent": "poesia-tipografica-sala/1"}, method="POST")
    try:
        import certifi  # el del programa (.venv); sin él, los certificados del sistema
        ctx = ssl.create_default_context(cafile=certifi.where())
    except Exception:  # noqa: BLE001
        ctx = ssl.create_default_context()
    try:
        with urllib.request.urlopen(req, timeout=15, context=ctx) as r:
            ok = bool(json.loads(r.read().decode("utf-8", "replace")).get("ok"))
            return ok, "la página la acepta" if ok else "respuesta rara de la página"
    except urllib.error.HTTPError as e:
        try:
            motivo = json.loads(e.read().decode("utf-8", "replace")).get("error") or f"HTTP {e.code}"
        except Exception:  # noqa: BLE001
            motivo = f"HTTP {e.code}"
        return False, motivo
    except Exception as e:  # noqa: BLE001
        motivo = f"{e.__class__.__name__}: {e}"
        if "CERTIFICATE" in motivo.upper():
            motivo += " (en la Mac: abrir «Install Certificates.command» en Aplicaciones → Python 3.x)"
        return False, motivo


def asegurar_difusion(prog: str, preguntar: bool) -> str:
    env = os.path.join(prog, ".env")
    if not os.path.exists(env) and os.path.exists(os.path.join(prog, ".env.example")):
        shutil.copyfile(os.path.join(prog, ".env.example"), env)
    t = leer_env(env)
    if valor(t, "DIFUSION_URL") and valor(t, "DIFUSION_CLAVE"):
        ok, motivo = probar_clave(valor(t, "DIFUSION_URL"), valor(t, "DIFUSION_CLAVE"))
        if ok:
            return "ya estaba configurada · probada: la página la acepta"
        if "clave" not in motivo:
            return f"configurada, pero la prueba falló: {motivo} — SIN CONEXIÓN con la página desde esta compu"
        print(f"\nLa clave de la sala del .env no sirve ({motivo}): la reemplazo.")
    url, clave = claves_de_archivo()
    origen = "charlas-sys-claves.txt"
    if not clave and preguntar:
        print("\nFalta la clave de la sala para la web en vivo (DIFUSION_CLAVE, está en charlas-sys-claves.txt).")
        clave = input("Pegala acá y Enter (o Enter solo para dejarlo para después): ").strip()
        url, origen = URL_SALA, "pegada a mano"
    if not clave:
        return "SIN CONFIGURAR (falta DIFUSION_CLAVE): la página va a decir «la sala no está transmitiendo»"
    lineas = [l for l in t.splitlines() if not re.match(r"\s*(DIFUSION_URL|DIFUSION_CLAVE)\s*=", l)]
    lineas += ["", "# web en vivo (elzorroazul.studio/charlas-sys): agregado por el actualizador",
               f"DIFUSION_URL={url or URL_SALA}", f"DIFUSION_CLAVE={clave}"]
    with open(env, "w", encoding="utf-8", newline="\n") as fh:
        fh.write("\n".join(lineas).strip("\n") + "\n")
    ok, motivo = probar_clave(url or URL_SALA, clave)
    return f"configurada ({origen}) · probada: {motivo}" + ("" if ok else " — SIN CONEXIÓN con la página")


def carpeta_usuario() -> str:
    if os.environ.get("FLAT_DIR"):
        return os.environ["FLAT_DIR"]
    docs = os.path.join(os.path.expanduser("~"), "Documents")
    if sys.platform == "win32":
        try:
            import ctypes
            from ctypes import wintypes

            class GUID(ctypes.Structure):
                _fields_ = [("a", wintypes.DWORD), ("b", wintypes.WORD), ("c", wintypes.WORD), ("d", ctypes.c_ubyte * 8)]

            fid = GUID(0xFDD39AD0, 0x238F, 0x46AF, (ctypes.c_ubyte * 8)(0xAD, 0xB4, 0x6C, 0x85, 0x48, 0x03, 0x69, 0xC7))
            out = ctypes.c_wchar_p()
            if ctypes.windll.shell32.SHGetKnownFolderPath(ctypes.byref(fid), 0, None, ctypes.byref(out)) == 0 and out.value:
                docs = out.value
        except Exception:  # noqa: BLE001
            pass
    return os.path.join(docs, "Ciclo FLAT")


def sumar_logos(prog: str) -> list[str]:
    """Los logos propios (Documentos/Ciclo FLAT/logos/<grupo>) ganan a los del programa: se suman los que faltan."""
    hechos = []
    origen, destino = os.path.join(prog, "logos"), os.path.join(carpeta_usuario(), "logos")
    if not os.path.isdir(origen) or not os.path.isdir(destino):
        return hechos
    def nombre(f: str) -> str:
        return re.sub(r"^\d+[a-z]?-", "", os.path.splitext(f.lower())[0])
    for grupo in sorted(os.listdir(origen)):
        g_src, g_dst = os.path.join(origen, grupo), os.path.join(destino, grupo)
        if not os.path.isdir(g_src) or not os.path.isdir(g_dst):
            continue
        propios = [f for f in os.listdir(g_dst) if os.path.splitext(f)[1].lower() in LOGO_EXT]
        if not propios:
            continue  # carpeta vacía: el programa usa los suyos
        tiene = {nombre(f) for f in propios}
        for f in sorted(os.listdir(g_src)):
            if os.path.splitext(f)[1].lower() in LOGO_EXT and nombre(f) not in tiene:
                shutil.copy2(os.path.join(g_src, f), os.path.join(g_dst, f))
                hechos.append(f"{grupo}/{f}")
    return hechos


NOMBRE_ICONO = "Poesía Tipográfica (FLAT)"

_PS_ICONO = r"""
$ErrorActionPreference = 'Stop'
$d = [Environment]::GetFolderPath('Desktop'); $s = New-Object -ComObject WScript.Shell; $p = $env:FLAT_PROG
$prev = Get-ChildItem -LiteralPath $d -Filter *.lnk -ErrorAction SilentlyContinue | ForEach-Object { $s.CreateShortcut($_.FullName).TargetPath } |
  Where-Object { $_ -like ($p + '\start_*.bat') } | Select-Object -First 1
$t = if ($prev) { $prev } else { Join-Path $p 'start_instalacion.bat' }
$l = $s.CreateShortcut((Join-Path $d ($env:FLAT_NOMBRE + '.lnk')))
$l.TargetPath = $t; $l.WorkingDirectory = $p; $l.IconLocation = (Join-Path $p 'icono\icono.ico') + ',0'
$l.Description = 'Abre el show de Poesía Tipográfica'; $l.Save()
Write-Output ((Join-Path $d ($env:FLAT_NOMBRE + '.lnk')) + ' -> ' + (Split-Path $t -Leaf))
"""

_JS_ICONO = """ObjC.import('AppKit');
function run(a){ var im = $.NSImage.alloc.initWithContentsOfFile(a[0]);
  return $.NSWorkspace.sharedWorkspace.setIconForFileOptions(im, a[1], 0) ? 'ok' : 'no'; }"""


def crear_icono(prog: str) -> str:
    """Ícono en el escritorio que abre el show (el mismo arranque de siempre, con el logo de FLAT)."""
    import subprocess
    if sys.platform == "win32":
        env = dict(os.environ, FLAT_PROG=prog, FLAT_NOMBRE=NOMBRE_ICONO)
        r = subprocess.run(["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", _PS_ICONO],
                           capture_output=True, text=True, env=env, timeout=60)
        if r.returncode != 0:
            raise RuntimeError((r.stderr or r.stdout).strip().splitlines()[-1] if (r.stderr or r.stdout).strip() else "PowerShell falló")
        return r.stdout.strip()
    escritorio = os.path.join(os.path.expanduser("~"), "Desktop")
    if not os.path.isdir(escritorio):
        raise RuntimeError("no encontré el Escritorio")
    dst = os.path.join(escritorio, NOMBRE_ICONO + ".command")
    arranque = "start_mac.command"
    if os.path.exists(dst):  # si ya apuntaba a otra variante (p. ej. 1920x690), se respeta
        m = re.search(r'/(start_mac[^"/]*\.command)"', leer_env(dst))
        if m and os.path.exists(os.path.join(prog, m.group(1))):
            arranque = m.group(1)
    with open(dst, "w", encoding="utf-8") as fh:
        fh.write(f'#!/bin/bash\n# ícono del escritorio (lo crea el actualizador): abre el show\nexec "{os.path.join(prog, arranque)}"\n')
    os.chmod(dst, 0o755)
    hechos = [dst]
    if os.path.exists(os.path.join(prog, "probar_mac.command")):  # en la Mac, además: probar todo (show + web + control)
        dst2 = os.path.join(escritorio, NOMBRE_ICONO + " · probar todo.command")
        with open(dst2, "w", encoding="utf-8") as fh:
            fh.write(f'#!/bin/bash\n# ícono del escritorio (lo crea el actualizador): show en ventana + página del público + control\n'
                     f'exec "{os.path.join(prog, "probar_mac.command")}"\n')
        os.chmod(dst2, 0o755)
        hechos.append(dst2)
    if sys.platform == "darwin":
        png = os.path.join(prog, "icono", "icono.png")
        if os.path.exists(png):
            for d in hechos:
                subprocess.run(["osascript", "-l", "JavaScript", "-e", _JS_ICONO, png, d], capture_output=True, timeout=30)
    return " · ".join(os.path.basename(d) for d in hechos) + f" (show: {arranque})"


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--nueva", required=True, help="carpeta poesia-tipografica de la versión nueva (descomprimida)")
    ap.add_argument("--programa", default="", help="carpeta del programa a actualizar (si no, se busca)")
    ap.add_argument("--si", action="store_true", help="no preguntar nada")
    a = ap.parse_args()
    nueva = os.path.realpath(a.nueva)
    if not es_programa(nueva):
        print(f"✗ {nueva} no parece la versión nueva del programa")
        return 1
    if a.programa:
        prog = os.path.realpath(a.programa)
        if not es_programa(prog):
            print(f"✗ {prog} no es la carpeta del programa (no tiene server.py)")
            return 1
    else:
        print("Buscando el programa en esta compu…")
        cands = buscar_programas(excluir=os.path.dirname(nueva))
        if not cands:
            print("✗ No encontré la carpeta del programa (poesia-tipografica, con server.py).")
            print("  Copiá actualizar_windows.bat / actualizar_mac.command DENTRO de esa carpeta y abrilo desde ahí.")
            return 1
        prog = cands[0]
        if len(cands) > 1:
            print("  Hay varias copias; actualizo la que tiene .env y se usó último:")
            for c in cands:
                print(("   → " if c == prog else "     ") + c)
    print(f"\nPrograma: {prog}")
    nuevos, cambiados, resp = copiar_version(nueva, prog)
    print(f"✓ Versión nueva copiada: {cambiados} archivo(s) actualizados, {nuevos} nuevos"
          + (f" (los anteriores quedaron en {resp})" if cambiados else ""))
    print(f"✓ .env, ajustes, grabaciones y dependencias: sin tocar")
    print(f"{'✓' if 'SIN' not in (d := asegurar_difusion(prog, not a.si)) else '✗'} Web en vivo: {d}")
    if "SIN" in d:
        print("  → Mandale esta línea a Claude: dice por qué la página no recibe.")
    logos = sumar_logos(prog)
    if logos:
        print(f"✓ Logos nuevos sumados a {os.path.join(carpeta_usuario(), 'logos')}: " + ", ".join(logos))
    try:
        print(f"✓ Ícono en el escritorio: {crear_icono(prog)}")
    except Exception as e:  # noqa: BLE001
        print(f"✗ No pude crear el ícono del escritorio ({e}); se puede abrir igual con el arranque de siempre")
    print("\nListo. Cerrá el show si está abierto y volvé a abrirlo con el ícono")
    print(f"(«{NOMBRE_ICONO}» en el escritorio): al arrancar compila la versión nueva solo.")
    print("En el panel C, «Web en vivo (página)» tiene que decir «publicando ✓».")
    return 0


if __name__ == "__main__":
    sys.exit(main())
