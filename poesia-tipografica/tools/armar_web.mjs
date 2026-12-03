#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
//  Arma la carpeta que se sube al hosting: web/charlas-sys/
//
//    npm run web                      (desde poesia-tipografica/)
//    npm run web -- --logos "C:\Users\…\Documents\Ciclo FLAT\logos"    (usar los logos de la sala)
//    npm run web -- --destino "…/FLAT - Desarrollos/web/elzorroazul.studio/charlas-sys"
//                                     (armarla directo en el proyecto que publica el sitio)
//
//  Qué hace: compila la página en modo espectador (rutas relativas: funciona en cualquier carpeta del sitio), y le
//  suma el relé (api.php), el ejemplo de configuración, la carpeta de datos protegida y los logos.
//  No toca config.php ni datos/ si ya existen.
// ─────────────────────────────────────────────────────────────────────────────
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_PROPIA = path.join(ROOT, 'web', 'charlas-sys');
const TMP = path.join(ROOT, 'web', '.compilado');
const SRC = path.join(ROOT, 'web-src');
const arg = (name) => {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : '';
};

const OUT = arg('--destino') ? path.resolve(arg('--destino')) : OUT_PROPIA;

// 1. compilar en modo espectador
fs.rmSync(TMP, { recursive: true, force: true });
const build = spawnSync(process.execPath, [path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js'), 'build', '--base', './', '--outDir', TMP, '--emptyOutDir'], {
  cwd: ROOT,
  stdio: 'inherit',
  env: { ...process.env, VITE_WEB: '1' },
});
if (build.status !== 0) process.exit(build.status || 1);

// 2. reemplazar lo compilado (assets, index.html, loop/, placas/) sin tocar config.php ni datos/
fs.mkdirSync(OUT, { recursive: true });
for (const name of ['assets', 'loop', 'placas', 'index.html']) fs.rmSync(path.join(OUT, name), { recursive: true, force: true });
fs.cpSync(TMP, OUT, { recursive: true });
fs.rmSync(TMP, { recursive: true, force: true });

// 3. el relé y su configuración de ejemplo
for (const f of ['api.php', 'config.ejemplo.php']) fs.copyFileSync(path.join(SRC, f), path.join(OUT, f));
fs.mkdirSync(path.join(OUT, 'datos'), { recursive: true });
fs.copyFileSync(path.join(SRC, 'datos', '.htaccess'), path.join(OUT, 'datos', '.htaccess'));
fs.copyFileSync(path.join(SRC, 'LEEME.txt'), path.join(OUT, 'LEEME.txt'));
// la página de control (charlas-sys/control): abre la misma página en modo control
fs.mkdirSync(path.join(OUT, 'control'), { recursive: true });
fs.copyFileSync(path.join(SRC, 'control', 'index.html'), path.join(OUT, 'control', 'index.html'));

// 4. logos: los del programa, más los propios de la web (logo de FLAT), más los de la sala si se indica una carpeta
const IMG = /\.(png|jpe?g|webp|gif|svg)$/i;
const logosOut = path.join(OUT, 'logos');
fs.rmSync(logosOut, { recursive: true, force: true });
let n = 0;
function copyLogos(from) {
  if (!from || !fs.existsSync(from)) return;
  for (const grupo of fs.readdirSync(from, { withFileTypes: true })) {
    if (!grupo.isDirectory()) continue;
    const files = fs.readdirSync(path.join(from, grupo.name)).filter((f) => IMG.test(f));
    if (!files.length) continue;
    const dest = path.join(logosOut, grupo.name);
    // los de una carpeta posterior reemplazan al grupo entero (como en el programa: los de la sala tienen prioridad)
    fs.rmSync(dest, { recursive: true, force: true });
    fs.mkdirSync(dest, { recursive: true });
    for (const f of files) {
      fs.copyFileSync(path.join(from, grupo.name, f), path.join(dest, f));
      n++;
    }
  }
}
copyLogos(path.join(ROOT, 'logos'));
copyLogos(path.join(SRC, 'logos'));
copyLogos(arg('--logos'));

const grupos = fs.readdirSync(logosOut).map((g) => `${g} (${fs.readdirSync(path.join(logosOut, g)).length})`);
const falta = fs.existsSync(path.join(OUT, 'config.php')) ? '' : '\n  Falta elegir las claves: npm run web:claves' + (OUT === OUT_PROPIA ? '' : ` -- --destino "${OUT}"`);
console.log(`\nListo: ${path.relative(process.cwd(), OUT) || OUT}\n  logos: ${grupos.join(' · ')}${falta}\n  Para publicarla: docs/WEB-EN-VIVO.md (va en web/elzorroazul.studio/charlas-sys/ del proyecto «FLAT - Desarrollos»)`);
