#!/usr/bin/env node
// Arma las placas apaisadas de un día (una por momento: teclas 1, 2, 3…) a partir de las diapositivas verticales
// de difusión (historias de 1080 × 1920). Recorta las fotos de cada diapositiva y vuelve a componer los textos con la
// estética de FLAT para la pared de frente.
//
//   node tools/placas_dia.cjs --origen <carpeta con las diapositivas> [--destino public/placas/2026-12-04]
//
// Escribe una imagen por placa y placas.json (lo lee el programa: panel C → «Cronograma del día» → «Placas del día»).
// Necesita Playwright con Chromium.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const arg = (k, d) => {
  const i = process.argv.indexOf(k);
  return i > 0 ? process.argv[i + 1] : d;
};

// ── Conexión Sonora · noche de cierre · MMAMM · 4/12/2026 ─────────────────────────────────────────────────────
// fotos: [archivo, x0, y0, x1, y1, nombre] en píxeles de la diapositiva (1080 × 1920)
const LIMA = '#ccff00';
// line-up del día (PDF + www.flatfestival.org): lo usa el panel C para mostrar las placas por turno y horario
const LINEUP = [
  ['mañana', '09:00 – 10:00', 'Parte 1', 'Clínica de VJ e imagen en tiempo real', 'Munir Ots, Acolor y Dogrush', 'Ciclo Refracción'],
  ['mañana', '10:00 – 11:30', 'Parte 2', 'Presentación oficial Ableton Live 13', 'Mariano Trocca · Sunsetstrip, U. Champagnat y Arjaus', 'Conexión Sonora'],
  ['mañana', '10:00 – 11:30', 'Parte 2', 'Entrevista', 'Soundexile', 'Conexión Sonora'],
  ['tarde', '15:00 – 16:00', '', 'Clínica de imagen y diseño', 'Locyfer', 'Conexión Sonora'],
  ['tarde', '16:00 – 16:45', '', 'Kamishibai, un viaje tejido en el tiempo', 'Proyecto Kö · Tamia Rivero, Camilo Vidal', 'Conexión Sonora'],
  ['tarde', '17:00 – 18:15', '', 'Concierto de batería y piano', 'Francesca Remigi (IT) y Samuel Gapp (DE)', 'Conexión Sonora'],
  ['tarde', '18:30', '', 'Te voy a hacer bailar', 'Dir. Mariana Ríos · Música Dj Acua', 'Cuerpo Expansivo'],
  ['tarde', '19:00 – 20:00', '', 'Brindis de cierre', 'Dj Acua y Dj Locyfer', 'Conexión Sonora'],
];
const TURNOS = { 'mañana': '9 a 11.30 hs', tarde: '15 a 20 hs' };
const DIA = {
  fecha: '2026-12-04',
  lugar: 'MMAMM - 4 DIC',
  placas: [
    {
      nombre: 'Clínica de VJ · Munir Ots, Acolor y Dogrush',
      ciclo: 'Ciclo Refracción', color: '#9999ff',
      hora: '09 HS · TURNO MAÑANA · PARTE 1',
      titulo: 'Clínica de VJ e imagen en tiempo real',
      personas: 'por <b>Munir Ots</b>, <b>Acolor</b> y <b>Dogrush</b>',
      pie: 'MENDOZA · MENDOZA FILM COMMISSION', turno: 'TURNO MAÑANA <b>9 HS</b>',
      fotos: [['05-refraccion.png', 170, 425, 350, 700, 'Munir Ots'], ['05-refraccion.png', 175, 788, 355, 1063, 'Acolor'], ['05-refraccion.png', 130, 1148, 310, 1423, 'Dogrush']],
    },
    {
      nombre: 'Mariano Trocca · Ableton Live 13',
      ciclo: 'Ciclo Conexión Sonora', color: LIMA,
      hora: '10 HS · TURNO MAÑANA · PARTE 2',
      antes: 'Presentación oficial en Argentina',
      titulo: 'Ableton Live 13',
      personas: 'por <b>Mariano Trocca</b> (Ableton Certified Trainer)',
      pie: 'SUNSETSTRIP MENDOZA · UNIVERSIDAD CHAMPAGNAT · ARJAUS · MARIOGOMEZ.COM.AR', turno: 'TURNO MAÑANA <b>10 HS</b>',
      fotos: [['03-trocca.png', 95, 548, 380, 1000, '']],
    },
    {
      nombre: 'Soundexile · entrevista',
      ciclo: 'Ciclo Conexión Sonora', color: LIMA,
      hora: 'TURNO MAÑANA · PARTE 2',
      antes: 'Entrevista a',
      titulo: 'Soundexile', tituloColor: LIMA,
      pie: 'SUNSETSTRIP MENDOZA · UNIVERSIDAD CHAMPAGNAT · ARJAUS · MARIOGOMEZ.COM.AR', turno: 'TURNO MAÑANA <b>10 HS</b>',
      fotos: [['04-soundexile.png', 95, 700, 985, 1352, '']],
    },
    {
      nombre: 'Locyfer · clínica de imagen y diseño',
      ciclo: 'Ciclo Conexión Sonora', color: LIMA,
      hora: '15 HS · TURNO TARDE',
      titulo: 'Clínica de imagen y diseño',
      personas: 'por <b>Locyfer</b>',
      turno: 'TURNO TARDE <b>15 HS</b>',
      fotos: [['06-locy.png', 92, 880, 448, 1400, 'Locyfer']],
    },
    {
      nombre: 'Kamishibai · proyecto Kö',
      ciclo: 'Ciclo Conexión Sonora', color: LIMA,
      hora: '16 HS · TURNO TARDE',
      antes: 'Concierto performático del proyecto Kö',
      titulo: 'Kamishibai',
      despues: 'un viaje tejido en el tiempo',
      personas: '<b>Tamia Rivero</b> · <b>Camilo Vidal</b>',
      turno: 'TURNO TARDE <b>16 HS</b>',
      fotos: [['07-kamishibai.png', 92, 620, 448, 1150, '']],
    },
    {
      nombre: 'Francesca Remigi y Samuel Gapp',
      ciclo: 'Ciclo Conexión Sonora', color: LIMA,
      hora: '17 HS · TURNO TARDE',
      antes: 'Concierto de',
      titulo: 'Batería y piano',
      personas: '<b>Francesca Remigi</b> (IT) y <b>Samuel Gapp</b> (DE)',
      pie: 'ISTITUTO ITALIANO DI CULTURA · CÓRDOBA', turno: 'TURNO TARDE <b>17 HS</b>',
      fotos: [['08-francesca.png', 92, 870, 448, 1340, 'Francesca Remigi'], ['09-samuel.png', 92, 680, 448, 1150, 'Samuel Gapp']],
    },
    {
      nombre: 'Te voy a hacer bailar',
      ciclo: 'Ciclo Cuerpo Expansivo', color: '#8ecddd',
      hora: '18.30 HS · TURNO TARDE',
      antes: 'Obra inmersiva y performática de danza contemporánea',
      titulo: 'Te voy a hacer bailar',
      personas: 'Dirección <b>Mariana Ríos</b> · Música <b>Dj Acua</b>',
      turno: 'TURNO TARDE <b>18.30 HS</b>',
      fotos: [['10-tevoy.png', 92, 905, 448, 1495, '']],
    },
    {
      nombre: 'Brindis de cierre · Dj Acua y Dj Locyfer',
      ciclo: 'Ciclo Conexión Sonora', color: LIMA,
      hora: '19 A 20 HS',
      titulo: 'Brindis de cierre',
      personas: 'con <b>Dj Acua</b> y <b>Dj Locyfer</b>',
      turno: 'TURNO TARDE <b>19 HS</b>',
      fotos: [['11-acua.png', 92, 470, 448, 1000, 'Acua'], ['06-locy.png', 92, 880, 448, 1400, 'Locyfer']],
    },
  ],
};

const W = 1776, H = 690; // proporción de la pared de frente (1775 × 690)
const ESCALA = 1.5; // la imagen sale a 2664 × 1035
const PAD = 36, CAB = 80, PIE = 80;
const CUERPO = H - 2 * PAD - CAB - PIE; // alto de las fotos

const font = (fam, file, weight) =>
  `@font-face{font-family:'${fam}';font-weight:${weight};src:url('file://${path.join(ROOT, 'node_modules', '@fontsource', file)}') format('woff2')}`;
const FUENTES = [
  ...[400, 500, 700, 800].map((w) => font('Geist Mono', `geist-mono/files/geist-mono-latin-${w}-normal.woff2`, w)),
  ...[400, 500, 700, 900].map((w) => font('Roboto', `roboto/files/roboto-latin-${w}-normal.woff2`, w)),
].join('\n');

function html(p, origen) {
  const fotos = p.fotos
    .map(([file, x0, y0, x1, y1, nombre]) => {
      const k = CUERPO / (y1 - y0);
      const w = Math.round((x1 - x0) * k);
      const src = 'file://' + path.join(origen, file);
      return `<div class="foto" style="width:${w}px"><img src="${src}" style="width:${1080 * k}px;left:${-x0 * k}px;top:${-y0 * k}px">${nombre ? `<span>${nombre}</span>` : ''}</div>`;
    })
    .join('');
  return `<!doctype html><meta charset="utf-8"><style>${FUENTES}
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:${W}px;height:${H}px;background:#000;overflow:hidden}
  body{position:relative;color:#fff;font-family:Roboto,sans-serif;
    background-image:radial-gradient(circle,rgba(255,255,255,.22) .8px,transparent 1.2px),radial-gradient(circle,rgba(255,255,255,.22) .8px,transparent 1.2px);
    background-size:6px 96px,96px 6px;background-position:0 ${PAD - 1}px,${PAD - 1}px 0}
  .marco{position:absolute;left:${PAD}px;top:${PAD}px;right:${PAD}px;bottom:${PAD}px;display:grid;grid-template-rows:${CAB}px ${CUERPO}px ${PIE}px;
    outline:1px dotted rgba(255,255,255,.35)}
  .cab,.pie{display:flex;align-items:stretch}
  .flat{background:${LIMA};color:#000;width:330px;display:flex;align-items:center;justify-content:center;font:400 60px 'Geist Mono';letter-spacing:.5em;padding-left:.5em}
  .festival{background:#050505;flex:1;display:flex;flex-direction:column;justify-content:center;padding-left:26px;font:400 23px/1.15 'Geist Mono';letter-spacing:.14em;color:#a8a8a8}
  .ciclo-cab{background:#050505;display:flex;align-items:center;padding:0 30px;font:500 21px 'Geist Mono';letter-spacing:.55em;color:${p.color}}
  .cuerpo{display:flex;background:#050505}
  .foto{position:relative;height:${CUERPO}px;overflow:hidden;flex:none;border-right:1px dotted rgba(255,255,255,.35)}
  .foto img{position:absolute;max-width:none}
  .foto span{position:absolute;right:14px;bottom:10px;font:800 34px/1 'Geist Mono';color:#fff;text-shadow:0 0 12px #000,0 0 3px #000;letter-spacing:-.02em}
  .texto{flex:1;display:flex;flex-direction:column;justify-content:center;padding:0 44px;min-width:0}
  .ciclo{font:800 40px/1 'Geist Mono';color:${p.color};letter-spacing:-.01em}
  .hora{margin-top:18px;padding:12px 0;border-top:1px dotted rgba(255,255,255,.4);border-bottom:1px dotted rgba(255,255,255,.4);font:500 22px 'Roboto';letter-spacing:.12em}
  .antes{margin-top:22px;font:400 30px/1.15 'Roboto'}
  .titulo{margin-top:6px;font:800 96px/0.98 'Geist Mono';text-transform:uppercase;letter-spacing:-.02em;color:${p.tituloColor || '#fff'}}
  .despues{margin-top:8px;font:400 30px/1.15 'Roboto';color:#ddd}
  .personas{margin-top:16px;font:400 32px/1.2 'Roboto'}
  .personas b{font-weight:900}
  .lugar{background:${LIMA};color:#000;width:330px;display:flex;align-items:center;padding-left:26px;font:500 22px 'Roboto';letter-spacing:.24em}
  .lugar i{display:inline-block;width:10px;height:10px;border-radius:50%;background:#000;margin-right:12px;box-shadow:0 7px 0 -3px #000}
  .auspicio{flex:1;display:flex;align-items:center;justify-content:flex-end;padding-right:28px;font:500 17px 'Roboto';letter-spacing:.16em;color:#9a9a9a;background:#050505}
  .turno{background:${LIMA};color:#000;display:flex;align-items:center;padding:0 30px;font:500 22px 'Roboto';letter-spacing:.14em}
  .turno b{font-weight:900;margin-left:.4em}
  </style>
  <div class="marco">
    <div class="cab"><div class="flat">FLAT</div><div class="festival"><div>FESTIVAL LATINOAMERICANO</div><div>DE ARTE &amp; TECNOLOGÍA</div></div>
      <div class="ciclo-cab">${p.ciclo.replace(/^Ciclo /, 'CICLO ').toUpperCase()}</div></div>
    <div class="cuerpo">${fotos}<div class="texto">
      <div class="ciclo">${p.ciclo}</div>
      <div class="hora">${p.hora}</div>
      ${p.antes ? `<div class="antes">${p.antes}</div>` : ''}
      <div class="titulo">${p.titulo}</div>
      ${p.despues ? `<div class="despues">${p.despues}</div>` : ''}
      ${p.personas ? `<div class="personas">${p.personas}</div>` : ''}
    </div></div>
    <div class="pie"><div class="lugar"><i></i>${DIA.lugar}</div><div class="auspicio">${p.pie || ''}</div><div class="turno">${p.turno}</div></div>
  </div>`;
}

(async () => {
  const origen = path.resolve(arg('--origen', ''));
  const destino = path.resolve(ROOT, arg('--destino', path.join('public', 'placas', DIA.fecha)));
  if (!fs.existsSync(origen)) {
    console.error('Falta --origen <carpeta con las diapositivas>');
    process.exit(1);
  }
  const falta = [...new Set(DIA.placas.flatMap((p) => p.fotos.map((f) => f[0])))].filter((f) => !fs.existsSync(path.join(origen, f)));
  if (falta.length) {
    console.error('No están en el origen:', falta.join(', '));
    process.exit(1);
  }
  fs.mkdirSync(destino, { recursive: true });
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: ESCALA });
  const lista = [];
  for (const [i, p] of DIA.placas.entries()) {
    // desde un archivo (una página en blanco no puede leer las fotos ni las fuentes locales)
    const tmp = path.join(require('os').tmpdir(), `placa-${process.pid}.html`);
    fs.writeFileSync(tmp, html(p, origen));
    await page.goto('file://' + tmp, { waitUntil: 'load' });
    fs.rmSync(tmp, { force: true });
    await page.evaluate(() => document.fonts.ready);
    // el título se achica hasta entrar (ancho y alto)
    await page.evaluate(() => {
      const t = document.querySelector('.titulo'), box = document.querySelector('.texto');
      let s = 96;
      while (s > 40 && (t.scrollWidth > t.clientWidth + 1 || box.scrollHeight > box.clientHeight + 1 || t.getBoundingClientRect().height > s * 2.1)) {
        s -= 2;
        t.style.fontSize = s + 'px';
      }
    });
    const archivo = `${String(i + 1).padStart(2, '0')}-${p.nombre.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40)}.jpg`;
    await page.screenshot({ path: path.join(destino, archivo), type: 'jpeg', quality: 90 });
    const [turno, horario, parte, titulo, quien, ciclo] = LINEUP[i] || [];
    lista.push({ nombre: p.nombre, detalle: `${p.hora.toLowerCase()} · ${p.ciclo}`, imagen: `placas/${DIA.fecha}/${archivo}`,
      ...(turno ? { turno, horario, parte, titulo, quien, ciclo } : {}), mini: `placas/${DIA.fecha}/mini/${archivo}` });
    console.log('  ✓', archivo);
  }
  // miniaturas (640 px) para la botonera del panel C y la página de control
  fs.mkdirSync(path.join(destino, 'mini'), { recursive: true });
  const mini = await browser.newPage({ viewport: { width: 640, height: 249 } });
  for (const x of lista) {
    const f = x.imagen.split('/').pop();
    const b64 = fs.readFileSync(path.join(destino, f)).toString('base64');
    await mini.setContent(`<body style="margin:0"><img src="data:image/jpeg;base64,${b64}" style="width:640px;display:block">`);
    await mini.screenshot({ path: path.join(destino, 'mini', f), type: 'jpeg', quality: 82 });
  }
  await browser.close();
  fs.writeFileSync(path.join(destino, 'placas.json'), JSON.stringify({ fecha: DIA.fecha, titulo: 'Conexión Sonora · noche de cierre', turnos: TURNOS, placas: lista }, null, 1) + '\n');
  console.log(`${lista.length} placas en ${path.relative(ROOT, destino)}`);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
