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
const CLAVE_VER = 'zorro-azul', CLAVE_CONTROL = 'control-de-prueba';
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
  const claves = spawnSync(process.execPath, [path.join(ROOT, 'tools', 'claves_web.mjs'), '--ver', CLAVE_VER, '--control', CLAVE_CONTROL, '--destino', path.join(SITIO, 'charlas-sys'), '--env', clavesEnv, '--url', 'http://127.0.0.1:8088/charlas-sys']);
  must(claves.status === 0, `«web:claves» falló: ${claves.stderr}`);
  CLAVE_EMISOR = (fs.readFileSync(clavesEnv, 'utf8').match(/^DIFUSION_CLAVE=(\S+)$/m) || [])[1] || '';
  const config = fs.readFileSync(path.join(SITIO, 'charlas-sys', 'config.php'), 'utf8');
  must(CLAVE_EMISOR.length >= 24 && !config.includes(CLAVE_EMISOR) && !config.includes(CLAVE_VER) && !config.includes(CLAVE_CONTROL) && /HASH_CONTROL = 'pbkdf2:/.test(config), 'config.php tiene que traer sólo huellas, no las claves');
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
  // varios procesos, como el hosting de verdad (si no, un pedido lento frena a las tres páginas)
  start('hosting-php', 'php', ['-S', '127.0.0.1:8088', '-t', SITIO], { env: { PHP_CLI_SERVER_WORKERS: '6' } });
  start('openai-simulado', PY, [path.join(__dirname, 'fake_openai.py'), path.join(OUT, 'openai-simulado.registro.log'), path.join(__dirname, 'composiciones.json')]);
  await waitPort(8088, 'el PHP local');
  await waitPort(9970, 'el OpenAI simulado');
  // ajustes propios de la prueba: sin las placas automáticas del día (el día de unas diapositivas pisarían los nombres)
  const hoy = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const ajustes = path.join(TMP, 'ajustes.json');
  // (con un disertante propio: una lista con los nombres de ejemplo se reemplaza sola por las placas del día)
  fs.writeFileSync(ajustes, JSON.stringify({ placas_auto: hoy, artists: [{ name: 'Disertante de prueba' }, { name: 'Otra persona' }] }));
  const backend = start('backend', PY, ['server.py', '--env', envFile, '--audio-archivo', wav, '--settings', ajustes], { env: { FLAT_DIR: path.join(TMP, 'Ciclo FLAT'), CRONOGRAMA_URL: 'http://127.0.0.1:9/no-hay' } });
  start('frontend', process.execPath, [path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--port', '5173', '--strictPort', '--host', '127.0.0.1']);
  await waitPort(8765, 'el backend');
  await waitPort(5173, 'el frontend');

  const { chromium } = loadPlaywright();
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const sala = await browser.newPage({ viewport: { width: 1200, height: 432 } });
  const ver = await (await browser.newContext()).newPage(); // otro navegador: no comparte nada con la sala
  await ver.setViewportSize({ width: 1200, height: 432 });
  const ctl = await (await browser.newContext({ viewport: { width: 1200, height: 800 } })).newPage(); // la página de control, desde otra computadora
  const errores = [];
  for (const [n, p] of [['sala', sala], ['espectador', ver], ['control', ctl]]) p.on('pageerror', (e) => errores.push(`${n}: ${e.message}`));
  // el panel C arranca simple (sólo el line-up); las pruebas usan también los ajustes de «Ajustes ▸»
  for (const p of [sala, ctl]) await p.addInitScript(() => localStorage.setItem('panelC_avanzado', '1'));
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
    // los ajustes del backend tienen que haber llegado antes de escribir (si no, pisarían lo escrito)
    await until(sala, () => window.poesia.show.settings.artists?.[0]?.name === 'Disertante de prueba', 20, 'los ajustes del backend en la sala');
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
    const esperados = fs.readdirSync(path.join(ROOT, 'logos', 'apoyan')).filter((f) => /\.(png|jpe?g|svg|webp)$/i.test(f)).length;
    must(r.apoyan === esperados && r.flat === 1 && r.ok, JSON.stringify(r));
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

  console.log('La página de control:');
  await check('página de control: pide su propia contraseña (la de mirar no sirve)', async () => {
    await ctl.goto('http://127.0.0.1:8088/charlas-sys/control/', { waitUntil: 'load' });
    await ctl.waitForSelector('#ver-gate.on', { timeout: 30000 });
    await ctl.fill('#ver-gate input', CLAVE_VER);
    await ctl.click('#ver-gate button');
    await ctl.waitForFunction(() => /incorrecta/.test(document.querySelector('#ver-gate [data-err]').textContent), null, { timeout: 15000 });
    await ctl.fill('#ver-gate input', CLAVE_CONTROL);
    await ctl.click('#ver-gate button');
    await until(ctl, () => /Sala transmitiendo/.test(document.querySelector('#ver-chip')?.textContent || '') && !!document.querySelector('#config [data-act="tecla"][data-k="1"]'), 30, 'la página de control ve la sala y la botonera');
    const r = await ctl.evaluate(() => ({ url: location.search, placa: document.querySelector('#config [data-act="tecla"][data-k="1"]').textContent, sinMic: getComputedStyle(document.querySelector('#config [data-solo-sala]')).display }));
    must(r.sinMic === 'none', 'la página de control muestra secciones que son sólo de la sala (micrófono, clave…)');
    await ctl.screenshot({ path: path.join(OUT, '20-control.png') });
    return `${r.url} · botón «${r.placa}» · sin micrófono ni clave`;
  });

  await check('página de control: la placa que se elige ahí la hace la sala (y la web la copia)', async () => {
    await ctl.click('#config [data-act="tecla"][data-k="1"]');
    await until(sala, () => window.poesia.show.state === 'artist', 15, 'la sala mostró la placa');
    await until(ver, () => window.poesia.show.state === 'artist', 15, 'el espectador mostró la placa');
    const n = await sala.evaluate(() => window.poesia.show.label());
    await ctl.click('#config [data-act="tecla"][data-k="l"]');
    await until(sala, () => window.poesia.show.state === 'loop', 15, 'la sala volvió al loop');
    const log = fs.readFileSync(path.join(OUT, 'backend.log'), 'utf8');
    must(/Control remoto: tecla 1/.test(log), 'el backend no registró la tecla de la página de control');
    return n;
  });

  await check('página de control: ajustes que llegan a la sala (color de partículas, avisos de la web)', async () => {
    const formatoAntes = await sala.evaluate(() => window.poesia.show.settings.formato);
    await ctl.click('#config [data-act="pt-gama"][data-gama="verdes"]'); // «Partículas»: verdes de marca
    await sleep(400);
    await ctl.click('#config [data-act="pt-color"][data-color="#ccff00"]');
    await sleep(600);
    await ctl.uncheck('#config [data-web="aviso"]');
    await until(sala, () => window.poesia.show.settings.particulas?.gama === 'verdes' && window.poesia.show.settings.particulas?.color === '#ccff00' && window.poesia.show.settings.web_vista?.aviso === false, 20, 'la sala tomó los ajustes').catch(async (e) => {
      const ver2 = (p) => p.evaluate(() => JSON.stringify({ pt: window.poesia.show.settings.particulas, wv: window.poesia.show.settings.web_vista }));
      throw new Error(`${e.message} · sala ${await ver2(sala)} · control ${await ver2(ctl)}`);
    });
    await until(ver, () => window.poesia.show.settings.web_vista?.aviso === false, 15, 'el espectador tomó los ajustes');
    const r = await sala.evaluate(() => ({ ocultos: window.poesia.show.settings.logos_ocultos, formato: window.poesia.show.settings.formato }));
    must(r.formato === formatoAntes, `el formato de la sala cambió (${formatoAntes} → ${r.formato})`);
    must((r.ocultos || []).includes('grupo-huentala'), 'Grupo Huentala no está en los logos ocultos');
    return 'verdes de marca #ccff00 · sin aviso de «no transmite» · formato de la sala intacto';
  });

  await check('si la sala deja de transmitir, el espectador vuelve al loop (y el aviso queda oculto)', async () => {
    backend.kill();
    await until(ver, () => !document.querySelector('#ver-chip').classList.contains('vivo'), 40, 'aviso de que no hay transmisión');
    await until(ver, () => window.poesia.show.state === 'loop', 10, 'el espectador volvió al loop');
    const r = await ver.evaluate(() => ({ texto: document.querySelector('#ver-chip').textContent, visible: getComputedStyle(document.querySelector('#ver-chip')).display !== 'none' }));
    must(!r.visible, `se ve «${r.texto}» aunque se pidió ocultarlo`);
    return `«${r.texto}» oculto`;
  });

  await check('sin la sala, la web muestra lo que se elige en la página de control', async () => {
    await until(ctl, () => /sin transmitir/.test(document.querySelector('#ver-chip').textContent), 30, 'la página de control sabe que la sala no transmite');
    await ctl.click('#config [data-act="tecla"][data-k="z"]');
    await until(ver, () => window.poesia.show.state === 'flat', 15, 'el espectador mostró el cierre');
    await ctl.click('#config [data-act="tecla"][data-k="1"]');
    await until(ver, () => window.poesia.show.state === 'artist', 15, 'el espectador mostró la placa');
    await sleep(2500);
    // quien entra recién ve lo mismo (la escena queda guardada en el relé)
    const otro = await (await browser.newContext()).newPage();
    otro.on('pageerror', (e) => errores.push(`otro espectador: ${e.message}`));
    await otro.setViewportSize({ width: 1200, height: 432 });
    await otro.goto('http://127.0.0.1:8088/charlas-sys/?points=0&atlas=2048', { waitUntil: 'load' });
    otro.on('console', (m) => fs.appendFileSync(path.join(OUT, 'otro-consola.log'), `${m.type()}: ${m.text()}\n`));
    await otro.waitForSelector('#ver-gate.on', { timeout: 40000 }).catch(async (e) => {
      await otro.screenshot({ path: path.join(OUT, '21-otro-sin-puerta.png') }).catch(() => {});
      const d = await otro.evaluate(() => ({ gate: document.querySelector('#ver-gate')?.className, msg: document.querySelector('#ver-gate [data-msg]')?.textContent, chip: document.querySelector('#ver-chip')?.textContent, url: location.href, poesia: !!window.poesia })).catch((x) => x.message);
      throw new Error(`${e.message.split('\n')[0]} · ${JSON.stringify(d)}`);
    });
    await otro.fill('#ver-gate input', CLAVE_VER);
    await otro.click('#ver-gate button');
    await until(otro, () => window.poesia?.show.state === 'artist', 25, 'el espectador nuevo ve la placa elegida');
    await sleep(3000);
    const st = await otro.evaluate(() => window.poesia.show.state);
    must(st === 'artist', `el espectador nuevo se fue a «${st}»`);
    await ver.screenshot({ path: path.join(OUT, '21-web-sin-sala.png') });
    await otro.close();
    await ctl.click('#config [data-act="tecla"][data-k="l"]');
    await until(ver, () => window.poesia.show.state === 'loop', 15, 'el espectador volvió al loop');
    return 'cierre → placa → loop, también para quien entra recién';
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
    // el PHP guarda el archivo compilado unos segundos antes de volver a leerlo
    const conTiempo = async (fn) => {
      for (let i = 0; i < 8; i++) {
        await sleep(1500);
        if (await fn()) return true;
      }
      return false;
    };
    must(await conTiempo(async () => !!(await post('entrar', { clave: 'a-mano' })).j.pase), 'con las claves escritas a mano no se pudo entrar');
    must((await post('entrar', { clave: CLAVE_VER })).s === 403, 'la contraseña anterior siguió valiendo');
    must((await post('pub', { eventos: [] }, { 'X-Clave-Emisor': 'escrita-a-mano-123' })).s === 200, 'con la clave escrita a mano no se pudo publicar');
    fs.writeFileSync(cfg, "<?php\n$CLAVE_EMISOR = 'CAMBIAR-por-una-clave-larga';\n$CLAVE_ESPECTADOR = 'CAMBIAR';\n");
    must(await conTiempo(async () => (await post('estado', {})).j.configurado === false), 'con el ejemplo sin cambiar tiene que avisar que falta configurar');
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
