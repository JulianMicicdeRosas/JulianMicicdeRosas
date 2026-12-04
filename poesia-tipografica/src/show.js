// ─────────────────────────────────────────────────────────────────────────────
//  show.js — Máquina de estados de la noche:
//
//    LOOP ──(1..9)──► ARTISTA (nombre hecho de letras) ──(S)──► POEMA (graba)
//      ▲                 ▲  (número: reinicia al nombre)            │ (T) ⇄
//      └──────(L)────────┴──────────────────────────────────── PALABRAS (graba)
//
//  Sólo se transcribe (y se paga OpenAI) mientras recording = true.
// ─────────────────────────────────────────────────────────────────────────────
import { sampleText, sampleImage } from './svgSampler.js';
import { processLogo, paginate, composeLogos, LogoStage, solidTitle } from './logos.js';
import { later, every, cancel } from './ticker.js'; // no se frenan con la ventana oculta (Alt+Tab)

export const ANIMS = ['clasica', 'muro', 'cruce', 'constelacion', 'sedimento', 'partitura'];
// animación por número de tecla (0 es «pocas palabras»; el cierre es Z). 5, 8 y 9 repiten clásica, muro y constelación
const ANIM_BY_KEY = { 1: 'clasica', 2: 'muro', 3: 'cruce', 4: 'constelacion', 5: 'clasica', 6: 'sedimento', 7: 'partitura', 8: 'muro', 9: 'constelacion' };
// teclas del operador que no se pueden dar a un artista
export const RESERVED_KEYS = new Set(['c', 'd', 'f', 's', 'p', 't', 'l', 'z', '0', ' ']);

/** Tecla de un artista: la elegida en el panel C o, si no tiene, su número de orden (1–9). */
export function artistKey(a, i) {
  const k = String(a?.tecla || '').trim().toLowerCase().slice(0, 1);
  if (k) return k;
  return i < 9 ? String(i + 1) : '';
}

/** Animación de un artista: la elegida en el panel C; si no, la de su tecla (1–9) o, con letra, por orden. */
export function resolveAnim(a, i) {
  if (ANIMS.includes(a?.animacion)) return a.animacion;
  const k = artistKey(a, i);
  if (ANIM_BY_KEY[k]) return ANIM_BY_KEY[k];
  return ANIMS[i % ANIMS.length];
}

// segundos que queda la placa de una tecla antes de pasar a un grupo de logos (y volver)
const PLACA_SEGS = 12;
// tamaño de la placa en la pared de frente (fracción): deja ver el fondo de partículas alrededor
const PLACA_AREA = 0.86;

// título del evento: el loop lo escribe en letras después del logo de FLAT y queda fijo hasta T
export const TITULO = 'FLAT';
// presentación: qué título escribe el loop (y lleva la ventana y el panel C); se elige en el panel C
export const PRESENTACIONES = { flat: 'FLAT', charlas: 'Ciclo de charlas y talleres FLAT', vertice: 'Vértice - Laboratorio de Blockchain' };
/** Clave de presentación válida. «umbral» (el nombre anterior del show) ahora es «flat». */
export const presentationKey = (p) => (p === 'umbral' ? 'flat' : PRESENTACIONES[p] ? p : '');
export const presentationTitle = (s) => PRESENTACIONES[presentationKey(s?.presentacion)] || TITULO;

// título de cada grupo de logos en su tarjeta (como en las placas del festival); el paso puede traer otro en «titulo»
const TITULOS_GRUPO = {
  organizadores: 'Organiza',
  'socio-cultural': 'Esto solo es posible gracias a',
  patrocinadores: 'Esto solo es posible gracias a',
  acompanan: 'Acompaña',
  apoyan: 'Acompaña',
  embajadas: 'Embajadas y consulados',
  'media-partner': 'Media partner',
};

/** Título que le toca a una carpeta de logos («logos/organizadores» → «Organiza»); '' si no tiene uno propio. */
export const tituloDeGrupo = (carpeta) => TITULOS_GRUPO[String(carpeta || '').replace(/\/+$/, '').split('/').pop()] || '';

const clampN = (v, a, b, d) => (Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d);

export const DEFAULT_SETTINGS = {
  artists: [{ name: 'Nombre del artista 1' }, { name: 'Nombre del artista 2' }, { name: 'Nombre del artista 3' }, { name: 'Nombre del artista 4' }],
  // Loop hasta que empieza la noche (categorías de flatfestival.org): organizadores → socio cultural (más
  // tiempo) → patrocinadores → acompañan → embajadas → media partner. Carpeta vacía = se salta.
  // Las carpetas se leen de Documentos/Ciclo FLAT/logos/… (fuera del programa: no se pierden al actualizar).
  loop: [
    // FLAT es el centro del evento: abre el loop. Si falta el PNG (logos/flat), se escribe «FLAT».
    { tipo: 'logos', carpeta: 'logos/flat', imagenes: [], render: 'imagen', duracion: 10, por_pagina: 1, de_a_uno: true, monocromo: true, letras: '', alt: 'FLAT', fondo: true },
    { tipo: 'texto', contenido: TITULO, render: 'solido', duracion: 12, letras: TITULO.toUpperCase() }, // sólido, tipografía de FLAT
    { tipo: 'logos', carpeta: 'logos/organizadores', imagenes: [], render: 'imagen', duracion: 8, por_pagina: 6, de_a_uno: false, monocromo: true, letras: '', alt: 'ORGANIZAN' },
    { tipo: 'logos', carpeta: 'logos/socio-cultural', imagenes: [], render: 'imagen', duracion: 16, por_pagina: 6, de_a_uno: false, monocromo: true, letras: '', alt: 'SOCIO CULTURAL' },
    { tipo: 'logos', carpeta: 'logos/patrocinadores', imagenes: [], render: 'imagen', duracion: 8, por_pagina: 8, de_a_uno: false, monocromo: true, letras: '', alt: 'PATROCINAN' },
    { tipo: 'logos', carpeta: 'logos/acompanan', imagenes: [], render: 'imagen', duracion: 8, por_pagina: 10, de_a_uno: false, monocromo: true, letras: '', alt: 'ACOMPAÑAN' },
    { tipo: 'logos', carpeta: 'logos/embajadas', imagenes: [], render: 'imagen', duracion: 8, por_pagina: 8, de_a_uno: false, monocromo: true, letras: '', alt: 'EMBAJADAS' },
    { tipo: 'logos', carpeta: 'logos/media-partner', imagenes: [], render: 'imagen', duracion: 6, por_pagina: 6, de_a_uno: false, monocromo: true, letras: '', alt: 'MEDIA PARTNER' },
    // sumados en diciembre: Sunset Strip · Folck · Gobierno de Mendoza · MarioGomez.com.ar
    { tipo: 'logos', carpeta: 'logos/apoyan', imagenes: [], render: 'imagen', duracion: 8, por_pagina: 6, de_a_uno: false, monocromo: true, letras: '', alt: 'APOYAN' },
  ],
  prompt_estetica: '',
  curaduria: '', // texto curatorial en lenguaje normal (guía principal del director de arte)
  dibujos: false, // «dibujos con palabras» (las ilustraciones de Umbral): apagados; se prenden en el panel C → Imágenes
  imagenes: 'grilla', // 'grilla' = el LLM devuelve la figura como texto · 'llm' = trazado SVG · 'biblioteca' = curadas
  polaridad: 'alternar', // grilla: positivo | negativo | alternar | llm
  presentacion: 'flat', // flat | charlas | vertice
  formato: '8400x690/3175,1775,3450', // salida: 'ANCHOxALTO' (cuadro centrado), con '/A,B,C' paredes; o 'pantalla'
  inicio_por_voz: true, // placa del artista: arranca sola cuando la persona habla
  umbral_voz: 0.35,
  forma_grilla: 'llm', // ilustración: 'llm' (la dibuja el modelo) · 'emoji' · 'letras'
  grilla_preset: 'densidad', // el modelo devuelve la imagen como arte ASCII con tonos
  dibujo_letras: 'hibrido', // cómo se dibuja en el telón: 'brillo' · 'rampa' · 'hibrido' · 'estructura'
  tratamiento: 'azar', // topografia | trama | erosion | eco | silueta | azar | llm
  prompt_grilla: '', // parte estética del pedido de la grilla ('' = la de fábrica)
  director: 'openai', // openai | ollama | deepseek
  cadencia: { preset: 'estrofa' },
  // estilos de imagen que oscilan; el LLM elige entre los activos (o azar / secuencia)
  estilos: { activos: ['caligrama', 'ascii', 'glitch'], modo: 'llm' },
  glitch_ambiente: 0, // 0..1: glitch ocasional también en los otros estilos
  ascii_filas: 40, // resolución de la grilla ASCII
  // marca FLAT (completar con el manual de marca)
  // Manual de marca FLAT: acento ROSA #ff9898, gris #cccccc; Geist Mono + Roboto
  marca: { base: '#FFFFFF', secundario: '#CCCCCC', acento: '#CCFF00', fuente: '', fuente_nombre: '', mayusculas: true, global: true },
  // modo T: muro de palabras
  muro: { tipo: 'grilla', filas: 34, mayusculas: true }, // cada cuánto una imagen: verso | estrofa | contemplativa | personalizada
  // tecla 0: cuántas palabras a la vez, líneas que las unen, segundos en pantalla y variación de tamaños
  // `aparecen`: de cada 100 palabras dichas, cuántas llegan a la pared (100 = todas; las de enlace salen primero)
  cero: { palabras: 12, lineas: 'figura', vida: 13, tamanos: 'media', aparecen: 100 },
  // estética del loop, como las placas del festival: fondo 'orbital' (la nube de puntos de flatfestival.org) ·
  // 'telon' (el muro de palabras de antes) · 'ambos'; tarjetas de logos con etiqueta FLAT, marco y título; grilla
  // tenue; bloques de píxeles en el color de acento; etiqueta de lugar; tamaño de la figura orbital
  loop_estilo: { fondo: 'orbital', tarjeta: true, grilla: true, bloques: true, etiqueta: 'MMAMM', tamano: 1, color_particulas: '#ffffff' },
  logos_ocultos: ['grupo-huentala'], // parte del nombre del archivo: esos logos no salen en el loop (panel C → Loop)
  // brillo (1 = normal): telón y letras que caen · palabras, nombres y títulos · logos, título sólido y dibujos
  brillo: { fondo: 1, palabras: 1, cosas: 1 },
  // franjas negras: tramos del ancho (px del formato) donde no se escribe nada y la salida queda en negro
  franjas: [],
  pointcloud: true, // estética nube de puntos (TouchDesigner)
  profundidad: 0.45, // extrusión en Z de las figuras
  nube: 1, // intensidad de la nube
  orbita: 0.6, // cuánto orbita la cámara alrededor de la figura
  device: '',
};

const imageCache = new Map();
function loadImage(src) {
  if (!imageCache.has(src)) {
    imageCache.set(
      src,
      new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => {
          imageCache.delete(src);
          reject(new Error(`no se pudo cargar ${String(src).slice(0, 60)}`));
        };
        img.src = src;
      }),
    );
  }
  return imageCache.get(src);
}

export class Show {
  constructor({ field, onSession, notify, fetchLogos, onPrerollReset, interiorTarget = 4000 }) {
    this.field = field;
    this.onPrerollReset = onPrerollReset; // 3 s de gracia de la placa: el backend descarta el audio previo
    this.recToken = 0;
    this.fetchLogos = fetchLogos; // carpeta → Promise<string[]> (el backend lee la carpeta)
    this.pageTimers = [];
    this.logoCache = new Map();
    this.onSession = onSession;
    this.notify = notify;
    this.interiorTarget = interiorTarget;
    this.settings = structuredClone(DEFAULT_SETTINGS);
    this.state = 'loop';
    this.mode = 'poema';
    this.recording = false;
    this.artistIdx = -1;
    this.loopIndex = -1;
    this.loopTimer = 0;
    this.loopToken = 0;

    this.overlay = document.createElement('div');
    this.overlay.id = 'overlay';
    this.overlayImg = document.createElement('img');
    this.overlay.appendChild(this.overlayImg);
    document.body.appendChild(this.overlay);
    this.stage = new LogoStage(); // logos con transición glitch
    this.titleStage = new LogoStage(); // título del loop en sólido (tipografía de FLAT); se desarma en letras
    this.solidText = '';
    this.placaStage = new LogoStage(); // placa (imagen) de cada tecla de artista: se arma con letras y se desarma
    this.placaText = '';
    // tecla 0: logo de FLAT abajo a la izquierda y carrusel de logos abajo a la derecha
    this.corner = document.createElement('div');
    this.corner.id = 'corner';
    this.cornerImg = document.createElement('img');
    this.corner.appendChild(this.cornerImg);
    document.body.appendChild(this.corner);
    this.sponsors = document.createElement('div');
    this.sponsors.id = 'sponsors';
    this.sponsors.innerHTML = '<div class="sp-box"><span class="sp-title">Esto es posible gracias a</span><div class="sp-stage"><img alt=""><span class="sp-role"></span></div><div class="sp-bar"><i></i></div></div>';
    document.body.appendChild(this.sponsors);
    this.spItems = null; // [{src, rol, color, ms}] (se arma la primera vez)
    this.spIdx = -1;
    this.spTimer = 0;
  }

  /** Zonas sin palabras sueltas (fracción del cuadro, desde abajo): el logo de FLAT y el carrusel. */
  _reserveCorners(ar = 2.5) {
    const f = this.field;
    const W = f.W, H = f.H, x0 = f.focus.x0 + W / 2, ww = f.focus.w; // la pared de frente (unidades del mundo)
    // como en el CSS de #corner y #sponsors (--cs, --cl, --cb, --cm, --cr)
    const S = Math.min(H * 0.42, ww * 0.28) * 0.75, L = S * 0.34, B = H * 0.05, M = ww * 0.03, R = S * 0.17, aire = H * 0.03;
    const top = (h) => (B + R + L + h + aire) / H;
    f.reservedFrac = [
      { x0: x0 / W, x1: (x0 + M + Math.min(L * Math.max(0.3, ar), S * 1.1) + aire) / W, y0: 0, y1: top(0) },
      { x0: (x0 + ww - M - S - aire) / W, x1: (x0 + ww) / W, y0: 0, y1: top(S * 0.1) },
    ];
  }

  /** Tecla 0: logo de FLAT abajo a la izquierda y carrusel de logos abajo a la derecha; entran armándose. */
  async _showCorner(delay = 0) {
    this._reserveCorners(this.cornerAr || 2.5);
    const tok = (this.cornerTok = (this.cornerTok || 0) + 1);
    if (!this.cornerSrc) {
      try {
        const step = this._loopSteps().find((st) => st.tipo === 'logos' && /flat/i.test(st.carpeta || '')) || { carpeta: 'logos/flat' };
        const srcs = this.fetchLogos ? await this.fetchLogos(step.carpeta) : [];
        if (srcs.length) {
          const logo = processLogo(await loadImage(srcs[0]), { monocromo: true });
          this.cornerSrc = typeof logo.toDataURL === 'function' ? logo.toDataURL() : srcs[0];
          this.cornerAr = (logo.width || 1) / (logo.height || 1);
        }
      } catch (e) {
        console.warn('[corner]', e.message);
      }
    }
    const still = () => tok === this.cornerTok && this.state === 'perform' && this.mode === 'pocas';
    if (!still()) return;
    this._reserveCorners(this.cornerAr || 2.5);
    if (delay > 0) await new Promise((r) => later(r, delay));
    if (!still()) return;
    if (this.cornerSrc) {
      this.cornerImg.src = this.cornerSrc;
      this.corner.classList.remove('off');
      this.corner.classList.add('on');
    }
    this._startSponsors(tok, still);
  }

  _hideCorner() {
    this.cornerTok = (this.cornerTok || 0) + 1;
    for (const el of [this.corner, this.sponsors]) {
      if (el.classList.contains('on')) {
        el.classList.remove('on');
        el.classList.add('off'); // se desarma
      }
    }
    cancel(this.spTimer);
    this.spTimer = 0;
    this.field.reservedFrac = [];
  }

  /** Los logos de todos los grupos del loop (menos FLAT), en orden, con su rol: como en flatfestival.org. */
  async _sponsorItems() {
    if (this.spItems) return this.spItems;
    const acento = this.settings.marca?.acento || '#ccff00';
    const colores = [[/socio/i, '#9999ff'], [/patrocin/i, '#ff9898'], [/organiza/i, acento]];
    const items = [];
    let falta = false;
    for (const st of this._loopSteps()) {
      if (st.tipo !== 'logos' || /flat|vertice/i.test(st.carpeta || '')) continue;
      let srcs = [];
      try {
        srcs = this.fetchLogos ? await this.fetchLogos(st.carpeta) : [];
      } catch {
        falta = true; // (el backend no contestó: se vuelve a pedir la próxima vez)
      }
      const rol = String(st.alt || '').trim();
      const color = (colores.find(([re]) => re.test(st.carpeta + ' ' + rol)) || [0, acento])[1];
      const ms = /organiza|socio/i.test(st.carpeta + ' ' + rol) ? 4500 : 3000; // los principales, más tiempo
      for (const src of srcs) items.push({ src, rol, color, ms });
    }
    if (items.length && !falta) this.spItems = items;
    return items;
  }

  async _startSponsors(tok, still) {
    const items = await this._sponsorItems();
    if (!still() || !items.length) return;
    const box = this.sponsors, stage = box.querySelector('.sp-stage'), img = stage.querySelector('img');
    const role = stage.querySelector('.sp-role'), bar = box.querySelector('.sp-bar i');
    const prep = async (it) => {
      if (!it.ready) {
        try {
          const c = processLogo(await loadImage(it.src), { monocromo: true });
          it.ready = typeof c.toDataURL === 'function' ? c.toDataURL() : it.src;
        } catch {
          it.ready = it.src;
        }
      }
      return it.ready;
    };
    const paint = async (it) => {
      img.src = await prep(it);
      role.textContent = it.rol;
      box.style.setProperty('--rc', it.color);
      bar.style.transition = 'none';
      bar.style.width = '0';
      void bar.offsetWidth;
      bar.style.transition = `width ${it.ms}ms linear`;
      bar.style.width = '100%';
    };
    const next = async (first) => {
      if (tok !== this.cornerTok) return;
      this.spIdx = (this.spIdx + 1) % items.length;
      const it = items[this.spIdx];
      prep(items[(this.spIdx + 1) % items.length]); // el siguiente, listo de antemano
      if (first) {
        stage.classList.remove('out', 'pre');
        await paint(it);
      }
      else {
        stage.classList.add('out');
        await new Promise((r) => later(r, 450));
        if (tok !== this.cornerTok) return;
        await paint(it);
        stage.classList.remove('out');
        stage.classList.add('pre');
        void stage.offsetWidth;
        stage.classList.remove('pre');
      }
      if (tok !== this.cornerTok) return;
      this.spTimer = later(() => next(false), it.ms);
    };
    await next(true);
    if (!still()) return;
    box.classList.remove('off');
    box.classList.add('on');
  }

  /** Estética del loop (panel C → Loop): fondo orbital, tarjetas de logos, grilla, bloques y etiqueta de lugar. */
  get estilo() {
    return { ...DEFAULT_SETTINGS.loop_estilo, ...(this.settings.loop_estilo || {}) };
  }

  /** ¿El loop lleva el telón de palabras? (con el fondo orbital solo, no). */
  get telonLoop() {
    return this.estilo.fondo !== 'orbital';
  }

  /** Tarjeta de un grupo de logos: título de la sección y etiqueta de lugar, con el color de acento. */
  _tarjeta(step) {
    const e = this.estilo;
    if (!e.tarjeta) return null;
    const puesto = String(step?.titulo || '').trim();
    const titulo = puesto === '-' ? '' : puesto || tituloDeGrupo(step?.carpeta);
    return { titulo, etiqueta: e.etiqueta, acento: this.settings.marca?.acento || '#ccff00' };
  }

  /** Paleta de base: la de la marca si está aplicada a todo. */
  basePalette() {
    const m = this.settings.marca || {};
    return m.global ? { base: m.base, secundario: m.secundario, acento: m.acento, uso_acento: 0.08 } : {};
  }

  setSettings(settings) {
    this.settings = { ...structuredClone(DEFAULT_SETTINGS), ...settings };
    this._addNewLogoGroups();
    this._addFlatStep();
    this._flatLogoCentered();
    this._titleAfterFlat();
    // el carrusel de la tecla 0 se rehace si cambian los grupos de logos o los logos ocultos
    const spKey = JSON.stringify([(this.settings.loop || []).filter((st) => st?.tipo === 'logos').map((st) => [st.carpeta, st.alt]), this.settings.logos_ocultos || []]);
    if (spKey !== this.spKey) {
      this.spKey = spKey;
      this.spItems = null;
    }
  }

  /** El loop: FLAT → título → grupos de logos (las flechas alternan FLAT ↔ título). */
  _titleAfterFlat() {
    const loop = this.settings.loop;
    if (!Array.isArray(loop) || this.settings.loop_titulo_v7) return;
    const t = loop.findIndex((s) => s && s.tipo === 'texto');
    if (t >= 0) {
      const [title] = loop.splice(t, 1);
      const f = loop.findIndex((s) => s && s.carpeta === 'logos/flat');
      loop.splice(f + 1, 0, title);
    }
    this.settings.loop_titulo_v7 = true;
  }

  /** FLAT: su logo al centro con el muro de palabras alrededor (ya no la palabra escrita). */
  _flatLogoCentered() {
    const loop = this.settings.loop;
    if (!Array.isArray(loop) || this.settings.loop_flat_v4) return;
    for (const s of loop) {
      if (s && s.carpeta === 'logos/flat') {
        s.fondo = true;
        delete s.si_vacia;
      }
    }
    this.settings.loop_flat_v4 = true;
  }

  /** Loops guardados antes de que FLAT tuviera su paso propio: se le agrega al principio. */
  _addFlatStep() {
    const loop = this.settings.loop;
    if (!Array.isArray(loop) || this.settings.loop_flat_v3) return;
    if (!loop.some((s) => s && s.carpeta === 'logos/flat')) loop.unshift(structuredClone(DEFAULT_SETTINGS.loop[0]));
    this.settings.loop_flat_v3 = true;
  }

  /** Un loop guardado con una versión anterior (3 grupos) recibe los grupos nuevos detrás del último. */
  _addNewLogoGroups() {
    const loop = this.settings.loop;
    if (!Array.isArray(loop) || this.settings.loop_grupos_v2) return;
    const has = (c) => loop.some((s) => s && s.carpeta === c);
    if (has('logos/organizadores') || has('logos/patrocinadores')) {
      const extra = DEFAULT_SETTINGS.loop.filter((s) => s.tipo === 'logos' && !has(s.carpeta));
      let at = loop.reduce((i, s, k) => (s && s.tipo === 'logos' ? k + 1 : i), 0);
      for (const s of extra) loop.splice(at++, 0, structuredClone(s));
    }
    this.settings.loop_grupos_v2 = true;
  }

  // la lista tal cual está en el panel C (con los vacíos: no corren el orden ni las teclas)
  get artists() {
    return (this.settings.artists || []).map((a) => (a && typeof a === 'object' ? a : {}));
  }

  /** Artista (índice desde 0) que se activa con la tecla k, o -1. Si dos comparten tecla, gana el primero. */
  artistForKey(k) {
    k = String(k || '').toLowerCase();
    if (!k || RESERVED_KEYS.has(k)) return -1;
    return this.artists.findIndex((a, i) => a.name && a.name.trim() && artistKey(a, i) === k);
  }

  label() {
    if (this.state === 'loop') return 'loop';
    if (this.state === 'title') return 'título (T para comenzar)';
    if (this.state === 'artist') return `artista: ${this.artists[this.artistIdx]?.name || ''} (tecla ${artistKey(this.artists[this.artistIdx], this.artistIdx).toUpperCase()})`;
    if (this.state === 'flat') return 'cierre: logo de FLAT (glitch cada 4 s)';
    return `${this.mode} · ${this.recording ? 'grabando' : 'detenido'}`;
  }

  /** S: graba / deja de grabar (en el nombre del artista no empieza sola). */
  toggleRecord() {
    if (this.recording) this.stop();
    else this.start(...this.nextRecording());
  }

  /**
   * Animación de cada artista (se alternan): 1 clásica (muro de texto + transcripción + dibujos calados) ·
   * 2 muro (palabras de muchos tamaños + un dibujo por oración) · 3 cruce (palabras horizontales y verticales,
   * como un crucigrama) · 4 constelación (palabras unidas por líneas + un dibujo por oración). 5, 8 y 9 repiten.
   * Cada artista puede fijar la suya en el panel C.
   */
  artistAnim(n) {
    return resolveAnim(this.artists[n - 1], n - 1);
  }

  /** Qué arranca S (o la voz): en la placa del artista, su animación; si no, lo que había. */
  nextRecording() {
    if (this.state === 'artist') {
      const anim = this.artistAnim(this.artistIdx + 1);
      return anim === 'clasica' ? ['poema', { dissolve: true }] : ['muro', { dissolve: true, variante: anim }];
    }
    return [this.state === 'perform' ? this.mode : 'poema', { variante: this.variant }];
  }

  /** Detener la grabación (tecla S o P): la composición queda en pantalla; S reanuda. */
  stop() {
    if (!this.recording) return;
    this._setRecording(false);
    this.field.cursorEnabled = false;
    this.field.setSpeaking(false);
    this.notify('detenido');
  }

  // ── loop ─────────────────────────────────────────────────────────────────
  goLoop(fromIndex = -1) {
    this._setRecording(false);
    cancel(this.loopTimer);
    const f = this.field;
    f.wallFx = false;
    f.sparseMode = false;
    f.artistWall = false;
    f.flowMode = null;
    f.backdropOnlyShape = false;
    f.clearScene();
    f.resetCorpus(this._loopCorpus());
    f.cursorEnabled = false;
    f.setSceneDensity(0.06);
    f.setPalette(this.basePalette());
    f.setPhysics({ modo: 'lluvia_text_rain', intensidad: 0.3, velocidad: 0.35, turbulencia: 0.15, densidad: 0.4 });
    this.state = 'loop';
    this.loopIndex = fromIndex;
    if (!this.telonLoop) f.setSceneDensity(0); // con el fondo orbital, sin lluvia de letras
    this.notify('LOOP');
    this._nextLoop();
  }

  /** Texto del telón antes de la lectura: títulos del loop + FLAT + la curaduría (no los nombres de las categorías). */
  _loopCorpus() {
    const words = (this.settings.loop || []).filter((s) => s.tipo === 'texto').map((s) => s.letras || s.contenido || '');
    words.push('FLAT');
    const cur = String(this.settings.curaduria || '').replace(/\s+/g, ' ').trim().slice(0, 500);
    if (cur) words.push(cur);
    return words.filter(Boolean).join('  ') || TITULO;
  }

  _loopSteps() {
    return (this.settings.loop || []).filter((s) => s && (s.contenido || s.tipo === 'logos'));
  }

  /**
   * → / ←: alternan FLAT ↔ título (desde cualquier otro paso o estado, vuelven a FLAT: el loop empieza de nuevo).
   * Los grupos de logos pasan sólo en el loop automático, después del título.
   */
  step(dir = 1) {
    const steps = this._loopSteps();
    const flat = steps.findIndex((s) => s.tipo === 'logos' && /flat/i.test(s.carpeta || ''));
    const title = steps.findIndex((s) => s.tipo === 'texto');
    const onFlat = this.state === 'loop' && this.loopIndex === flat;
    const target = onFlat && title >= 0 ? title : Math.max(0, flat);
    if (this.state !== 'loop') {
      this.goLoop(target - 1);
      return;
    }
    this.loopIndex = target - 1;
    this._nextLoop();
  }

  async _nextLoop() {
    cancel(this.loopTimer);
    if (this.state !== 'loop') return;
    const steps = this._loopSteps();
    if (!steps.length) return;
    this.loopIndex = (this.loopIndex + 1) % steps.length;
    const step = steps[this.loopIndex];
    const token = ++this.loopToken;
    let secs = Math.min(600, Math.max(2, +step.duracion || 10));
    try {
      const custom = await this._playStep(step, token);
      if (custom === -1) {
        // carpeta vacía: saltar sin dejar la pared en negro (si todo está vacío, esperar un poco)
        this.emptySkips = (this.emptySkips || 0) + 1;
        secs = this.emptySkips >= steps.length ? 4 : 0.05;
      } else {
        this.emptySkips = 0;
        if (Number.isFinite(custom) && custom > 0) secs = custom; // p. ej. varias páginas de logos
      }
    } catch (e) {
      console.warn('[loop]', e);
    }
    if (token !== this.loopToken || this.state !== 'loop') return;
    this.loopTimer = later(() => this._nextLoop(), secs * 1000);
  }

  async _playStep(step, token) {
    const f = this.field;
    this._hideImage(step.tipo === 'logos'); // entre grupos de logos: glitch de logo a logo, sin pasar por negro
    f.clearTitle();
    if (step.tipo === 'logos') {
      f.setBackdrop(this.telonLoop && !!step.fondo); // fondo: el muro de palabras rodea al logo
      f.setBackdropHoles([]);
      const total = await this._playLogos(step, token);
      if (total === null && step.si_vacia === 'texto' && token === this.loopToken) {
        this.stage.hide();
        f.releaseFigure(true);
        f.setBackdrop(this.telonLoop);
        f.showTitle(step.alt || 'FLAT', { maxSize: 0.2 });
        return;
      }
      return total === null ? -1 : total; // -1: carpeta vacía → saltar
    }
    this.stage.hide();
    f.setBackdrop(this.telonLoop);
    f.setBackdropHoles([]);
    let kind = step.tipo === 'imagen' ? 'imagen' : 'texto';
    let content = String(step.contenido || '');
    let img = null;
    if (kind === 'imagen') {
      try {
        img = await loadImage(content);
      } catch (e) {
        console.warn('[loop]', e.message, '→ uso el texto alternativo');
        kind = 'texto';
        content = step.alt || step.letras || content.split('/').pop().replace(/\.[a-z0-9]+$/i, '').toUpperCase();
      }
    }
    if (token !== this.loopToken) return;
    const letras = step.letras || (kind === 'texto' ? content : this._loopCorpus());
    const dir = { modo_visual: 'concreto', relleno: 'ambos', tipografia: 'mixta', verso: letras, permanente: true, figura: content.slice(0, 40) };

    if (kind === 'imagen' && step.render === 'imagen') {
      f.releaseFigure(true);
      this._showImage(img.src);
      return;
    }
    // título con imagen propia (p. ej. la portada de Vértice): el nombre sigue sirviendo para el telón y los avisos,
    // pero en la pared va el diseño
    if (kind === 'texto' && step.imagen) {
      f.releaseFigure(true);
      this._showImage(step.imagen, true);
      return;
    }
    if (kind === 'texto' && step.render === 'solido') {
      f.releaseFigure(true);
      await this._showSolidTitle(content);
      return;
    }
    if (kind === 'texto' && step.render === 'titulo') {
      f.releaseFigure(true);
      f.showTitle(content);
      return;
    }
    // un título largo se parte en renglones según la proporción de la pantalla (que se lea grande)
    const fig = kind === 'imagen' ? sampleImage(img, { interiorTarget: this.interiorTarget }) : sampleText(content, { interiorTarget: this.interiorTarget, aspect: f.focus.w / f.H });
    if (fig) f.formFigure(fig, dir);
    else if (kind === 'imagen') this._showImage(img.src); // logo inutilizable como máscara: mostrarlo tal cual
    else f.showTitle(content);
  }

  // ── logos ────────────────────────────────────────────────────────────────
  async _playLogos(step, token) {
    const srcs = [];
    if (step.carpeta && this.fetchLogos) {
      try {
        srcs.push(...(await this.fetchLogos(step.carpeta)));
      } catch (e) {
        console.warn('[logos]', e.message);
      }
    }
    srcs.push(...(step.imagenes || []).filter(Boolean));
    const loaded = await Promise.allSettled(srcs.map((src) => loadImage(src)));
    if (token !== this.loopToken) return 0;
    const mono = step.monocromo !== false;
    const logos = [];
    loaded.forEach((r, i) => {
      if (r.status !== 'fulfilled') return;
      const key = `${mono ? 'm' : 'c'}|${srcs[i].length}|${srcs[i].slice(0, 80)}|${srcs[i].slice(-80)}`;
      if (!this.logoCache.has(key)) this.logoCache.set(key, processLogo(r.value, { monocromo: mono }));
      logos.push(this.logoCache.get(key));
    });
    if (!logos.length) return null;
    // de a uno: cada logo es su propia «página»; si no, grilla adaptativa paginada
    const pages = step.de_a_uno ? logos.map((l) => [l]) : paginate(logos, +step.por_pagina || 8);
    const per = Math.min(600, Math.max(2, +step.duracion || 8));
    pages.forEach((page, p) => {
      const t = later(() => token === this.loopToken && this._showLogoPage(page, step), p * per * 1000);
      this.pageTimers.push(t);
    });
    return per * pages.length;
  }

  _showLogoPage(page, step) {
    const f = this.field;
    if (step.render === 'letras') {
      this.stage.hide();
      const fig = sampleImage(composeLogos(page), { interiorTarget: this.interiorTarget });
      if (fig) {
        f.formFigure(fig, { modo_visual: 'concreto', relleno: 'volumen', tipografia: 'mono', verso: step.letras || step.alt || 'LOGOS', permanente: true, figura: 'logos' });
        return;
      }
    }
    f.releaseFigure(true);
    if (step.fondo && page.length) {
      // logo chico al centro y un hueco negro en el muro a su medida (con aire alrededor)
      const area = { w: 0.42, h: 0.4 }; // fracción de la pared de frente
      const a = page[0].width / page[0].height;
      const w = Math.min(f.focus.w * area.w, f.H * area.h * a), h = w / a;
      const pad = f.H * 0.05, cx = f.focus.cx;
      f.setBackdropHoles([{ x0: cx - w / 2 - pad, x1: cx + w / 2 + pad, y0: -h / 2 - pad, y1: h / 2 + pad }]);
      this.stage.show(page, { area });
      return;
    }
    this.stage.show(page, { tarjeta: this._tarjeta(step) }); // glitch entre el logo anterior y éste
  }

  /** Imagen en la pared de frente. `pleno`: ocupa todo el alto y el ancho de la pared (la portada del título). */
  _showImage(src, pleno = false) {
    this.overlayImg.src = src;
    this.overlay.classList.toggle('pleno', pleno);
    this.overlay.classList.add('on');
  }

  /** Título del loop en sólido, con la tipografía de FLAT, en la pared de frente (entra con glitch). */
  async _showSolidTitle(text) {
    const f = this.field;
    const area = { w: 0.86, h: 0.5 };
    const txt = String(text || '').trim();
    if (!txt) return;
    if (!(this.titleStage.visible && this.solidText === txt)) {
      // (si ya está, queda fijo: sólo se rehace el hueco del telón)
      try {
        await document.fonts.load('700 100px "Geist Mono"');
      } catch {
        /* sin la fuente empaquetada: la del sistema */
      }
      const cv = solidTitle(txt, { aspect: (f.focus.w * area.w) / (f.H * area.h), upper: this.settings.marca?.mayusculas !== false });
      this.solidText = txt;
      this.solidAspect = cv.width / cv.height;
      const e = this.estilo;
      const tarjeta = e.tarjeta ? { solo: true, etiqueta: e.etiqueta, acento: this.settings.marca?.acento || '#ccff00' } : null;
      this.titleStage.show([cv], { area, duration: 0.9, intensity: 1.2, tarjeta });
    }
    // el telón no pasa por debajo del título: un hueco negro a su medida (con aire)
    const a = this.solidAspect || 4;
    const w = Math.min(f.focus.w * area.w, f.H * area.h * a), h = w / a, pad = f.H * 0.04;
    f.setBackdropHoles([{ x0: f.focus.cx - w / 2 - pad, x1: f.focus.cx + w / 2 + pad, y0: -h / 2 - pad, y1: h / 2 + pad }]);
  }

  /** El título sólido se desarma: cada parte del sólido pasa a ser una letra que salta con glitch y cae. */
  _crumbleTitle() {
    const st = this.titleStage;
    if (!st.visible) return;
    const f = this.field;
    const W = st.canvas.width, H = st.canvas.height;
    const cellPx = Math.max(5, H * 0.017); // celdas chicas y letras encimadas: de cerca son letras, de lejos el sólido
    const cells = st.crumble({ cell: cellPx, secs: 1.7 });
    const text = this.solidText;
    this.solidText = '';
    const k = f.H / H;
    const world = cells
      .filter((c) => c.letter)
      .map((c) => ({ x: ((c.x + c.s / 2) / W - 0.5) * f.W, y: (0.5 - (c.y + c.s / 2) / H) * f.H, s: c.s * k, at: c.at }));
    // después de lo que limpie la escena siguiente (clearScene, etc.): las letras son de la transición
    queueMicrotask(() => f.crumbleCells(world, text));
  }

  /** La placa en imagen de una tecla de artista: toda la pared de frente; se arma con letras que llegan volando. */
  async _showPlaca(a, tok) {
    const f = this.field;
    let img = null;
    try {
      img = await loadImage(a.imagen);
    } catch (e) {
      console.warn('[placa]', a.imagen, e.message);
    }
    if (tok !== this.loopToken || this.state !== 'artist') return;
    if (!img) {
      this._crumblePlaca(); // (si venía de otra placa)
      f.showTitle(a.name); // sin la imagen: el nombre, como siempre
      return;
    }
    // un poco más chica que la pared (como las tarjetas del loop): alrededor se ve el fondo de partículas
    const st = this.placaStage, area = { w: PLACA_AREA, h: PLACA_AREA, gap: 0 };
    const ar = img.width / img.height, pw = Math.min(f.focus.w * PLACA_AREA, f.H * PLACA_AREA * ar), ph = pw / ar, pad = f.H * 0.03;
    f.setBackdropHoles([{ x0: f.focus.cx - pw / 2 - pad, x1: f.focus.cx + pw / 2 + pad, y0: -ph / 2 - pad, y1: ph / 2 + pad }]);
    this.placaText = a.name;
    if (st.visible) {
      st.show([img], { area, duration: 0.8, intensity: 1.2 }); // de placa a placa: glitch
      return;
    }
    const W = st.canvas.width, H = st.canvas.height, k = f.H / H;
    const cells = st.assemble([img], { area, cell: Math.max(6, H * 0.03), secs: 1.5, lead: 1.1 });
    const world = cells.filter((c) => c.letter).map((c) => ({ x: ((c.x + c.s / 2) / W - 0.5) * f.W, y: (0.5 - (c.y + c.s / 2) / H) * f.H, s: c.s * k, at: c.at }));
    f.assembleCells(world, a.name);
  }

  /**
   * Placa de una tecla, como el loop: la placa, después un grupo de logos, otra vez la placa, el grupo siguiente…
   * (fases pares = placa, impares = logos). Sigue hasta que arranca la lectura (S o la voz) u otra tecla.
   */
  _placaCiclo(fase) {
    cancel(this.loopTimer);
    if (this.state !== 'artist') return;
    const a = this.artists[this.artistIdx];
    const imagen = String(a?.imagen || '').trim();
    if (!imagen) return;
    const tok = this.loopToken;
    this.placaFase = fase;
    const grupos = this._loopSteps().filter((st) => st.tipo === 'logos');
    const sigue = (secs, salto = 1) => {
      if (tok !== this.loopToken || this.state !== 'artist' || this.placaFase !== fase) return;
      this.loopTimer = later(() => this._placaCiclo(fase + salto), secs * 1000);
    };
    if (fase % 2 === 0 || !grupos.length) {
      if (fase > 0) {
        this._hideImage(false, false, true); // los logos se van con glitch y la placa se vuelve a armar
        this.field.setBackdrop(this.telonLoop);
      }
      this.placaVacios = 0;
      this._showPlaca({ ...a, imagen }, tok);
      sigue(PLACA_SEGS);
      return;
    }
    const step = grupos[((fase - 1) / 2) % grupos.length];
    this._playStep(step, tok)
      .then((t) => {
        if (t !== -1) {
          this.placaVacios = 0;
          return sigue(Number.isFinite(t) && t > 0 ? t : Math.min(600, Math.max(2, +step.duracion || 8)));
        }
        // carpeta vacía: el grupo siguiente (si están todas vacías, vuelve la placa)
        this.placaVacios = (this.placaVacios || 0) + 1;
        sigue(0.05, this.placaVacios < grupos.length ? 2 : 1);
      })
      .catch((e) => {
        console.warn('[placa→logos]', e);
        sigue(2);
      });
  }

  /** El espectador por internet se pone en la misma fase placa/logos que la pared. */
  placaSync(fase) {
    if (this.state !== 'artist' || !Number.isInteger(fase) || fase === this.placaFase) return;
    this.loopToken++; // lo que quedaba en camino de la fase anterior (logos por llegar) no se muestra
    this._placaCiclo(fase);
  }

  /** La placa se desarma: las partes con luz se vuelven letras que saltan con glitch y caen. */
  _crumblePlaca() {
    const st = this.placaStage;
    if (!st.visible) return;
    const f = this.field;
    const W = st.canvas.width, H = st.canvas.height, k = f.H / H;
    const cells = st.crumble({ cell: Math.max(6, H * 0.03), secs: 1.5, cover: 0.3, lum: true });
    const text = this.placaText;
    this.placaText = '';
    const world = cells.filter((c) => c.letter).map((c) => ({ x: ((c.x + c.s / 2) / W - 0.5) * f.W, y: (0.5 - (c.y + c.s / 2) / H) * f.H, s: c.s * k, at: c.at }));
    queueMicrotask(() => f.crumbleCells(world, text)); // después de lo que limpie la escena siguiente
    return true;
  }

  _hideImage(keepStage = false, keepTitle = false, keepPlaca = false) {
    if (!keepTitle) this._crumbleTitle();
    if (!keepPlaca) this._crumblePlaca();
    this._hideCorner();
    cancel(this.flatTimer);
    this.flatTimer = 0;
    this.overlay.classList.remove('on');
    if (!keepStage) this.stage.hide();
    this.pageTimers.forEach(cancel);
    this.pageTimers = [];
  }

  // ── cierre: tecla Z ──────────────────────────────────────────────────────
  /** Todo se desarma (las letras caen) y queda el logo de FLAT; cada 4 s se rompe con glitch y se vuelve a armar. */
  async goFlatFinal() {
    this._setRecording(false);
    cancel(this.loopTimer);
    const token = ++this.loopToken;
    this._hideImage(true);
    const f = this.field;
    f.wallFx = false;
    f.sparseMode = false;
    f.artistWall = false;
    f.flowMode = null;
    f.backdropOnlyShape = false;
    f.clearSparse();
    f.clearFlow(); // partitura / sedimento: se rompen
    f.clearWords(); // muro y palabras sueltas: caen con el resto
    f.cursorEnabled = false;
    f.releaseFigure(true);
    f.clearTitle();
    f.setShape(null);
    f.setBackdropHoles([]);
    f.setBackdrop(false); // el muro se suelta: las letras caen y se apilan
    f.setSceneDensity(0.03);
    f.onTransition?.(0.9);
    this.state = 'flat';
    this.notify('FLAT');
    const step = this._loopSteps().find((st) => st.tipo === 'logos' && /flat/i.test(st.carpeta || '')) || { carpeta: 'logos/flat', monocromo: true };
    let logo = null;
    try {
      const srcs = this.fetchLogos ? await this.fetchLogos(step.carpeta) : [];
      if (srcs.length) logo = processLogo(await loadImage(srcs[0]), { monocromo: step.monocromo !== false });
    } catch (e) {
      console.warn('[flat]', e.message);
    }
    if (token !== this.loopToken || this.state !== 'flat') return;
    if (!logo) {
      f.showTitle(step.alt || 'FLAT', { maxSize: 0.2 }); // sin PNG: la palabra
      return;
    }
    const area = { w: 0.5, h: 0.46 };
    later(() => token === this.loopToken && this.stage.show([logo], { area, duration: 1.1, intensity: 1.3 }), 900);
    this.flatTimer = every(() => {
      if (token !== this.loopToken || this.state !== 'flat') return cancel(this.flatTimer);
      this.stage.hide({ duration: 0.45 }); // se rompe
      f.onTransition?.(0.8);
      later(() => token === this.loopToken && this.state === 'flat' && this.stage.show([logo], { area, duration: 0.9, intensity: 1.4 }), 550); // y se vuelve a armar
    }, 4000);
  }

  // ── título ───────────────────────────────────────────────────────────────
  /** La placa del título del loop queda fija (sin una segunda placa igual) hasta T. */
  _holdTitle(name) {
    cancel(this.loopTimer);
    this.loopToken++;
    for (const t of this.pageTimers) cancel(t);
    this.pageTimers = [];
    this.state = 'title';
    this.notify(`${name} — T para comenzar`);
  }

  goTitle() {
    this._setRecording(false);
    cancel(this.loopTimer);
    this.loopToken++;
    const txt = this._loopSteps().find((s) => s.tipo === 'texto');
    const name = (txt && txt.contenido) || TITULO;
    const solid = txt?.render === 'solido';
    this._hideImage(false, solid && this.titleStage.visible && this.solidText === name.trim()); // el mismo título: queda
    const f = this.field;
    f.wallFx = false;
    f.sparseMode = false;
    f.artistWall = false;
    f.flowMode = null;
    f.backdropOnlyShape = false;
    f.clearScene();
    f.resetCorpus(this._loopCorpus());
    f.cursorEnabled = false;
    f.setSceneDensity(this.telonLoop ? 0.06 : 0);
    f.setPalette(this.basePalette());
    f.setPhysics({ modo: 'lluvia_text_rain', intensidad: 0.3, velocidad: 0.35, turbulencia: 0.15, densidad: 0.4 });
    f.setBackdrop(this.telonLoop);
    if (txt?.imagen) this._showImage(txt.imagen, true);
    else if (solid) this._showSolidTitle(name);
    else f.showTitle(name);
    this.state = 'title';
    this.notify(`${name} — T para comenzar`);
  }

  // ── artista ──────────────────────────────────────────────────────────────
  goArtist(n) {
    const a = this.artists[n - 1];
    if (!a?.name?.trim()) {
      this.notify(`No hay artista ${n} (configúralo con C)`, true);
      return false;
    }
    this._setRecording(false);
    cancel(this.loopTimer);
    const tok = ++this.loopToken;
    this.placaFase = null;
    const placa = String(a.imagen || '').trim();
    this._hideImage(false, false, !!placa); // de placa a placa no se desarma: pasa con glitch
    const f = this.field;
    f.clearScene();
    f.resetCorpus(a.name);
    f.cursorEnabled = false;
    f.setSceneDensity(placa && !this.telonLoop ? 0 : 0.06);
    f.setPalette(this.basePalette());
    f.setPhysics({ modo: 'lluvia_text_rain', intensidad: 0.3, velocidad: 0.35, turbulencia: 0.15, densidad: 0.4 });
    f.setBackdrop(placa ? this.telonLoop : true); // con placa: el fondo del loop (partículas), como en el loop
    if (!placa) f.showTitle(a.name);
    f.sparseMode = false;
    f.artistWall = false;
    f.flowMode = null;
    f.backdropOnlyShape = false;
    f.wallFx = true; // en el muro del artista aparecen palabras grandes en grilla
    this.state = 'artist';
    this.artistIdx = n - 1;
    this.artistAt = performance.now();
    if (placa) this._placaCiclo(0);
    // 3 s de gracia: el audio previo (presentación, aplausos) no entra a la transcripción
    later(() => tok === this.loopToken && this.state === 'artist' && this.onPrerollReset?.(), 3000);
    this.notify(`${artistKey(a, n - 1).toUpperCase()} · ${a.name} — S para comenzar`);
    return true;
  }

  // ── grabación ────────────────────────────────────────────────────────────
  start(mode = 'poema', { dissolve = false, variante = null } = {}) {
    const fromArtist = this.state === 'artist';
    const v = mode === 'muro' ? variante || 'muro' : null;
    cancel(this.loopTimer);
    this.loopToken++;
    const habia = this.placaStage.visible || this.titleStage.visible; // se desarma: los logos del 0 entran después
    this._hideImage();
    const f = this.field;
    f.setBackdropHoles([]); // el hueco del logo (paso FLAT) no sigue en la performance
    if (this.state !== 'perform') {
      // desde el loop o el nombre: el título se disuelve y su nombre queda en el corpus
      f.releaseFigure(true);
      if (dissolve) f.dissolveTitle(2.6); // la persona empezó a hablar: el nombre se borra de a poco
      else f.clearTitle();
    }
    // lo de la escena anterior no queda congelado en pantalla (p. ej. la partitura al pasar a 0 o a T)
    const nextFlow = v === 'sedimento' || v === 'partitura' ? v : null;
    if (f.flowMode !== nextFlow) f.clearFlow();
    const sameMode = this.state === 'perform' && this.mode === mode && this.variant === v;
    if (!sameMode && mode !== 'muro') f.clearSparse(); // (el muro ya limpia todo al arrancar)
    f.sparseMode = mode === 'pocas' || v === 'constelacion';
    const cero = { ...DEFAULT_SETTINGS.cero, ...(this.settings.cero || {}) };
    f.sparseMax = mode === 'pocas' ? Math.round(clampN(+cero.palabras, 2, 80, 12)) : 14;
    f.sparseCfg = mode === 'pocas' ? { lineas: cero.lineas, vida: clampN(+cero.vida, 2, 120, 13), tamanos: cero.tamanos, aparecen: clampN(+cero.aparecen, 5, 100, 100), reparto: Array.isArray(cero.reparto) ? cero.reparto : null } : { lineas: 'figura', vida: 13, tamanos: 'media', aparecen: 100, reparto: null };
    f.sparseKeep = 0; // tecla 0: pocas palabras que viven unos segundos y se rompen (sin acumular párrafos)
    f.artistWall = v === 'muro' || v === 'cruce';
    f.flowMode = v === 'sedimento' || v === 'partitura' ? v : null;
    f.artistCross = v === 'cruce';
    f.backdropOnlyShape = mode === 'muro';
    f.wallFx = mode === 'poema' || mode === 'palabras';
    if (mode === 'pocas') {
      // sólo la transcripción: se borra todo y quedan pocas palabras que arman figuras entre ellas
      f.releaseFigure(true);
      f.clearTitle();
      f.setShape(null);
      f.clearWords();
      f.wipe(); // el muro y la lluvia se apagan en su lugar (sin polvo que cae)
      f.wordsToBackdrop = false;
      f.cursorEnabled = false;
      f.setPhysics({ modo: 'lluvia_text_rain', intensidad: 0.15, velocidad: 0.3, turbulencia: 0.1, densidad: 0.3 });
      f.onTransition?.(0.9);
    } else if (mode === 'muro') {
      // placa del artista hablando: se borra toda la placa; las palabras dichas aparecen en muchos tamaños y
      // cada oración trae su dibujo (hecho con lo dicho)
      if (this.state !== 'perform' || dissolve) f.dissolveBackdrop(2.6);
      f.setShape(null);
      f.clearWords();
      f.clearSparse();
      f.clearFlow();
      f.setBackdrop(true); // el telón queda para los dibujos (sólo se ve donde está la figura)
      f.wordsToBackdrop = false;
      f.cursorEnabled = false;
      f.setSceneDensity(0);
      f.setPhysics({ modo: 'lluvia_text_rain', intensidad: 0.2, velocidad: 0.3, turbulencia: 0.1, densidad: 0.3 });
    } else if (mode === 'palabras') {
      f.releaseFigure(true);
      f.setBackdrop(true); // lo dicho se escribe en el muro; las ilustraciones se calan en él
      f.wordsToBackdrop = true;
      f.cursorEnabled = false;
      f.setSceneDensity(0.05);
      f.setPhysics({ modo: 'lluvia_text_rain', intensidad: 0.25, velocidad: 0.3, turbulencia: 0.1, densidad: 0.4 });
    } else {
      f.clearWords();
      f.setBackdrop(true);
      f.wordsToBackdrop = false;
      f.cursorEnabled = true;
      f.setSceneDensity(0.18);
      f.setPhysics({ modo: 'lluvia_text_rain', intensidad: 0.5, velocidad: 0.45, turbulencia: 0.2, densidad: 0.6 });
    }
    this.state = 'perform';
    this.mode = mode;
    this.variant = v;
    if (mode === 'pocas') this._showCorner(habia ? 1300 : 0);
    // al poner el número del artista, los primeros 3 s no se transcribe nada (presentación, aplausos)
    const wait = fromArtist && this.artistAt ? 3000 - (performance.now() - this.artistAt) : 0;
    if (wait > 0) {
      const tok = ++this.recToken;
      this.recording = false;
      later(() => tok === this.recToken && this.state === 'perform' && this._setRecording(true), wait);
    } else this._setRecording(true);
    this.notify(`● GRABANDO · ${{ palabras: 'palabras', pocas: 'pocas palabras', muro: 'artista' }[mode] || 'poema'}`);
  }

  /** 0: se borra todo y queda sólo la transcripción, con pocas palabras (graba). */
  goSparse() {
    this.start('pocas');
  }

  /** T: modo palabras grabando (desde el título o en cualquier momento). */
  startWords() {
    if (this.state === 'perform' && this.mode === 'palabras' && this.recording) return;
    this.start('palabras');
  }

  _setRecording(on) {
    if (!on) this.recToken = (this.recToken || 0) + 1; // cancela un arranque demorado
    this.recording = on;
    this.onSession({ recording: on, mode: this.mode });
  }

  /** Reenvía el estado al backend tras una reconexión. */
  resync() {
    this.onSession({ recording: this.recording, mode: this.mode });
  }
}
