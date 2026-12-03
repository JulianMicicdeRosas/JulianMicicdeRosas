#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
//  Prueba del espejo en vivo: la «sala» (backend + página de salida, con OpenAI y micrófono simulados) publica en
//  el relé (api.php servido con el PHP local) y un «espectador» abre la página alojada y tiene que ver lo mismo.
//
//    npm run e2e:web        (necesita, además de lo de «npm run e2e», PHP en la línea de comandos)
//
//  Usa los puertos 5173, 8765, 9970, 9971 y 8088. Trabaja sobre una copia de web/charlas-sys en una carpeta temporal.
// ─────────────────────────────────────────────────────────────────────────────
const { spawn, execSync, spawnSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const net = require('net');

const ROOT = path.resolve(__dirname, '..', '..');
const OUT = path.join(__dirname, 'salida-web');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'flat-web-'));
const SITIO = path.join(TMP, 'sitio');
const CLAVE_VER = 'zorro-azul';
let CLAVE_EMISOR = ''; // la genera «npm run web:claves», como en la puesta en marcha real
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const loadPlaywright = () => {
  try {
    return require('playwright');
  } catch {
    return require(path.join(execSync('npm root -g').toString().trim(), 'playwright'));
  }
};
const PY = (() => {
  for (const p of [path.join(ROOT, '.venv', 'bin', 'python'), path.join(ROOT, '.venv', 'Scripts', 'python.exe')]) if (fs.existsSync(p)) return p;
  return spawnSync('python3', ['--version']).status === 0 ? 'python3' : 'python';
})();
const children = [];
let closing = false;
function start(name, cmd, args, opts = {}) {
  const log = fs.openSync(path.join(OUT, `${name}.log`), 'w');
  const ch = spawn(cmd, args, { cwd: ROOT, stdio: ['ignore', log, log], ...opts, env: { ...process.env, ...(opts.env || {}) } });
  ch.on('exit', (code) => code && !closing && console.log(`  [${name}] terminó con código ${code}: ver tests/e2e/salida-web/${name}.log`));
  children.push(ch);
  return ch;
}
const stopAll = () => {
  closing = true;
  for (const ch of children) {
    try {
      ch.kill();
    } catch {
      /* ya terminó */
    }
  }
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const portOpen = (port) =>
  new Promise((res) => {
    const s = net.connect(port, '127.0.0.1');
    s.once('connect', () => (s.destroy(), res(true)));
    s.once('error', () => res(false));
  });
async function waitPort(port, name, secs = 40) {
  for (let i = 0; i < secs * 4; i++) {
    if (await portOpen(port)) return;
    await sleep(250);
  }
  throw new Error(`${name} no abrió el puerto ${port} en ${secs} s`);
}
const results = [];
async function check(name, fn) {
  const t0 = Date.now();
  try {
    const detail = await fn();
    results.push({ name, ok: true });
    console.log(`  ✓ ${name}${detail ? ` — ${detail}` : ''}  (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
  } catch (e) {
    results.push({ name, ok: false });
    console.log(`  ✗ ${name} — ${e.message.split('\n')[0]}`);
  }
}
const must = (cond, msg) => {
  if (!cond) throw new Error(msg);
};

(async () => {
  for (const p of [5173, 8765, 9970, 9971, 8088]) must(!(await portOpen(p)), `el puerto ${p} está ocupado: cerrar el show antes de correr la prueba`);
  must(spawnSync('php', ['-v']).status === 0, 'hace falta PHP en la línea de comandos para probar el relé');
  must(fs.existsSync(path.join(ROOT, 'web', 'charlas-sys', 'index.html')), 'falta web/charlas-sys: correr «npm run web»');
  console.log('Preparando (carpeta temporal:', TMP + ')');
  // el «hosting»: una copia de la carpeta que se sube, con sus claves
  fs.cpSync(path.join(ROOT, 'web', 'charlas-sys'), path.join(SITIO, 'charlas-sys'), { recursive: true });
  // las claves se eligen con la herramienta: en el «hosting» quedan sólo las huellas, y la de la sala en un .env
  const clavesEnv = path.join(TMP, 'claves.env');
  const claves = spawnSync(process.execPath, [path.join(ROOT, 'tools', 'claves_web.mjs'), '--ver', CLAVE_VER, '--destino', path.join(SITIO, 'charlas-sys'), '--env', clavesEnv, '--url', 'http://127.0.0.1:8088/charlas-sys']);
  must(claves.status === 0, `«web:claves» falló: ${claves.stderr}`);
  CLAVE_EMISOR = (fs.readFileSync(clavesEnv, 'utf8').match(/^DIFUSION_CLAVE=(\S+)$/m) || [])[1] || '';
  const config = fs.readFileSync(path.join(SITIO, 'charlas-sys', 'config.php'), 'utf8');
  must(CLAVE_EMISOR.length >= 24 && !config.includes(CLAVE_EMISOR) && !config.includes(CLAVE_VER), 'config.php tiene que traer sólo huellas, no las claves');
  const wav = path.join(TMP, 'voz.wav');
  must(spawnSync(PY, [path.join(__dirname, 'voz_sintetica.py'), wav, '240']).status === 0, 'no pude generar la voz sintética');
  const envFile = path.join(TMP, 'prueba.env');
  fs.writeFileSync(
    envFile,
    ['OPENAI_API_KEY=sk-prueba-1234567890abcdef', 'OPENAI_REALTIME_GA_URL=ws://127.0.0.1:9970/v1/realtime?intent=transcription', 'OPENAI_REALTIME_API=ga', 'OPENAI_BASE_URL=http://127.0.0.1:9971/v1', 'DIFUSION_URL=http://127.0.0.1:8088/charlas-sys', `DIFUSION_CLAVE=${CLAVE_EMISOR}`, ''].join('\n'),
  );
  if (!fs.existsSync(path.join(ROOT, 'dist', 'index.html')) || process.argv.includes('--build')) {
    must(spawnSync(process.execPath, [path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js'), 'build'], { cwd: ROOT, stdio: 'ignore' }).status === 0, 'falló vite build');
  }
  start('hosting-php', 'php', ['-S', '127.0.0.1:8088', '-t', SITIO]);
  start('openai-simulado', PY, [path.join(__dirname, 'fake_openai.py'), path.join(OUT, 'openai-simulado.registro.log'), path.join(__dirname, 'composiciones.json')]);
  await waitPort(8088, 'el PHP local');
  await waitPort(9970, 'el OpenAI simulado');
  const backend = start('backend', PY, ['server.py', '--env', envFile, '--audio-archivo', wav], { env: { FLAT_DIR: path.join(TMP, 'Ciclo FLAT'), CRONOGRAMA_URL: 'http://127.0.0.1:9/no-hay' } });
  start('frontend', process.execPath, [path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--port', '5173', '--strictPort', '--host', '127.0.0.1']);
  await waitPort(8765, 'el backend');
  await waitPort(5173, 'el frontend');

  const { chromium } = loadPlaywright();
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const sala = await browser.newPage({ viewport: { width: 1200, height: 432 } });
  const ver = await (await browser.newContext()).newPage(); // otro navegador: no comparte nada con la sala
  await ver.setViewportSize({ width: 1200, height: 432 });
  const errores = [];
  for (const [n, p] of [['sala', sala], ['espectador', ver]]) p.on('pageerror', (e) => errores.push(`${n}: ${e.message}`));
  const until = async (page, fn, secs, what, arg) => {
    for (let i = 0; i < secs * 2; i++) {
      if (await page.evaluate(fn, arg)) return;
      await sleep(500);
    }
    throw new Error(`no pasó en ${secs} s: ${what}`);
  };

  console.log('La sala y el espectador:');
  await check('la sala arranca y publica en el relé', async () => {
    await sala.goto('http://127.0.0.1:5173/?formato=1920x690&points=0&atlas=2048', { waitUntil: 'load' });
    await until(sala, () => !!window.poesia && window.poesia.show.state === 'loop', 30, 'la sala en el loop');
    // un disertante con nombre propio, para comprobar que los ajustes viajan
    await sala.keyboard.press('c');
    await sleep(500);
    await sala.fill('#config [data-artists] .item:first-child input[data-field="artist"]', 'Ada Lovelace');
    await sala.keyboard.press('Escape');
    await sleep(3500);
    const log = fs.readFileSync(path.join(OUT, 'backend.log'), 'utf8');
    must(/Difusión en vivo: publicando/.test(log), 'el backend no registró que está publicando');
    return 'el backend publica';
  });

  await check('el espectador no entra sin la contraseña', async () => {
    await ver.goto('http://127.0.0.1:8088/charlas-sys/?points=0&atlas=2048', { waitUntil: 'load' });
    await ver.waitForSelector('#ver-gate.on', { timeout: 20000 });
    await ver.fill('#ver-gate input', 'clave-equivocada');
    await ver.click('#ver-gate button');
    await ver.waitForFunction(() => document.querySelector('#ver-gate [data-err]').textContent.length > 0, null, { timeout: 8000 });
    const err = await ver.textContent('#ver-gate [data-err]');
    must(/incorrecta/.test(err), `mensaje inesperado: ${err}`);
    must(await ver.evaluate(() => document.querySelector('#ver-gate').classList.contains('on')), 'la puerta se abrió con una clave mala');
    return `«${err}»`;
  });

  await check('con la contraseña entra y ve «EN VIVO» con los ajustes de la sala', async () => {
    await ver.fill('#ver-gate input', CLAVE_VER);
    await ver.click('#ver-gate button');
    await until(ver, () => document.querySelector('#ver-chip')?.classList.contains('vivo'), 15, 'aviso EN VIVO');
    await until(ver, () => window.poesia?.show.settings.artists?.[0]?.name === 'Ada Lovelace', 15, 'llegaron los ajustes de la sala');
    const r = await ver.evaluate(() => ({ formato: window.poesia.show.settings.formato, chip: document.querySelector('#ver-chip').textContent, panel: !!document.querySelector('#config.on, #config.open') }));
    return `${r.chip} · formato ${r.formato}`;
  });

  await check('el espectador muestra los logos del hosting', async () => {
    const r = await ver.evaluate(async () => {
      const j = await (await fetch('api.php?a=logos', { method: 'POST', body: '{}' })).json();
      const first = j.logos['logos/apoyan']?.[0];
      const img = first ? await fetch(first) : null;
      return { grupos: Object.keys(j.logos).length, apoyan: (j.logos['logos/apoyan'] || []).length, flat: (j.logos['logos/flat'] || []).length, ok: img?.ok, tipo: img?.headers.get('content-type') };
    });
    must(r.apoyan === 4 && r.flat === 1 && r.ok, JSON.stringify(r));
    return `${r.grupos} grupos · apoyan ${r.apoyan} · FLAT ${r.flat}`;
  });

  await check('el espectador sigue el paso del loop de la sala', async () => {
    await sala.keyboard.press('ArrowRight'); // la sala salta al título
    await sleep(1200);
    const paso = await sala.evaluate(() => window.poesia.show.loopIndex);
    await until(ver, (p) => window.poesia.show.state === 'loop' && window.poesia.show.loopIndex === p, 20, `el espectador en el paso ${paso}`, paso);
    await sleep(2500);
    await ver.screenshot({ path: path.join(OUT, '01-espectador-titulo.png') });
    await sala.screenshot({ path: path.join(OUT, '01-sala-titulo.png') });
    return `los dos en el paso ${paso} del loop`;
  });

  await check('placa del artista: el espectador la ve con el mismo nombre', async () => {
    await sala.keyboard.press('1');
    await until(ver, () => window.poesia.show.state === 'artist' || window.poesia.show.state === 'perform', 20, 'el espectador pasó a la placa');
    const r = await ver.evaluate(() => window.poesia.show.label());
    must(/Ada Lovelace|grabando|poema/.test(r), r);
    return r;
  });

  await check('tecla 0 en la sala: al espectador le llegan las palabras dichas', async () => {
    await sala.keyboard.press('0');
    await until(ver, () => window.poesia.show.mode === 'pocas' && window.poesia.field.sparse.length >= 3, 45, 'palabras en el espectador');
    for (const p of [sala, ver]) await p.evaluate(() => window.poesia.advance(3, 1 / 30));
    await sleep(1500);
    await ver.screenshot({ path: path.join(OUT, '02-espectador-tecla-0.png') });
    await sala.screenshot({ path: path.join(OUT, '02-sala-tecla-0.png') });
    const r = await ver.evaluate(() => ({ n: window.poesia.field.sparse.length, rms: window.poesia.field.rms }));
    return `${r.n} palabras en pantalla del espectador`;
  });

  await check('el botón de vista pasa a «mi pantalla» y sigue en vivo', async () => {
    await ver.mouse.move(600, 200);
    await ver.click('#ver-vista');
    await ver.waitForFunction(() => new URLSearchParams(location.search).get('formato') === 'pantalla' && !!window.poesia, null, { timeout: 20000 });
    // el pase se conserva: no vuelve a pedir la contraseña
    await until(ver, () => document.querySelector('#ver-chip')?.classList.contains('vivo') && !document.querySelector('#ver-gate').classList.contains('on'), 15, 'en vivo sin volver a pedir la clave');
    await until(ver, () => window.poesia.show.mode === 'pocas' && window.poesia.field.sparse.length >= 2, 45, 'palabras en la vista propia');
    await ver.evaluate(() => window.poesia.advance(3, 1 / 30));
    await sleep(1500);
    await ver.screenshot({ path: path.join(OUT, '03-espectador-mi-pantalla.png') });
    const r = await ver.evaluate(() => { const c = document.querySelector('#stage canvas'); return `lienzo ${c.clientWidth}×${c.clientHeight} en una ventana de ${innerWidth}×${innerHeight}`; });
    return r;
  });

  await check('el espectador no puede manejar el show', async () => {
    const antes = await sala.evaluate(() => window.poesia.show.label());
    await ver.keyboard.press('l');
    await ver.keyboard.press('z');
    await ver.keyboard.press('c');
    await sleep(1500);
    const r = await ver.evaluate(() => ({ modo: window.poesia.show.mode, estado: window.poesia.show.state, panel: !!window.poesia.config?.isOpen }));
    const despues = await sala.evaluate(() => window.poesia.show.label());
    must(r.estado === 'perform' && r.modo === 'pocas' && !r.panel, `el espectador cambió: ${JSON.stringify(r)}`);
    must(antes === despues, `la sala cambió: ${antes} → ${despues}`);
    return 'las teclas L, Z y C no hacen nada';
  });

  await check('si la sala deja de transmitir, el espectador lo dice y vuelve al loop', async () => {
    backend.kill();
    await until(ver, () => !document.querySelector('#ver-chip').classList.contains('vivo'), 40, 'aviso de que no hay transmisión');
    await until(ver, () => window.poesia.show.state === 'loop', 10, 'el espectador volvió al loop');
    return await ver.textContent('#ver-chip');
  });

  await check('sin errores de JavaScript en ninguna de las dos páginas', async () => {
    must(!errores.length, errores.slice(0, 3).join(' | '));
    return '';
  });

  await check('los datos del relé no se pueden leer desde la web', async () => {
    const out = [];
    for (const f of ['datos/eventos.php', 'datos/instantanea.php', 'datos/secreto.php', 'config.php']) {
      const r = await fetch(`http://127.0.0.1:8088/charlas-sys/${f}`);
      const body = await r.text();
      must(body.trim() === '', `${f} devolvió contenido`);
      out.push(f);
    }
    const eventos = fs.readFileSync(path.join(SITIO, 'charlas-sys', 'datos', 'eventos.php'), 'utf8').split('\n').length;
    must(eventos > 20, `el relé guardó sólo ${eventos} líneas`);
    return `${out.length} archivos protegidos · ${eventos} eventos guardados`;
  });

  await check('claves: con otra no se publica ni se entra; un config.php escrito a mano sigue valiendo', async () => {
    const api = 'http://127.0.0.1:8088/charlas-sys/api.php';
    const post = (a, body, headers = {}) =>
      fetch(`${api}?a=${a}`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) }).then(async (r) => ({ s: r.status, j: await r.json().catch(() => ({})) }));
    must((await post('pub', { eventos: [] }, { 'X-Clave-Emisor': 'otra-clave-cualquiera-123' })).s === 403, 'se pudo publicar con una clave que no es la de la sala');
    must((await post('pub', { eventos: [] }, { 'X-Clave-Emisor': CLAVE_EMISOR })).s === 200, 'la clave de la sala no publica');
    must((await post('entrar', { clave: CLAVE_VER + 'x' })).s === 403, 'se pudo entrar con otra contraseña');
    // la segunda llave de datos/ se repone sola si no llegó al servidor
    const ht = path.join(SITIO, 'charlas-sys', 'datos', '.htaccess');
    fs.rmSync(ht, { force: true });
    await post('estado', {});
    must(fs.existsSync(ht), 'datos/.htaccess no se repuso');
    // config.php escrito a mano en el servidor (claves tal cual): sigue funcionando
    const cfg = path.join(SITIO, 'charlas-sys', 'config.php');
    fs.writeFileSync(cfg, "<?php\n$CLAVE_EMISOR = 'escrita-a-mano-123';\n$CLAVE_ESPECTADOR = 'a-mano';\n");
    await sleep(2600); // el PHP guarda el archivo compilado unos segundos antes de volver a leerlo
    must((await post('entrar', { clave: 'a-mano' })).j.pase, 'con las claves escritas a mano no se pudo entrar');
    must((await post('entrar', { clave: CLAVE_VER })).s === 403, 'la contraseña anterior siguió valiendo');
    must((await post('pub', { eventos: [] }, { 'X-Clave-Emisor': 'escrita-a-mano-123' })).s === 200, 'con la clave escrita a mano no se pudo publicar');
    fs.writeFileSync(cfg, "<?php\n$CLAVE_EMISOR = 'CAMBIAR-por-una-clave-larga';\n$CLAVE_ESPECTADOR = 'CAMBIAR';\n");
    await sleep(2600);
    must((await post('estado', {})).j.configurado === false, 'con el ejemplo sin cambiar tiene que avisar que falta configurar');
    return 'huellas y claves escritas a mano · otra clave: rechazada · sin configurar: avisa';
  });

  await browser.close();
  stopAll();
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length} de ${results.length} pasos bien.` + (failed.length ? ` Fallaron: ${failed.map((f) => f.name).join(' · ')}` : '') + `\nCapturas y registros: ${OUT}`);
  process.exit(failed.length ? 1 : 0);
})().catch((e) => {
  console.error('\nLa prueba no pudo correr:', e.message);
  stopAll();
  process.exit(2);
});
process.on('SIGINT', () => (stopAll(), process.exit(130)));
