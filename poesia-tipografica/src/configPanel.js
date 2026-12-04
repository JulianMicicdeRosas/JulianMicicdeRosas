// ─────────────────────────────────────────────────────────────────────────────
//  configPanel.js — Panel de operador (tecla C).
//  Atajos · micrófono con vúmetro · artistas numerados · loop · prompt estético.
//  Se guarda solo (en el backend → settings.local.json, y en este navegador).
// ─────────────────────────────────────────────────────────────────────────────

import { formatFromUrl, formatLabel, formatWidth, parseFranjas, physicalWalls } from './frame.js';
import { artistKey, resolveAnim, RESERVED_KEYS, PRESENTACIONES, presentationTitle, presentationKey, tituloDeGrupo } from './show.js';

const SHORTCUTS = [
  ['C', 'abrir / cerrar este panel'],
  ['→ / ←', 'loop: alterna FLAT ↔ título del ciclo (desde otro paso vuelve a FLAT). Los logos pasan solos en el loop automático'],
  ['T', 'desde el título (o cuando sea): empieza a grabar en modo palabras, hasta elegir artista'],
  ['tecla del artista', 'la que tiene cada uno en «Artistas» (por defecto 1 … 9): su placa; cuando empieza a hablar el nombre se borra y arranca la animación (o con S)'],
  ['0', 'sólo transcripción: se borra todo; pocas palabras que arman figuras entre ellas y se rompen con glitch'],
  ['Z', 'cierre: todo se desarma y queda el logo de FLAT, que cada 4 s se rompe con glitch y se vuelve a armar'],
  ['S', 'grabar / dejar de grabar (el poema dibuja; lo dibujado queda en pantalla)'],
  ['P', 'detener la grabación (igual que S cuando está grabando)'],
  ['L', 'volver al loop (deja de grabar)'],
  ['F', 'pantalla completa'],
  ['D', 'panel técnico / simulación sin micrófono'],
];

export const CADENCE_PRESETS = {
  verso: { min_s: 0, palabras: 1, pausa_s: 0, max_s: 0 },
  estrofa: { min_s: 14, palabras: 10, pausa_s: 1.8, max_s: 45 },
  contemplativa: { min_s: 25, palabras: 20, pausa_s: 2.5, max_s: 70 },
};

const ANIM_NAMES = { clasica: 'clásica', muro: 'muro', cruce: 'cruce', constelacion: 'constelación', sedimento: 'sedimento', partitura: 'partitura' };

import { particulas, VERDES, MANUAL, GAMAS } from './particulas.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// paleta del manual de marca FLAT (acento, color de las partículas)
const MARCA_COLORES = [['#ff9898', 'Rosa'], ['#9999ff', 'Ciclo Refracción'], ['#3333cb', 'Cinema Liminal'], ['#cccccc', 'Talleres y charlas'], ['#9900cc', 'Espacio Inmersivo'], ['#30d618', 'Blockchain'], ['#0074ff', 'Hackatón'], ['#ccff00', 'Conexión Sonora'], ['#e6005c', 'Exposición'], ['#8ecddd', 'Órbita Performer']];

export class ConfigPanel {
  constructor({ getSettings, onChange, onDevice, onChannel, onChannel2, onSetRec, onShowPrompt, requestDevices, onScanLogos, onSaveKey, onRecord, onStop, onPreviewStyle, defaultPrompt }) {
    this.onPreviewStyle = onPreviewStyle;
    this.onOpenFolder = arguments[0].onOpenFolder;
    this.onTestGrid = arguments[0].onTestGrid;
    this.onRecord = onRecord;
    this.onStop = onStop;
    this.onSaveKey = onSaveKey;
    this.onScanLogos = onScanLogos;
    this.getSettings = getSettings;
    this.onChange = onChange;
    this.onDevice = onDevice;
    this.onChannel = onChannel;
    this.onSetRec = onSetRec;
    this.onCronograma = arguments[0].onCronograma;
    this.onOpenPage = arguments[0].onOpenPage;
    this.onKey = arguments[0].onKey; // botonera «Escena»: una tecla del show
    this.remoto = !!arguments[0].remoto; // página de control por internet: sin lo que es sólo de la PC de la sala
    this.crono = null;
    this.onShowPrompt = onShowPrompt;
    this.requestDevices = requestDevices;
    this.defaultPrompt = defaultPrompt || '';
    this.devices = [];
    this.currentDevice = '';
    this.peak = 0;
    this.lastAudio = 0;
    this.backend = false;

    const el = document.createElement('div');
    el.id = 'config';
    if (this.remoto) el.classList.add('remoto');
    // simple: sólo el line-up del día (placas por turno y horario) y lo básico; «Ajustes ▸» muestra todo lo demás
    this.avanzado = false;
    try {
      this.avanzado = localStorage.getItem('panelC_avanzado') === '1';
    } catch {}
    el.classList.toggle('simple', !this.avanzado);
    this.lineup = {}; // carpeta de placas → placas.json (turno, horario, título, miniatura)
    this.activeKey = '';
    el.innerHTML = `
      <header><h1><span data-pres-title>FLAT</span> · operación</h1><span class="saved" data-saved></span><button data-act="avanzado" title="todo lo demás: cronograma, artistas, micrófono, imagen, logos…">Ajustes ▸</button><button data-act="close">Cerrar (C)</button></header>
      <section class="principal">
        <div class="state">Estado: <b data-state>—</b></div>
        <p class="hint warn" data-notice></p>
        <div class="escena" data-escena></div>
        <div class="row rec">
          <button data-act="record" class="rec-on">● Grabar (S)</button>
          <button data-act="stop" class="rec-off">■ Detener (P)</button>
        </div>
        <div class="particulas" data-part></div>
        <details class="atajos"><summary>Atajos de teclado</summary>
          <dl class="keys">${SHORTCUTS.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
        </details>
      </section>
      <section>
        <h2>Curaduría</h2>
        <p class="hint">Escribe con tus palabras de qué trata la muestra, qué buscas que se vea y qué no. El director de
        arte lo lee antes de cada verso y lo toma como guía principal. Se aplica al siguiente verso.</p>
        <textarea data-curaduria rows="7" spellcheck="true" placeholder="Ej.: El ciclo reúne charlas y talleres sobre arte, sonido y tecnología. Me interesa que las imágenes sean frágiles, a medio formar, como si la voz las sostuviera. Nada literal ni decorativo; preferir el cuerpo, la casa y el agua. Que el silencio también ocupe lugar."></textarea>
      </section>
      <section>
        <h2>Imágenes</h2>
        <div class="row"><label><input type="checkbox" data-dibujos> Dibujos con palabras: lo que se dice arma figuras en la pared (como en Umbral). Apagado: sólo las palabras</label></div>
        <label><input type="radio" name="imagenes" value="grilla" data-sopt="imagenes"> Grilla de texto: el LLM devuelve la figura como texto y se compone con las palabras dichas</label><br>
        <label><input type="radio" name="imagenes" value="llm" data-sopt="imagenes"> Caligrama: el LLM dibuja un trazado y las letras lo recorren</label><br>
        <label><input type="radio" name="imagenes" value="biblioteca" data-sopt="imagenes"> Curadas: biblioteca de 20 figuras (más rápido)</label>
        <div class="row">
          <span>Director de arte:</span>
          <select data-sopt="director">
            <option value="openai">OpenAI (rápido, misma clave)</option>
            <option value="ollama">Ollama (local, sin internet)</option>
            <option value="deepseek">DeepSeek (requiere su clave)</option>
          </select>
        </div>
        <div class="vu-info"><span>Última imagen</span><span data-last>—</span></div>
        <h2>Estilos de imagen (oscilan entre los activos)</h2>
        <div class="styles">
          <label><input type="checkbox" data-style="caligrama"> Caligrama + nube de puntos</label>
          <button data-act="preview" data-style-preview="caligrama">ver</button>
          <label><input type="checkbox" data-style="ascii"> ASCII de densidad (grilla mono)</label>
          <button data-act="preview" data-style-preview="ascii">ver</button>
          <label><input type="checkbox" data-style="glitch"> Glitch azaroso</label>
          <button data-act="preview" data-style-preview="glitch">ver</button>
          <label><input type="checkbox" data-style="marca"> Manual de marca FLAT</label>
          <button data-act="preview" data-style-preview="marca">ver</button>
        </div>
        <div class="row">
          <span>Quién elige el estilo:</span>
          <select data-estmodo>
            <option value="llm">el LLM, según la estrofa y la curaduría</option>
            <option value="azar">azar</option>
            <option value="secuencia">secuencia</option>
          </select>
        </div>
        <div class="slider"><span>Glitch ambiente</span><input type="range" min="0" max="1" step="0.01" data-opt="glitch_ambiente"><output></output></div>
        <div class="slider"><span>Filas del ASCII</span><input type="range" min="24" max="100" step="1" data-opt="ascii_filas"><output></output></div>
        <h2>Marca FLAT</h2>
        <div class="row brand">
          <label>base <input type="color" data-marca="base"></label>
          <label>secundario <input type="color" data-marca="secundario"></label>
          <label>acento <input type="color" data-marca="acento"></label>
          <label><input type="checkbox" data-marca="mayusculas"> MAYÚSCULAS</label>
        </div>
        <label><input type="checkbox" data-marca="global"> Aplicar la marca a todo (subtítulos, nombres, muro, figuras, colores)</label>
        <div class="row">
          <button data-act="brand-font">Cargar tipografía de marca…</button>
          <span class="unit" data-brand-font>—</span>
        </div>
        <div class="swatches" title="colores del manual FLAT: clic = acento">
          ${MARCA_COLORES
            .map(([c, n]) => `<button data-act="swatch" data-color="${c}" title="${n} ${c}" style="background:${c}"></button>`).join('')}
        </div>
        <p class="hint">Manual de marca FLAT: Geist Mono (títulos, nombres, muro, figuras) y Roboto (texto). Acento por
        defecto: lima (#ccff00), el de las placas del festival; el rosa es #ff9898. Clic en un color = acento.</p>
        <h2>Cadencia: cada cuánto una imagen nueva</h2>
        <div class="row">
          <select data-cad="preset">
            <option value="estrofa">Por estrofa (recomendado)</option>
            <option value="verso">Cada verso</option>
            <option value="contemplativa">Contemplativa</option>
            <option value="personalizada">Personalizada</option>
          </select>
        </div>
        <div class="cad">
          <label>mínimo entre imágenes <input data-cad="min_s" type="number" min="0" max="300" step="1"> s</label>
          <label>palabras para una imagen <input data-cad="palabras" type="number" min="1" max="200" step="1"></label>
          <label>pausa que cierra la estrofa <input data-cad="pausa_s" type="number" min="0" max="15" step="0.1"> s</label>
          <label>tope sin imagen <input data-cad="max_s" type="number" min="0" max="600" step="1"> s (0 = sin tope)</label>
        </div>
        <div class="vu-info"><span>Próxima imagen</span><span data-cadence>—</span></div>
        <p class="hint">Se juntan los versos hasta reunir esas palabras y una pausa de cierre; el LLM recibe la estrofa
        entera y hace una sola imagen. Nunca antes del mínimo entre imágenes; si se lee de corrido, la fuerza el tope
        (o el triple de palabras). Entre imágenes las letras siguen vivas con la física.</p>
        <p class="hint">Si las imágenes en vivo tardan demasiado (más de ~6 s), prueba OpenAI como director o pasa a «Curadas».
        Si el director falla, se usa el siguiente disponible y, al final, la biblioteca.</p>
      </section>
      <section>
        <h2>Muro de palabras (modo T)</h2>
        <div class="row">
          <select data-muro="tipo">
            <option value="grilla">Muro en grilla (monoespaciado, tamaños por módulo)</option>
            <option value="disperso">Palabras dispersas</option>
          </select>
          <label class="unit"><input type="checkbox" data-muro="mayusculas"> MAYÚSCULAS</label>
        </div>
        <div class="slider"><span>Filas del muro</span><input type="range" min="16" max="70" step="1" data-muro="filas"><output></output></div>
        <p class="hint">Cada palabra dicha ocupa 1, 2 o 3 módulos de alto (las palabras clave y las dichas con más voz,
        más grandes), siempre alineada a la grilla. Llena la pared en orden de lectura; al completarla reescribe desde arriba.</p>
      </section>
      <section data-solo-sala>
        <h2>Clave de OpenAI</h2>
        <div class="row">
          <input data-key type="password" placeholder="pega acá tu clave (sk-…)" autocomplete="off" spellcheck="false">
          <button data-act="save-key">Guardar clave</button>
        </div>
        <div class="vu-info"><span data-key-status>—</span></div>
        <p class="hint">Se guarda en el Llavero de la Mac (fuera de la carpeta del proyecto): actualizar o volver a
        descargar no la borra. Al guardarla, la transcripción se reconecta sola.</p>
      </section>
      <section data-solo-sala>
        <h2>Micrófono</h2>
        <div class="row">
          <select data-device><option value="">(micrófono por defecto del sistema)</option></select>
          <button data-act="devices">Actualizar lista</button>
        </div>
        <div class="row">
          <span>Entrada de la placa:</span>
          <select data-channel><option value="1">1</option></select>
          <span>+ segunda entrada:</span>
          <select data-channel2><option value="0">(ninguna)</option></select>
          <span class="hint" data-channel-hint></span>
        </div>
        <p class="hint">Dos micrófonos a la vez (p. ej. mic 1 y mic 2 de la Focusrite): elegí la segunda entrada y las
        dos se suman. Clic en una barra = primera entrada; <b>Shift + clic</b> = segunda (otra vez = la saca).</p>
        <p class="hint">Placa multicanal (Focusrite 18i20): se miden todas las entradas a la vez. Hablá al micrófono y
        hacé clic en la barra que se mueve: ésa es la entrada que va al show.</p>
        <div class="inputs" data-inputs></div>
        <div class="vu"><i data-vu></i><b data-peak></b></div>
        <div class="vu-info"><span data-db>—</span><span data-signal>—</span></div>
        <div class="vu-info"><span>Transcripción (OpenAI)</span><span data-openai>—</span></div>
        <div class="vu-info"><span>Web en vivo (página)</span><span data-difusion>—</span></div>
        <div class="row"><label><input type="checkbox" data-voz> Placa del artista: cuando la persona empieza a hablar, el nombre se borra y arranca la animación (sin apretar S)</label></div>
        <div class="row">
          <span>Nivel de voz para arrancar:</span>
          <input type="range" min="0.1" max="0.8" step="0.01" data-umbral-voz style="flex:1">
          <span data-umbral-val></span>
        </div>
        <p class="hint">Más alto = hace falta hablar más fuerte para que arranque (evita que lo dispare el ruido de la sala). Compará con la barra del micrófono.</p>
        <h2>Grabación de la sesión</h2>
        <div class="row"><label><input type="checkbox" data-rec-on checked> Grabar la sesión: el audio y todo lo que pasa en
        pantalla (teclas, palabras, dibujos, ajustes), para re-proyectarla igual otro día</label></div>
        <div class="row">
          <span>Carpeta:</span>
          <input data-rec-dir type="text" style="flex:1;min-width:220px" placeholder="(la de fábrica: Documentos/Ciclo FLAT/grabaciones)">
          <button data-act="rec-dir">Usar esta carpeta</button>
          <button data-act="open-rec">Abrir carpeta</button>
        </div>
        <p class="hint" data-recinfo>Grabación de la sesión: —</p>
        <p class="hint">Cada arranque del programa es una sesión nueva: una subcarpeta con fecha y hora (audio.wav,
        eventos.jsonl, ajustes.json y los logos). Para re-proyectar: <code>reproyectar.bat</code> (o
        <code>reproyectar_8400.bat</code> / <code>reproyectar_mac.command</code>). Cambiar de carpeta empieza una
        grabación nueva ahí, sin cortar el show. ~170 MB por hora de audio.</p>
        <p class="hint">Habla al micrófono: la barra debe moverse. Verde = señal, rojo = saturación. El micrófono lo abre el
        backend (server.py); si aparece «backend desconectado», arráncalo.</p>
      </section>
      <section>
        <h2>Tecla 0 · palabras</h2>
        <p class="hint">Cómo aparecen las palabras dichas en la tecla 0. Los cambios se ven enseguida.</p>
        <div class="slider"><span>Palabras que aparecen (%)</span><input type="range" min="5" max="100" step="5" data-cero="aparecen"><output></output></div>
        <div class="slider"><span>Palabras que quedan a la vez</span><input type="range" min="2" max="60" step="1" data-cero="palabras"><output></output></div>
        <div class="slider"><span>Segundos en pantalla</span><input type="range" min="3" max="90" step="1" data-cero="vida"><output></output></div>
        <div class="row">
          <span>Líneas que las unen:</span>
          <select data-cero="lineas">
            <option value="figura">sí, todas las de cada figura</option>
            <option value="oracion">sí, sólo las de la misma oración (se corta en cada punto)</option>
            <option value="no">no, sin líneas</option>
          </select>
        </div>
        <div class="row">
          <span>Tamaños:</span>
          <select data-cero="tamanos">
            <option value="iguales">todas iguales</option>
            <option value="poca">poca variación (1× y 2×)</option>
            <option value="media">variación media (1× a 3×)</option>
            <option value="mucha">mucha variación (1× a 5×)</option>
          </select>
        </div>
        <div class="row" style="margin-top:10px"><b>Reparto por pared (%)</b></div>
        <div data-reparto></div>
        <div class="row">
          <button data-act="reparto-parejo">Parejo según el ancho</button>
          <button data-act="reparto-auto">Como antes (automático)</button>
        </div>
        <p class="hint" data-reparto-info></p>
        <p class="hint">Cada palabra dura los segundos elegidos (±23 %) y se rompe con glitch; si se llega al máximo, se
        rompen las más viejas. Las palabras de enlace (de, la, y…) quedan chicas.</p>
        <p class="hint"><b>Palabras que aparecen</b>: de cada 100 palabras dichas, cuántas llegan a la pared. 100 = todas.
        Al bajar salen primero las de enlace (al 50 % no queda ninguna); por debajo de 50 % también se saltean
        palabras con peso, de forma pareja.</p>
      </section>
      <section>
        <h2>Brillo</h2>
        <div class="slider"><span>Fondo (telón y letras que caen)</span><input type="range" min="0" max="2" step="0.05" data-brillo="fondo"><output></output></div>
        <div class="slider"><span>Palabras, nombres y títulos</span><input type="range" min="0" max="2" step="0.05" data-brillo="palabras"><output></output></div>
        <div class="slider"><span>Logos, título sólido y dibujos</span><input type="range" min="0" max="2" step="0.05" data-brillo="cosas"><output></output></div>
        <p class="hint">1 = normal · 0 = apagado · 2 = el doble. Para todo junto: la nube de puntos tiene su intensidad
        en Estética.</p>
      </section>
      <section>
        <h2>Cronograma del día · flatfestival.org</h2>
        <p class="hint">El programa se fija qué día es y qué hay en el cronograma publicado en flatfestival.org (al
        arrancar y cada 30 min; sin internet usa la última copia). Propone una placa por lector de <b>Umbral</b> (y el
        desmontaje) o una por <b>charla / taller</b>. Lo que es en otra sala va sin tildar. «Usar» reemplaza la lista de
        Artistas y elige la presentación; después se puede corregir a mano.</p>
        <div class="row">
          <span>Día:</span><input type="date" data-crono-fecha>
          <button data-act="crono-hoy">Hoy</button><button data-act="crono-refresh">Volver a leer</button>
          <button data-act="acreditaciones" title="www.flatfestival.org/acreditaciones">Ver acreditaciones ↗</button>
        </div>
        <p class="hint" data-crono-info>Leyendo el cronograma…</p>
        <div data-crono></div>
      </section>
      <section>
        <h2>Artistas</h2>
        <p class="hint">Nombre del disertante y la tecla que muestra su placa: una letra o un número. Vacía = su número
        de orden (1 … 9). No se pueden usar C, D, F, S, P, T, L, Z ni 0 (son del show).</p>
        <div data-artists></div>
        <p class="hint warn" data-artists-msg></p>
        <button data-act="add-artist">+ Agregar artista</button>
      </section>
      <section>
        <h2>Loop</h2>
        <div class="row">
          <span>Presentación:</span>
          <select data-presentacion>${Object.entries(PRESENTACIONES).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join('')}</select>
        </div>
        <p class="hint">Qué título se escribe en el loop después del logo de FLAT (y el de la ventana y este panel).</p>
        <p class="hint">Cada paso: texto (p. ej. el título del ciclo) o imagen (ruta dentro de <code>public/</code>, p. ej.
        <code>loop/flat.png</code>, o subir archivo). «letras» = la figura se forma con letras; «imagen» = se muestra tal cual;
        «título» = texto compuesto en tipografía.</p>
        <div class="row">
          <button data-act="open-logos">Abrir carpeta de logos</button>
          <span class="unit" data-userdir>Documentos/Ciclo FLAT/logos</span>
        </div>
        <div data-loop></div>
        <button data-act="add-step">+ Agregar paso</button>
        <h2>Estética del loop</h2>
        <div class="row">
          <span>Fondo:</span>
          <select data-lest="fondo">
            <option value="orbital">Figuras de puntos, como en flatfestival.org</option>
            <option value="ambos">Figuras de puntos + telón de palabras</option>
            <option value="telon">Telón de palabras (como antes)</option>
          </select>
        </div>
        <div class="slider"><span>Tamaño de las figuras</span><input type="range" min="0.4" max="2" step="0.05" data-lest="tamano"><output></output></div>
        <p class="hint">El color y el contraste de las partículas están arriba de todo, en «Partículas».</p>
        <div class="row"><label><input type="checkbox" data-lest="tarjeta"> Tarjeta en los logos y el título (etiqueta FLAT, marco punteado, «ORGANIZA», «ACOMPAÑA»…)</label></div>
        <div class="row"><label><input type="checkbox" data-lest="grilla"> Grilla fina de fondo</label></div>
        <div class="row"><label><input type="checkbox" data-lest="bloques"> Bloques de color que saltan</label></div>
        <div class="row">
          <span>Etiqueta de abajo:</span>
          <input data-lest="etiqueta" maxlength="24" placeholder="MMAMM">
        </div>
        <div class="row">
          <span>Logos ocultos:</span>
          <input data-ocultos placeholder="grupo-huentala, otro-logo" title="parte del nombre del archivo, separados por coma">
        </div>
        <p class="hint">Logos ocultos: parte del nombre del archivo (p. ej. <code>grupo-huentala</code>), separados por coma. No salen
        en la sala ni en la página web, aunque el archivo siga en la carpeta.</p>
        <p class="hint">El color de los bloques y las etiquetas es el «acento» de la marca (arriba, en «Marca FLAT»). Para volver al loop
        anterior: fondo «Telón de palabras» y destildar tarjeta, grilla y bloques.</p>
      </section>
      <section>
        <h2>Página web (elzorroazul.studio/charlas-sys)</h2>
        <div class="row"><label><input type="checkbox" data-web="en_vivo"> Mostrar «● EN VIVO» cuando la sala transmite</label></div>
        <div class="row"><label><input type="checkbox" data-web="aviso"> Mostrar «La sala no está transmitiendo en este momento»</label></div>
        <div class="row"><label><input type="checkbox" data-web="boton"> Mostrar el botón de vista (sala completa / mi pantalla)</label></div>
        <p class="hint">Sólo cambia lo que ve quien mira la página web; la pared de la sala no muestra nada de esto.
        Mientras la sala no transmite, la página web muestra lo que se elige en la página de control
        (<code>charlas-sys/control</code>); si nadie eligió nada, el loop.</p>
      </section>
      <section data-solo-sala>
        <h2>Formato de salida</h2>
        <p class="hint">Tamaño del cuadro proyectado. Con un formato fijo la imagen se compone para esa proporción y se
        centra en la ventana (lo que sobra queda negro). Escribe otro como «ancho x alto»; con «@N» los primeros N px
        del ancho no se usan (un proyector apagado a la izquierda), p. ej. «13480x1080@1920». Con «/A,B,C» la salida son
        paredes contiguas de A, B y C px (p. ej. «8400x690/3175,1775,3450»): la de frente es la del medio (o la marcada con
        *); ahí van título, logos, nombres, verso y dibujos, y ninguna palabra se parte en una esquina.</p>
        <p class="hint" data-formato-url style="display:none"></p>
        <p class="hint" data-ventana></p>
        <div class="row">
          <select data-formato>
            <option value="8400x690/3175,1775,3450">8400 × 690 · tres paredes: oeste 3175 · norte 1775 (frente) · este 3450</option>
            <option value="1920x690">1920 × 690</option>
            <option value="1024x768">1024 × 768</option>
            <option value="1822x737">1822 × 737</option>
            <option value="13480x1080@1920">13480 × 1080 sin los primeros 1920 (se ven 11560 × 1080)</option>
            <option value="13480x1080">13480 × 1080 completo</option>
            <option value="1920x1080">1920 × 1080</option>
            <option value="pantalla">Pantalla completa</option>
            <option value="otro">Otro…</option>
          </select>
          <input data-formato-otro type="text" placeholder="ancho x alto" style="width:9em">
        </div>
      </section>
      <section data-solo-sala>
        <h2>Franjas negras (sin palabras)</h2>
        <p class="hint">Tramos del ancho donde <b>no aparece nada</b>: quedan en negro y las palabras, el verso, el
        título y los logos se acomodan en el resto. Arrastrar sobre la barra para marcar una franja (clic en una franja
        para sacarla), o escribirlas en px: «desde-hasta», separadas por coma (p. ej. «3175-4950, 8000-8400»). En la
        ventana de control cada franja se ve con un borde punteado; en la pared es negro liso.</p>
        <div data-franjas-bar style="position:relative;height:34px;background:#1b1a18;border:1px solid #3a3835;cursor:crosshair;user-select:none;touch-action:none;margin:6px 0"></div>
        <div class="row">
          <input data-franjas type="text" placeholder="sin franjas · p. ej. 3175-4950" style="flex:1;min-width:14em">
          <button data-act="franjas-clear">Sacar todas</button>
        </div>
        <p class="hint" data-franjas-info></p>
      </section>
      <section>
        <h2>Grilla de texto</h2>
        <p class="hint">La ilustración es texto: el modelo devuelve la imagen como arte ASCII de 48×26 con tonos
        (« .:-=+*#%@») y el telón la dibuja con las palabras dichas. <b>Positivo</b>: la figura hecha de letras sobre
        negro. <b>Negativo</b>: la figura es un hueco negro en el muro. Abajo, la parte estética del pedido (el formato
        técnico se agrega solo).</p>
        <div class="row">
          <span>Dibujo con letras:</span>
          <select data-sopt="dibujo_letras">
            <option value="hibrido">Híbrido legible: se leen las palabras; el tono elige punto, minúscula, mayúscula o negrita</option>
            <option value="rampa">Rampa ASCII: cada letra se elige por su tinta (más volumen; las palabras no se leen)</option>
            <option value="estructura">Estructura: bordes con / \\ | _ y rampa adentro</option>
            <option value="brillo">Sólo brillo (como antes): el texto corre y se enciende según el tono; usa los tratamientos</option>
          </select>
        </div>
        <div class="row">
          <span>Forma:</span>
          <select data-sopt="forma_grilla">
            <option value="llm">Dibujada por el LLM (elegir el formato abajo; de fábrica: imagen ASCII con tonos)</option>
            <option value="emoji">Silueta de emoji elegido por el LLM (más literal)</option>
            <option value="letras">Arte ASCII sólo con las letras transcriptas (la imagen es el texto)</option>
          </select>
        </div>
        <div class="row" data-preset-row>
          <span>Formato del dibujo:</span>
          <select data-sopt="grilla_preset"></select>
        </div>
        <p class="hint" data-preset-desc></p>
        <div class="row">
          <span>Tratamiento:</span>
          <select data-sopt="tratamiento">
            <option value="azar">Variado (cambia en cada imagen)</option>
            <option value="topografia">Topografía: curvas de nivel de la forma</option>
            <option value="trama">Trama: semitono granulado</option>
            <option value="erosion">Erosión: la forma se deshace y se dispersa</option>
            <option value="eco">Eco: repeticiones que se desvanecen</option>
            <option value="silueta">Silueta: la forma plena con sus grises</option>
            <option value="llm">Que lo elija el LLM según la estrofa</option>
          </select>
        </div>
        <div class="row">
          <span>Polaridad:</span>
          <select data-sopt="polaridad">
            <option value="alternar">Alternar positivo / negativo</option>
            <option value="positivo">Siempre positivo</option>
            <option value="negativo">Siempre negativo</option>
            <option value="llm">Que la elija el LLM según la estrofa</option>
          </select>
        </div>
        <textarea data-prompt-grilla spellcheck="false" rows="8"></textarea>
        <div class="row"><button data-act="reset-prompt-grilla">Restaurar por defecto</button></div>
        <div class="row">
          <input data-grid-text type="text" placeholder="Texto de prueba (ej.: la luna se moja en el agua quieta del patio)" style="flex:1">
          <button data-act="test-grid">Probar</button>
        </div>
        <pre data-grid-preview class="grid-preview"></pre>
        <div class="row"><button data-act="show-prompt">Ver el prompt exacto que se envía</button></div>
        <pre data-prompt-preview class="grid-preview prompt-preview"></pre>
      </section>
      <section>
        <h2>Reglas visuales (avanzado)</h2>
        <p class="hint">Reglas finas para el director (modos, físicas, paleta). Lo habitual es dejarlas como están y
        escribir arriba, en «Curaduría». El formato técnico se agrega solo.</p>
        <textarea data-prompt spellcheck="false" rows="10"></textarea>
        <div class="row"><button data-act="reset-prompt">Restaurar por defecto</button></div>
      </section>
      <section>
        <h2>Estética de las figuras</h2>
        <label><input type="checkbox" data-opt="pointcloud"> Nube de puntos (estilo pointcloud de TouchDesigner)</label>
        <div class="slider"><span>Profundidad</span><input type="range" min="0" max="1" step="0.01" data-opt="profundidad"><output></output></div>
        <div class="slider"><span>Intensidad de la nube</span><input type="range" min="0" max="1.5" step="0.01" data-opt="nube"><output></output></div>
        <div class="slider"><span>Órbita de cámara</span><input type="range" min="0" max="1" step="0.01" data-opt="orbita"><output></output></div>
        <p class="hint">Se aplica a la próxima figura (la profundidad) o al instante (intensidad, órbita).</p>
      </section>
    `;
    document.body.appendChild(el);
    this.el = el;
    this.$ = (sel) => el.querySelector(sel);
    this.fileInput = Object.assign(document.createElement('input'), { type: 'file', accept: 'image/*' });

    el.addEventListener('click', (ev) => this._click(ev));
    if (this.avanzado) el.querySelector('[data-act="avanzado"]').textContent = 'Ajustes ▾';
    el.addEventListener('input', (ev) => this._input(ev));
    el.addEventListener('change', (ev) => this._input(ev));
  }

  get isOpen() {
    return this.el.classList.contains('open');
  }

  toggle(force) {
    const open = force ?? !this.isOpen;
    this.el.classList.toggle('open', open);
    if (open) {
      this.render();
      this.requestDevices();
      for (const st of this.getSettings().loop || []) if (st.tipo === 'logos' && st.carpeta) this.onScanLogos?.(st.carpeta);
    } else if (document.activeElement && this.el.contains(document.activeElement)) {
      document.activeElement.blur();
    }
  }

  // ── render ───────────────────────────────────────────────────────────────
  /** «Partículas»: gama (verdes de marca, otros del manual, blanco, libre), color, mezcla y contraste. */
  _renderParticulas() {
    const box = this.$('[data-part]');
    if (!box) return;
    const p = particulas(this.getSettings());
    if (box.contains(document.activeElement) && document.activeElement.matches('input[type=range],input[type=color]')) {
      const o = box.querySelector('[data-pt-contraste] + output');
      if (o) o.textContent = p.contraste.toFixed(2);
      return; // no rearmar mientras se arrastra el control
    }
    const sw = (lista) => `<div class="swatches">${lista.map(([c, n]) => `<button data-act="pt-color" data-color="${c}" title="${esc(n)} ${c}" class="${c === p.color ? 'on' : ''}" style="background:${c}"></button>`).join('')}</div>`;
    const html = `<h3 class="lu-turno">Partículas</h3>
      <div class="pt-gamas">${Object.entries(GAMAS).map(([g, n]) => `<button data-act="pt-gama" data-gama="${g}" class="${p.gama === g ? 'on' : ''}">${esc(n)}</button>`).join('')}</div>
      ${p.gama === 'verdes' ? sw(VERDES) + `<label class="pt-mezcla"><input type="checkbox" data-pt-mezcla${p.mezcla ? ' checked' : ''}> Mezclar lima y verde (cada partícula toma uno de los dos)</label>`
        : p.gama === 'manual' ? sw(MANUAL)
        : p.gama === 'libre' ? `<div class="row"><span>Color:</span><input type="color" data-pt-color value="${p.color}"></div>` : ''}
      <div class="slider"><span>Contraste</span><input type="range" min="0.3" max="3" step="0.05" data-pt-contraste value="${p.contraste}"><output>${p.contraste.toFixed(2)}</output></div>
      <p class="hint">Figuras de puntos del loop y de las ilustraciones. Contraste: menos = parejas y suaves · más = luces y sombras marcadas (1 = como siempre).</p>`;
    if (box.innerHTML !== html) box.innerHTML = html;
  }

  _setParticulas(cambio) {
    this._commit((s) => {
      const p = particulas(s);
      s.particulas = { gama: p.gama, color: p.color, mezcla: p.mezcla, contraste: p.contraste, ...cambio };
      if (s.loop_estilo) s.loop_estilo.color_particulas = s.particulas.color; // compatibilidad con versiones anteriores
    });
  }

  /** La tecla que está en pantalla (se resalta en el line-up). */
  setActiveKey(k) {
    this.activeKey = k;
    this._renderEscena(this.getSettings().artists || []);
  }

  /** Datos del line-up de una placa (de placas/<fecha>/placas.json): turno, horario, título, miniatura. */
  _placaInfo(imagen) {
    if (!imagen) return null;
    const dir = imagen.replace(/\/[^/]+$/, '');
    if (!(dir in this.lineup)) {
      this.lineup[dir] = null;
      fetch(`${dir}/placas.json`, { cache: 'no-cache' })
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => {
          if (!j) return;
          this.lineup[dir] = j;
          this._renderEscena(this.getSettings().artists || []);
        })
        .catch(() => {});
    }
    const j = this.lineup[dir];
    const p = j?.placas?.find((x) => x.imagen === imagen);
    return p ? { ...p, turnos: j.turnos || {} } : null;
  }

  /** Botonera «Escena»: el line-up del día como en el PDF (placas por turno y horario) + escucha, loop y cierre. */
  _renderEscena(artists) {
    const box = this.$('[data-escena]');
    if (!box) return;
    const on = (k) => (this.activeKey === k ? ' on' : '');
    const t = (k) => (k === 'arrowleft' ? '←' : k === 'arrowright' ? '→' : k.toUpperCase());
    const b = (k, txt, cls = '') => `<button data-act="tecla" data-k="${esc(k)}" class="${cls}${on(k)}" title="tecla ${esc(t(k))}">${txt}</button>`;
    const placas = artists
      .map((a, i) => ({ k: artistKey(a, i), n: String(a?.name || '').trim(), info: this._placaInfo(a?.imagen), img: a?.imagen || '' }))
      .filter((x) => x.k && x.n);
    const grupos = [];
    for (const x of placas) {
      const g = x.info?.turno ? `Turno ${x.info.turno}` : 'Placas';
      let G = grupos.find((y) => y.g === g);
      if (!G) grupos.push((G = { g, hs: x.info?.turnos?.[x.info.turno] || '', items: [] }));
      G.items.push(x);
    }
    const item = (x) => {
      const i = x.info;
      const mini = i?.mini || x.img;
      const h = i ? [i.horario, i.parte].filter(Boolean).join(' · ') : '';
      return b(x.k, `<span class="lu-k">${esc(t(x.k))}</span>${mini ? `<img src="${esc(mini)}" alt="" loading="lazy">` : ''}
        <span class="lu-tx">${h ? `<span class="lu-h">${esc(h)}</span>` : ''}<b>${esc(i?.titulo || x.n)}</b>${i?.quien ? `<span class="lu-q">${esc(i.quien)}</span>` : ''}</span>`, 'lu');
    };
    const html = `<div class="lu-base">${b('0', '<b>Escucha</b><span>sólo palabras · 0</span>', 'grande')}${b('l', '<b>Loop</b><span>logos · L</span>', 'grande')}${b('z', '<b>Cierre</b><span>logo FLAT · Z</span>', 'grande')}</div>
      <div class="lu-paso">${b('arrowleft', '← paso del loop')}${b('arrowright', 'paso del loop →')}</div>
      ${grupos.map((G) => `<h3 class="lu-turno">${esc(G.g)}${G.hs ? ` <span>${esc(G.hs)}</span>` : ''}</h3><div class="lu-lista">${G.items.map(item).join('')}</div>`).join('')
        || '<p class="hint">Sin placas cargadas: «Ajustes ▸» → «Cronograma del día» → «Usar estas placas».</p>'}`;
    if (box.innerHTML !== html) box.innerHTML = html;
  }

  render() {
    const s = this.getSettings();
    const artists = s.artists || [];
    this._renderEscena(artists);
    this._renderParticulas();
    const web = { en_vivo: true, aviso: true, boton: true, ...(s.web_vista || {}) };
    for (const el of this.el.querySelectorAll('[data-web]')) el.checked = web[el.dataset.web] !== false;
    // teclas repetidas: gana el primero; al otro se le avisa
    const keyIssue = (i) => {
      const k = artistKey(artists[i], i);
      if (!k) return 'sin tecla: elegí una letra o un número';
      const j = artists.findIndex((a, n) => n < i && a?.name?.trim() && artistKey(a, n) === k);
      return j >= 0 ? `la tecla ${k.toUpperCase()} ya es de «${artists[j].name}»: este no se activa` : '';
    };
    const issues = artists.map((a, i) => (a?.name?.trim() ? keyIssue(i) : '')).filter(Boolean);
    this.$('[data-artists-msg]').textContent = this._keyMsg || issues[0] || '';
    this._keyMsg = '';
    this.$('[data-artists]').innerHTML = artists
      .map(
        (a, i) => `<div class="item" data-i="${i}">
          <input data-field="tecla" class="tecla${keyIssue(i) ? ' bad' : ''}" maxlength="1" value="${esc(a.tecla || '')}" placeholder="${esc(artistKey({}, i).toUpperCase() || '–')}" title="${esc(keyIssue(i) || 'tecla que muestra su placa (letra o número)')}">
          <input data-field="artist" value="${esc(a.name)}" placeholder="Nombre del disertante">
          <input data-field="imagen" class="placa" value="${esc(a.imagen || '')}" placeholder="placa: imagen (opcional)" title="imagen de la placa (p. ej. placas/2026-12-04/01-clinica-de-vj.jpg): ocupa la pared de frente en lugar del nombre">
          <select data-field="animacion" title="animación al hablar">${[['', `animación: automática (${ANIM_NAMES[resolveAnim({ tecla: a.tecla }, i)]})`], ['clasica', 'clásica (muro + transcripción)'], ['muro', 'muro de tamaños + dibujo'], ['cruce', 'cruce (horizontal/vertical) + dibujo'], ['constelacion', 'constelación + dibujo'], ['sedimento', 'sedimento (caen y se apilan) + dibujo'], ['partitura', 'partitura (carriles que se deslizan) + dibujo']].map(([v, l]) => `<option value="${v}"${(a.animacion || '') === v ? ' selected' : ''}>${l}</option>`).join('')}</select>
          <button data-act="up" title="subir">↑</button><button data-act="down" title="bajar">↓</button>
          <button data-act="del" title="quitar">✕</button></div>`,
      )
      .join('');
    const loop = s.loop || [];
    this.$('[data-loop]').innerHTML = loop
      .map((st, i) => {
        if (st.tipo === 'logos') return this._logosStep(st, i);
        const isData = String(st.contenido || '').startsWith('data:');
        return `<div class="item step" data-i="${i}">
          <span class="num">${i + 1}</span>
          ${this._tipoSelect(st)}
          <input data-field="contenido" value="${isData ? '(archivo subido)' : esc(st.contenido)}" ${isData ? 'readonly' : ''} placeholder="${st.tipo === 'imagen' ? 'loop/logo.png' : 'FLAT'}">
          ${st.tipo === 'imagen' ? '<button data-act="upload">Subir…</button>' : ''}
          <select data-field="render">
            ${st.tipo === 'imagen' ? '' : `<option value="solido"${st.render === 'solido' ? ' selected' : ''}>sólido (tipografía FLAT)</option>`}
            <option value="letras"${st.render === 'letras' ? ' selected' : ''}>letras</option>
            ${st.tipo === 'imagen' ? `<option value="imagen"${st.render === 'imagen' ? ' selected' : ''}>imagen</option>` : `<option value="titulo"${st.render === 'titulo' ? ' selected' : ''}>título</option>`}
          </select>
          <input data-field="duracion" type="number" min="2" max="600" value="${+st.duracion || 10}" title="segundos"><span class="unit">s</span>
          <input data-field="letras" value="${esc(st.letras)}" placeholder="texto de las letras" title="con qué texto se forman las letras">
          <button data-act="up">↑</button><button data-act="down">↓</button><button data-act="del">✕</button></div>`;
      })
      .join('');
    const prompt = this.$('[data-prompt]');
    if (document.activeElement !== prompt) prompt.value = s.prompt_estetica || this.defaultPrompt;
    const cur = this.$('[data-curaduria]');
    if (document.activeElement !== cur) cur.value = s.curaduria || '';
    this.$('[data-dibujos]').checked = !!s.dibujos;
    for (const r of this.el.querySelectorAll('input[data-sopt="imagenes"]')) r.checked = r.value === (s.imagenes || 'grilla');
    this.$('select[data-sopt="polaridad"]').value = s.polaridad || 'alternar';
    const forma = ['emoji', 'llm', 'letras'].includes(s.forma_grilla) ? s.forma_grilla : 'llm';
    this.$('select[data-sopt="tratamiento"]').value = s.tratamiento || 'azar';
    this.$('select[data-sopt="dibujo_letras"]').value = ['rampa', 'hibrido', 'estructura', 'brillo'].includes(s.dibujo_letras) ? s.dibujo_letras : 'hibrido';
    this.$('select[data-sopt="tratamiento"]').disabled = (s.dibujo_letras || 'hibrido') !== 'brillo'; // los tratamientos son del modo «sólo brillo»
    this.$('select[data-sopt="forma_grilla"]').value = forma;
    this._renderPresets(s, forma);
    this.$('[data-voz]').checked = s.inicio_por_voz !== false;
    this.$('[data-umbral-voz]').value = s.umbral_voz ?? 0.35;
    this.$('[data-presentacion]').value = presentationKey(s.presentacion) || 'flat';
    this.$('[data-pres-title]').textContent = presentationTitle(s);
    this.$('[data-umbral-val]').textContent = Number(s.umbral_voz ?? 0.35).toFixed(2);
    const fmt = s.formato || '1822x737';
    const fsel = this.$('select[data-formato]');
    fsel.value = [...fsel.options].some((o) => o.value === fmt) ? fmt : 'otro';
    const fo = this.$('[data-formato-otro]');
    if (document.activeElement !== fo) fo.value = fsel.value === 'otro' ? fmt : '';
    fo.style.display = fsel.value === 'otro' ? '' : 'none';
    const dpr = window.devicePixelRatio || 1;
    this.$('[data-ventana]').textContent = `Esta ventana mide ${Math.round(innerWidth * dpr)} × ${Math.round(innerHeight * dpr)} px · se usa ${formatLabel()}.`;
    const fu = this.$('[data-formato-url]');
    fu.style.display = formatFromUrl() ? '' : 'none';
    fu.textContent = formatFromUrl() ? 'Formato fijado por el lanzador (p. ej. start_instalacion_13480.bat): lo de abajo no se usa mientras tanto.' : '';
    this._renderFranjas(s);
    const pg = this.$('[data-prompt-grilla]');
    if (document.activeElement !== pg) pg.value = s.prompt_grilla || this.defaultPromptGrid || '';
    this.$('select[data-sopt="director"]').value = s.director || 'openai';
    const est = s.estilos || { activos: ['caligrama'], modo: 'llm' };
    for (const el of this.el.querySelectorAll('[data-style]')) el.checked = (est.activos || []).includes(el.dataset.style);
    this.$('[data-estmodo]').value = est.modo || 'llm';
    const marca = s.marca || {};
    for (const el of this.el.querySelectorAll('[data-marca]')) {
      if (el.type === 'checkbox') el.checked = el.dataset.marca === 'global' ? marca.global === true : marca[el.dataset.marca] !== false;
      else el.value = marca[el.dataset.marca] || '#F4F1EA';
    }
    this.$('[data-brand-font]').textContent = marca.fuente_nombre || '(sin cargar: usa la mono)';
    const muro = s.muro || {};
    for (const el of this.el.querySelectorAll('[data-muro]')) {
      const k = el.dataset.muro;
      if (el.type === 'checkbox') el.checked = muro[k] !== false;
      else {
        el.value = muro[k] ?? (k === 'filas' ? 34 : 'grilla');
        if (el.type === 'range') el.nextElementSibling.textContent = el.value;
      }
    }
    const cad = this._cadence(s);
    for (const el of this.el.querySelectorAll('[data-cad]')) {
      if (document.activeElement !== el) el.value = cad[el.dataset.cad];
      if (el.type === 'number') el.disabled = cad.preset !== 'personalizada';
    }
    const cero = { palabras: 12, lineas: 'figura', vida: 13, tamanos: 'media', aparecen: 100, ...(s.cero || {}) };
    this._renderReparto(s);
    const brillo = { fondo: 1, palabras: 1, cosas: 1, ...(s.brillo || {}) };
    for (const el of this.el.querySelectorAll('[data-cero], [data-brillo]')) {
      const v = el.dataset.cero ? cero[el.dataset.cero] : brillo[el.dataset.brillo];
      if (document.activeElement !== el) el.value = v;
      if (el.type === 'range') el.nextElementSibling.textContent = el.dataset.brillo ? (+v).toFixed(2) : String(v);
    }
    const lest = { fondo: 'orbital', tarjeta: true, grilla: true, bloques: true, etiqueta: 'MMAMM', tamano: 1, color_particulas: '#ffffff', ...(s.loop_estilo || {}) };
    const oc = this.$('[data-ocultos]');
    if (document.activeElement !== oc) oc.value = (s.logos_ocultos || []).join(', ');
    for (const el of this.el.querySelectorAll('[data-lest]')) {
      const v = lest[el.dataset.lest];
      if (el.type === 'checkbox') el.checked = v !== false;
      else if (document.activeElement !== el) el.value = v;
      if (el.type === 'range') el.nextElementSibling.textContent = (+v).toFixed(2);
    }
    for (const el of this.el.querySelectorAll('[data-opt]')) {
      const k = el.dataset.opt;
      if (el.type === 'checkbox') el.checked = s[k] !== false;
      else {
        el.value = s[k];
        el.nextElementSibling.textContent = (+s[k]).toFixed(2);
      }
    }
    this._renderDevices();
  }

  _tipoSelect(st) {
    const opt = (v, label) => `<option value="${v}"${st.tipo === v ? ' selected' : ''}>${label}</option>`;
    return `<select data-field="tipo">${opt('texto', 'texto')}${opt('imagen', 'imagen')}${opt('logos', 'logos')}</select>`;
  }

  /** Paso «logos»: carpeta + subidos; la grilla se adapta a cuántos haya. */
  _logosStep(st, i) {
    const imgs = st.imagenes || [];
    const count = this.logoCounts?.[st.carpeta];
    const thumbs = imgs
      .map((src, k) => `<span class="thumb"><img src="${esc(src)}" alt=""><button data-act="del-logo" data-k="${k}" title="quitar">✕</button></span>`)
      .join('');
    return `<div class="item step logos" data-i="${i}">
      <span class="num">${i + 1}</span>
      ${this._tipoSelect(st)}
      <input data-field="carpeta" value="${esc(st.carpeta)}" placeholder="logos/otros" title="carpeta con los logos, dentro de Documentos/Ciclo FLAT">
      <button data-act="scan">Revisar carpeta</button>
      <span class="unit">${count === undefined ? '' : `${count} en carpeta`}</span>
      <button data-act="upload-logos">Subir logos…</button>
      <select data-field="render">
        <option value="imagen"${st.render !== 'letras' ? ' selected' : ''}>imagen</option>
        <option value="letras"${st.render === 'letras' ? ' selected' : ''}>letras</option>
      </select>
      <input data-field="duracion" type="number" min="2" max="600" value="${+st.duracion || 8}" title="segundos por página"><span class="unit">s/pág</span>
      <input data-field="por_pagina" type="number" min="1" max="40" value="${+st.por_pagina || 8}" title="logos por página"><span class="unit">por pág.</span>
      <label class="unit"><input type="checkbox" data-field="monocromo"${st.monocromo !== false ? ' checked' : ''}> monocromo</label>
      <input data-field="titulo" value="${esc(st.titulo || '')}" placeholder="${esc(tituloDeGrupo(st.carpeta) || 'título de la tarjeta')}" title="título de la tarjeta (vacío: el de la carpeta · un guion «-»: sin título)">
      <button data-act="up">↑</button><button data-act="down">↓</button><button data-act="del">✕</button>
      <div class="thumbs">${thumbs}</div>
    </div>`;
  }

  setLogoCount(carpeta, n) {
    this.logoCounts = { ...(this.logoCounts || {}), [carpeta]: n };
    if (this.isOpen && document.activeElement?.dataset?.field !== 'carpeta') this.render();
  }

  _renderDevices() {
    const sel = this.$('[data-device]');
    const opts = ['<option value="">(micrófono por defecto del sistema)</option>'].concat(
      this.devices.map((d) => `<option value="${d.index}">[${d.index}] ${esc(d.name)} — ${esc(d.hostapi)}${d.default ? ' ★' : ''}${d.virtual ? '  (virtual: NO es un micrófono)' : ''}</option>`),
    );
    sel.innerHTML = opts.join('');
    sel.value = String(this.currentDevice ?? '');
    this._renderChannels();
    if (sel.value !== String(this.currentDevice ?? '') && this.currentDevice) {
      // configurado por nombre en .env: mostrarlo igual
      sel.insertAdjacentHTML('beforeend', `<option value="${esc(this.currentDevice)}">${esc(this.currentDevice)}</option>`);
      sel.value = this.currentDevice;
    }
  }

  /** Placas multicanal (Focusrite 18i20…): elegir en qué entrada está el micrófono. */
  _renderChannels() {
    const csel = this.$('[data-channel]');
    if (!csel) return;
    if (this.inputsN > 1) return; // el backend ya informó las entradas reales (setInputs): eso manda
    const d = this.devices.find((x) => String(x.index) === String(this.currentDevice)) || this.devices.find((x) => x.default);
    const n = Math.max(1, Math.min(32, d?.channels || 1));
    const cur = Math.min(n, Math.max(1, +this.currentChannel || 1));
    csel.innerHTML = Array.from({ length: n }, (_, k) => `<option value="${k + 1}">${k + 1}</option>`).join('');
    csel.value = String(cur);
    csel.disabled = n <= 1;
    this.$('[data-channel-hint]').textContent = n > 1 ? `${n} entradas en este dispositivo` : 'una sola entrada';
  }

  /** Nivel de cada entrada de la placa (lo manda el backend ~8 veces por segundo): barras, clic = elegir. */
  setInputs(m) {
    const box = this.$('[data-inputs]');
    if (!box || !this.isOpen) return;
    const n = m.n || 0, cur = m.current || 1;
    this.inputsN = n;
    if (n <= 1) {
      box.innerHTML = '';
      this.inputsCur = this.inputsSec = undefined;
      return;
    }
    if (box.childElementCount !== n) {
      box.innerHTML = Array.from({ length: n }, (_, k) => `<button class="in" data-act="pick-input" data-ch="${k + 1}" title="entrada ${k + 1}"><i></i><b></b><span>${k + 1}</span></button>`).join('');
      this.inputsN = n;
    }
    const csel = this.$('[data-channel]'), csel2 = this.$('[data-channel2]');
    const sec = m.second || 0;
    if (csel && csel.options.length !== n) {
      // la cantidad real de entradas abiertas manda sobre lo que declaró la lista de dispositivos
      csel.innerHTML = Array.from({ length: n }, (_, k) => `<option value="${k + 1}">${k + 1}</option>`).join('');
      csel.disabled = false;
      csel.value = String(Math.min(n, cur));
    }
    if (csel2 && csel2.options.length !== n + 1) {
      csel2.innerHTML = '<option value="0">(ninguna)</option>' + Array.from({ length: n }, (_, k) => `<option value="${k + 1}">${k + 1}</option>`).join('');
      csel2.value = String(sec);
    }
    if (this.inputsCur !== cur || this.inputsSec !== sec) {
      this.inputsCur = cur;
      this.inputsSec = sec;
      this.currentChannel = cur;
      if (csel) csel.value = String(cur);
      if (csel2) csel2.value = String(sec);
      this.$('[data-channel-hint]').textContent = `${n} entradas · va al show la ${cur}${sec ? ` + la ${sec}` : ''}`;
    }
    this.inputsHold = this.inputsHold || new Float32Array(32);
    box.querySelectorAll('button.in').forEach((b, k) => {
      const db = m.db?.[k] ?? -90;
      const h = Math.max(0, Math.min(1, (db + 60) / 60));
      b.firstElementChild.style.height = `${Math.round(h * 100)}%`;
      const hold = Math.max(h, (this.inputsHold[k] || 0) * 0.92); // pico que baja despacio, para verlo
      this.inputsHold[k] = hold;
      b.children[1].style.bottom = `${Math.round(hold * 100)}%`;
      b.classList.toggle('cur', k + 1 === cur);
      b.classList.toggle('sec', k + 1 === sec);
      b.classList.toggle('hot', db > -40);
    });
  }

  setDevices(devices, current, channel) {
    this.devices = devices || [];
    this.currentDevice = current ?? '';
    if (channel) this.currentChannel = channel;
    if (this.isOpen) this._renderDevices();
  }

  /** Resultado de «Probar» en la sección Grilla: muestra la grilla como texto. */
  setGridTest(m) {
    const pre = this.$('[data-grid-preview]');
    if (!pre) return;
    if (m.error) {
      pre.textContent = `Error: ${m.error}`;
      return;
    }
    const d = m.direction || {};
    const u = m.usada;
    const modo = this.getSettings().imagenes || 'grilla';
    const aviso = modo !== 'grilla' ? `\n⚠ «Imágenes» está en «${modo}»: en vivo NO se usa la grilla. Elige «Grilla de texto» arriba.` : '';
    const hint = m.provider === 'heuristic' ? '\n(No respondió ningún LLM: revisa la clave de OpenAI con el diagnóstico.)' : '';
    const head = `${d.figura_libre || d.figura || ''}${d.emoji ? ' ' + d.emoji : ''} · director: ${m.provider || '?'}${m.ms ? ` · ${m.ms} ms` : ''}`;
    const prob = m.problema ? `\nAviso del modelo: ${m.problema}.` : '';
    pre.textContent = u
      ? `${head}\nForma: ${u.origen} · ${u.pol}${prob}${hint}${aviso}\n\n${u.grid.join('\n')}`
      : `${head}\nSin forma.${prob}${hint}${aviso}`;
  }

  /** Formatos de dibujo de la grilla (vienen del backend: GRID_PRESETS). */
  setGridPresets(list) {
    this.gridPresets = list || [];
    if (this.isOpen) this._renderPresets(this.getSettings());
  }

  _renderPresets(s, forma = s.forma_grilla || 'emoji') {
    const sel = this.$('select[data-sopt="grilla_preset"]');
    if (!sel) return;
    const list = this.gridPresets || [];
    if (sel.options.length !== list.length) sel.innerHTML = list.map((p) => `<option value="${esc(p.id)}">${esc(p.nombre)}</option>`).join('');
    const cur = list.some((p) => p.id === s.grilla_preset) ? s.grilla_preset : 'composicion';
    sel.value = cur;
    this.$('[data-preset-row]').style.display = forma === 'llm' ? '' : 'none';
    const p = list.find((x) => x.id === cur);
    this.$('[data-preset-desc]').textContent = forma === 'llm' && p ? p.desc : forma === 'letras' ? 'El modelo dibuja la figura en arte ASCII usando sólo las letras de lo que se dijo; se muestra tal cual, en positivo, sobre negro.' : forma === 'emoji' ? 'El modelo elige un emoji para el concepto y el programa calca su silueta (después pasa por el tratamiento).' : '';
  }

  /** «Ver el prompt exacto»: system + user tal como salen hacia el LLM. */
  setPromptPreview(m) {
    const pre = this.$('[data-prompt-preview]');
    if (!pre) return;
    pre.textContent = m.error ? `Error: ${m.error}` : `── SISTEMA (max_tokens ${m.max_tokens}) ──\n${m.system}\n\n── USUARIO ──\n${m.user}`;
  }

  setDefaultPromptGrid(p) {
    this.defaultPromptGrid = p || this.defaultPromptGrid;
    if (this.isOpen) this.render();
  }

  setDefaultPrompt(p) {
    this.defaultPrompt = p || this.defaultPrompt;
    if (this.isOpen) this.render();
  }

  setState(text) {
    this.$('[data-state]').textContent = text;
  }

  /** Aviso del show al operador (p. ej. «Ningún artista tiene la tecla 6»); vacío lo borra. */
  setNotice(text) {
    const el = this.$('[data-notice]');
    if (el) el.textContent = text || '';
  }

  /** Estado del micrófono que reporta el backend (permiso de macOS, errores de dispositivo). */
  setMicStatus(status) {
    this.micStatus = status.mic;
    this.micDetail = status.mic_device || '';
    const oa = this.$('[data-openai]');
    if (status.openai !== undefined) {
      const st = status.openai;
      oa.textContent = st === 'connected' ? `conectada · ${status.openai_detail || ''}` : `${st}${status.openai_detail ? ` — ${status.openai_detail}` : ''}`;
      oa.className = st === 'connected' ? 'ok' : st === 'error' || st === 'reconnecting' ? 'bad' : '';
    }
    const dif = this.$('[data-difusion]');
    if (dif && status.difusion !== undefined) {
      // «ok» = la página web recibe lo de la sala (si no, dice «la sala no está transmitiendo»)
      const st = String(status.difusion);
      dif.textContent = st === 'ok' ? 'publicando ✓ (la web dice «EN VIVO»)' : st;
      dif.className = st === 'ok' ? 'ok' : st === 'conectando' ? '' : 'bad';
    }
  }

  /** Estado de la clave: {has_key, masked, source, ok?, error?} */
  setKeyStatus(k = {}) {
    const el = this.$('[data-key-status]');
    if (k.ok === false) {
      el.textContent = k.error || 'clave no válida';
      el.className = 'bad';
      return;
    }
    el.textContent = k.has_key ? `guardada ✓ ${k.masked} · ${k.source || ''}` : 'sin clave: pégala arriba';
    el.className = k.has_key ? 'ok' : 'bad';
  }

  /** Latencia y origen de la última imagen (para decidir entre en vivo y curadas). */
  setLastDirection(d) {
    const el = this.$('[data-last]');
    const secs = Number.isFinite(d.latencia_ms) ? `${(d.latencia_ms / 1000).toFixed(1)} s` : '—';
    const origen = d.origen === 'llm' ? `dibujada por el LLM («${d.figura_libre || d.figura}»)`
      : d.origen === 'biblioteca' ? (d.pidio === 'llm' ? `biblioteca (el dibujo del LLM no sirvió) · ${d.figura}` : `biblioteca · ${d.figura}`)
      : d.pidio === 'grilla' && d.origen ? d.origen // p. ej. «imagen ASCII del modelo · híbrido · positivo»
      : 'sin figura (modo simbólico)';
    el.textContent = `${secs} · ${d.estiloVisto ? d.estiloVisto + ' · ' : ''}${origen} · ${d.provider || ''}`;
    el.className = d.latencia_ms > 6000 ? 'bad' : 'ok';
  }

  _cadence(s) {
    const c = s.cadencia || {};
    const preset = c.preset || 'estrofa';
    return { preset, ...(CADENCE_PRESETS[preset] || CADENCE_PRESETS.estrofa), ...(preset === 'personalizada' ? c : {}) };
  }

  /** Estado en vivo de la estrofa que se está acumulando. */
  setCadence(m) {
    const el = this.$('[data-cadence]');
    if (m.disparo) {
      el.textContent = `pedida (${m.disparo}) · dibujando…`;
      el.className = 'ok';
      return;
    }
    const falta = Math.max(0, (m.min_s || 0) - (m.desde_imagen || 0));
    el.textContent = `${m.palabras}/${m.objetivo} palabras` + (falta > 0.5 ? ` · faltan ${Math.ceil(falta)} s de mínimo` : ' · al cerrar la estrofa');
    el.className = '';
  }

  /** Propuesta de placas del día según el cronograma publicado (la manda el backend). */
  setCronograma(c) {
    if (!c) return;
    this.crono = { ...c, umbral: (c.umbral || []).map((x) => ({ ...x })), charlas: (c.charlas || []).map((x) => ({ ...x })), placas: (c.placas || []).map((x) => ({ ...x })) };
    this._cronoConfirm = '';
    const f = this.$('[data-crono-fecha]');
    if (f && document.activeElement !== f && c.fecha) f.value = c.fecha;
    this._renderCrono();
  }

  /**
   * El día que tiene placas en imagen (public/placas/<fecha>), la primera vez que llega su cronograma se cargan
   * solas en Artistas (1 … 8, en el orden del line-up). Una sola vez por día: si después se cambian a mano, quedan.
   */
  autoPlacas(c) {
    const d = new Date();
    const hoy = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const arts = this.getSettings().artists || [];
    const genericos = !arts.some((a) => a?.name?.trim() && !/^Nombre del artista \d+$/.test(a.name.trim()));
    // una vez por día; o de nuevo si la lista quedó con los nombres de ejemplo (p. ej. la pisaron ajustes viejos)
    if (!c?.placas?.length || c.fecha !== hoy || (this.getSettings().placas_auto === hoy && !genericos)) return false;
    const keys = this._cronoKeys(c.placas);
    const picked = c.placas.map((x, i) => ({ name: x.nombre, tecla: keys[i], imagen: x.imagen })).filter((a) => a.tecla);
    if (!picked.length) return false;
    this._commit((s) => {
      s.artists = picked;
      s.placas_auto = hoy;
    });
    console.info('[placas] cargadas las placas del día:', picked.length);
    return true;
  }

  _cronoKeys(list) {
    // teclas en orden: 1 … 9 y después letras que no son del show
    const keys = [...'123456789abeghijkmnoqruvwxy'].filter((k) => !RESERVED_KEYS.has(k));
    let n = 0;
    return list.map((x) => (x.usar ? keys[n++] || '' : ''));
  }

  _renderCrono() {
    const c = this.crono;
    const info = this.$('[data-crono-info]'), box = this.$('[data-crono]');
    if (!c || !info || !box) return;
    const err = c.error ? `No pude leer el cronograma: ${c.error}` : '';
    info.textContent = err || `${c.dia} · ${c.fuente || ''} · leído a las ${c.actualizado || ''}${c.aviso ? ` · ${c.aviso}` : ''}`;
    info.classList.toggle('warn', !!err);
    const grupos = [['umbral', `Ciclo Umbral (lecturas) — ${PRESENTACIONES.flat}`]]; // charlas y talleres: fuera
    // las diapositivas del día (placas en imagen, tools/placas_dia.cjs) van primero
    grupos.unshift(['placas', `Placas del día (diapositivas)${c.placas_titulo ? ` — ${c.placas_titulo}` : ''}`]);
    let html = grupos
      .filter(([g]) => c[g]?.length)
      .map(([g, titulo]) => {
        const keys = this._cronoKeys(c[g]);
        const n = keys.filter(Boolean).length;
        const conf = this._cronoConfirm === g;
        return `<div class="crono" data-g="${g}">
          <h3>${esc(titulo)}${c.sugerida === g ? ' <span class="sug">· sugerida hoy</span>' : ''}</h3>
          ${c[g].map((x, i) => `<label class="item crono-item${x.usar ? '' : ' off'}">
            <input type="checkbox" data-crono-i="${i}"${x.usar ? ' checked' : ''}>
            <b class="k">${esc((keys[i] || '·').toUpperCase())}</b>
            <span class="n">${esc(x.nombre)}</span><span class="d">${esc(x.detalle)}</span></label>`).join('')}
          <button data-act="crono-usar" data-g="${g}"${n ? '' : ' disabled'}>${conf ? `¿Seguro? Reemplaza los artistas cargados — apretá de nuevo` : g === 'placas' ? `Usar estas ${n} placas (cada tecla muestra su diapositiva)` : `Usar estas ${n} placas (presentación ${esc(PRESENTACIONES[presentationKey(g)])})`}</button>
        </div>`;
      })
      .join('');
    if (!html && !err) html = `<p class="hint">Ese día no hay placas ni Umbral con nombres en el cronograma.</p>`;
    if (c.otras?.length) html += `<p class="hint">También ese día: ${c.otras.map(esc).join(' · ')}</p>`;
    box.innerHTML = html;
  }

  _useCrono(g) {
    const c = this.crono;
    const list = c?.[g] || [];
    const keys = this._cronoKeys(list);
    const picked = list.map((x, i) => ({ name: x.nombre, tecla: keys[i], ...(x.imagen ? { imagen: x.imagen } : {}) })).filter((a) => a.tecla);
    if (!picked.length) return;
    // si ya hay otros nombres cargados (no los de ejemplo), pedir un segundo clic
    const cur = (this.getSettings().artists || []).map((a) => a?.name?.trim()).filter((n) => n && !/^Nombre del artista \d+$/.test(n));
    const same = cur.length === picked.length && cur.every((n, i) => n === picked[i].name);
    if (cur.length && !same && this._cronoConfirm !== g) {
      this._cronoConfirm = g;
      this._renderCrono();
      return;
    }
    this._cronoConfirm = '';
    const titulos = [...Object.values(PRESENTACIONES), 'UMBRAL'].map((x) => x.toLowerCase());
    const nuevo = PRESENTACIONES[presentationKey(g)];
    this._commit((s) => {
      s.artists = picked;
      if (g === 'placas') return; // las diapositivas no cambian la presentación del loop
      s.presentacion = presentationKey(g);
      const loop = s.loop || [];
      const i = loop.findIndex((st) => st && st.tipo === 'texto' && titulos.includes(String(st.contenido || '').trim().toLowerCase()));
      if (i >= 0) loop[i] = { ...loop[i], contenido: nuevo, letras: nuevo.toUpperCase() };
    });
    this._keyMsg = '';
    this._renderCrono();
  }

  /** Dónde se está grabando la sesión (audio + eventos) y cuánto lleva; o la sesión que se re-proyecta. */
  setRecInfo(info, replay = null) {
    if (replay) this.recText = `RE-PROYECTANDO ${replay.carpeta} (${Math.round(replay.duracion / 60)} min). Nada se graba.`;
    else if (info && info.carpeta) {
      const s = Math.round(info.segundos || 0);
      const desde = /(\d\d)-(\d\d)-\d\d$/.exec(info.carpeta);
      this.recText = `● Grabando la sesión${desde ? ` desde las ${desde[1]}:${desde[2]}` : ''}: ${info.carpeta} · ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} de audio · ${info.eventos || 0} eventos`;
    } else if (info === null) this.recText = 'La sesión no se está grabando (backend con --no-record o sin permiso de escritura).';
    if (info && !replay) {
      if (!info.carpeta) this.recText = info.pedida === false ? `○ Grabación apagada (carpeta: ${info.raiz}).` : `✗ No se está grabando${info.error ? `: ${info.error}` : ''}.`;
      else if (info.error) this.recText += ` · ${info.error}`;
      const on = this.$('[data-rec-on]'), dir = this.$('[data-rec-dir]');
      if (on) on.checked = info.pedida !== false;
      if (dir && document.activeElement !== dir && info.raiz) dir.value = info.raiz;
    }
    const el = this.$('[data-recinfo]');
    if (el && this.recText) {
      el.textContent = this.recText;
      el.classList.toggle('warn', !!(info && (info.error || (!info.carpeta && info.pedida !== false))));
    }
  }

  setUserDir(dir) {
    if (dir) this.$('[data-userdir]').textContent = `${dir}/logos  (organizadores · socio-cultural · patrocinadores · acompanan · embajadas · media-partner)`;
  }

  setBackend(on) {
    this.backend = on;
  }

  /** Vúmetro: nivel instantáneo (0..1), dB y retención de pico. */
  setLevel(level, db) {
    this.lastAudio = performance.now();
    this.peak = Math.max(level, this.peak * 0.97);
    if (!this.isOpen) return;
    const bar = this.$('[data-vu]');
    bar.style.width = `${Math.round(Math.min(1, level) * 100)}%`;
    bar.className = level > 0.95 ? 'hot' : level > 0.08 ? 'ok' : '';
    this.$('[data-peak]').style.left = `${Math.round(Math.min(1, this.peak) * 100)}%`;
    this.$('[data-db]').textContent = Number.isFinite(db) ? `${db.toFixed(1)} dBFS` : '—';
    if (this.micStatus === 'silencio' || this.micStatus === 'error') return; // lo informa tick()
    const sig = this.$('[data-signal]');
    sig.textContent = level > 0.95 ? 'saturando: baja la ganancia' : this.peak > 0.08 ? 'señal OK' : 'silencio / sin señal';
    sig.className = level > 0.95 ? 'bad' : this.peak > 0.08 ? 'ok' : '';
  }

  /** Llamar periódicamente: detecta micrófono muerto o backend caído. */
  tick() {
    if (!this.isOpen) return;
    if (!this.backend) {
      this.$('[data-signal]').textContent = 'backend desconectado';
      this.$('[data-signal]').className = 'bad';
      this.$('[data-vu]').style.width = '0%';
    } else if (this.micStatus === 'silencio' || this.micStatus === 'error') {
      const sig = this.$('[data-signal]');
      sig.textContent = this.micStatus === 'silencio' ? `silencio absoluto: ${this.micDetail}` : `error: ${this.micDetail}`;
      sig.className = 'bad';
    } else if (performance.now() - this.lastAudio > 1200) {
      this.$('[data-signal]').textContent = 'el micrófono no entrega audio';
      this.$('[data-signal]').className = 'bad';
      this.$('[data-vu]').style.width = '0%';
    }
  }

  flashSaved() {
    const s = this.$('[data-saved]');
    s.textContent = 'guardado ✓';
    clearTimeout(this._savedT);
    this._savedT = setTimeout(() => (s.textContent = ''), 1500);
  }

  // ── reparto de la tecla 0 por pared ──────────────────────────────────────
  /** Porcentaje por pared: el elegido o, si no hay, el equivalente al automático (frente 50 %, el resto según el ancho). */
  _repartoValues(s) {
    const { walls, front } = physicalWalls();
    const rep = s.cero?.reparto;
    if (Array.isArray(rep) && rep.length === walls.length) return rep.map((v) => Math.max(0, Math.min(100, +v || 0)));
    if (walls.length < 2) return [100];
    const otros = walls.reduce((a, w, i) => a + (i === front ? 0 : w.x1 - w.x0), 0) || 1;
    return walls.map((w, i) => (i === front ? 50 : Math.round((50 * (w.x1 - w.x0)) / otros)));
  }

  _renderReparto(s, force = false) {
    const box = this.$('[data-reparto]');
    if (!box) return;
    const { walls, front } = physicalWalls();
    const vals = this._repartoValues(s);
    const name = (i) => (walls.length < 2 ? 'Pantalla' : i === front ? 'Frente' : i < front ? (front - i > 1 ? `Izquierda ${front - i}` : 'Izquierda') : i - front > 1 ? `Derecha ${i - front}` : 'Derecha');
    if (force || box.childElementCount !== walls.length) {
      box.innerHTML = walls
        .map((w, i) => `<div class="slider"><span>${name(i)}${w.px ? ` (${w.px} px)` : ''}</span><input type="range" min="0" max="100" step="5" data-reparto="${i}"><output></output></div>`)
        .join('');
    }
    box.querySelectorAll('[data-reparto]').forEach((el) => {
      const v = vals[+el.dataset.reparto] ?? 0;
      if (document.activeElement !== el) el.value = v;
      el.nextElementSibling.textContent = String(v);
    });
    const tot = vals.reduce((a, b) => a + b, 0);
    const auto = !Array.isArray(s.cero?.reparto);
    this.$('[data-reparto-info]').innerHTML = walls.length < 2
      ? 'Con una sola pantalla no hay reparto.'
      : tot <= 0
        ? 'Todas en 0: se usa el reparto automático.'
        : `${auto ? '<b>Automático</b> (como antes). ' : ''}Qué parte de las figuras de la tecla 0 va a cada pared: ` +
          walls.map((w, i) => `${name(i).toLowerCase()} ${Math.round((vals[i] / tot) * 100)} %`).join(' · ') +
          '. Los valores se toman como proporción (no hace falta que sumen 100). En 0, esa pared queda sin palabras. Cada figura va entera en una pared y puede caer en cualquier parte de ella.';
  }

  // ── franjas negras ───────────────────────────────────────────────────────
  _setFranjas(list) {
    this._commit((s) => (s.franjas = parseFranjas(list)), false);
    this._renderFranjas(this.getSettings());
  }

  _renderFranjas(s) {
    const bar = this.$('[data-franjas-bar]');
    if (!bar) return;
    const W = Math.max(1, formatWidth()), list = parseFranjas(s.franjas || []).filter((f) => f.desde < W);
    const inp = this.$('[data-franjas]');
    if (document.activeElement !== inp) inp.value = list.map((f) => `${f.desde}-${Math.min(W, f.hasta)}`).join(', ');
    const negro = list.reduce((a, f) => a + Math.min(W, f.hasta) - f.desde, 0);
    this.$('[data-franjas-info]').textContent = list.length ? `${list.length} franja${list.length > 1 ? 's' : ''} · ${negro} px en negro de ${W} (${Math.round((negro / W) * 100)} %).` : `Sin franjas: se escribe en los ${W} px.`;
    const pct = (px) => `${(Math.min(W, Math.max(0, px)) / W) * 100}%`;
    const mk = (css, txt = '', title = '') => {
      const d = document.createElement('div');
      d.style.cssText = `position:absolute;top:0;height:100%;box-sizing:border-box;${css}`;
      d.textContent = txt;
      if (title) d.title = title;
      return d;
    };
    const kids = [];
    // paredes del formato (de fondo, con su ancho) y franjas (negras, encima)
    const vis = physicalWalls();
    vis.walls.forEach((w, i) => kids.push(mk(`left:${w.x0 * 100}%;width:${(w.x1 - w.x0) * 100}%;border-right:1px solid #55524c;color:#77736b;font-size:10px;line-height:32px;text-align:center;pointer-events:none;overflow:hidden;white-space:nowrap`, vis.walls.length > 1 ? `${i === vis.front ? 'frente · ' : ''}${w.px ?? ''}` : '')));
    list.forEach((f, i) => {
      const d = mk(`left:${pct(f.desde)};width:calc(${pct(f.hasta)} - ${pct(f.desde)});background:#000;border:1px dashed #b05050;cursor:pointer`, '', `${f.desde}-${Math.min(W, f.hasta)} px · clic para sacarla`);
      d.dataset.franja = String(i);
      kids.push(d);
    });
    bar.replaceChildren(...kids);
    if (bar.dataset.listo) return;
    bar.dataset.listo = '1';
    // arrastrar sobre la barra: franja nueva; clic en una franja: se saca
    let x0 = null, ghost = null;
    const px = (ev) => {
      const r = bar.getBoundingClientRect();
      return Math.round((Math.min(1, Math.max(0, (ev.clientX - r.left) / Math.max(1, r.width))) * Math.max(1, formatWidth())) / 5) * 5;
    };
    bar.addEventListener('pointerdown', (ev) => {
      if (ev.target.dataset.franja != null) {
        const cur = parseFranjas(this.getSettings().franjas || []).filter((f) => f.desde < formatWidth());
        cur.splice(+ev.target.dataset.franja, 1);
        this._setFranjas(cur);
        return;
      }
      x0 = px(ev);
      bar.setPointerCapture(ev.pointerId);
      ghost = document.createElement('div');
      ghost.style.cssText = 'position:absolute;top:0;height:100%;background:rgba(0,0,0,.75);border:1px dashed #b05050;pointer-events:none;color:#cfcac0;font-size:10px;line-height:32px;text-align:center;white-space:nowrap;overflow:visible';
      bar.appendChild(ghost);
    });
    bar.addEventListener('pointermove', (ev) => {
      if (x0 == null || !ghost) return;
      const W2 = Math.max(1, formatWidth()), a = Math.min(x0, px(ev)), b = Math.max(x0, px(ev));
      ghost.style.left = `${(a / W2) * 100}%`;
      ghost.style.width = `${((b - a) / W2) * 100}%`;
      ghost.textContent = `${a}-${b}`;
    });
    const end = (ev) => {
      if (x0 == null) return;
      const a = Math.min(x0, px(ev)), b = Math.max(x0, px(ev));
      x0 = null;
      ghost?.remove();
      ghost = null;
      if (b - a >= 20) this._setFranjas([...parseFranjas(this.getSettings().franjas || []), { desde: a, hasta: b }]);
    };
    bar.addEventListener('pointerup', end);
    bar.addEventListener('pointercancel', () => {
      x0 = null;
      ghost?.remove();
      ghost = null;
    });
  }

  // ── edición ──────────────────────────────────────────────────────────────
  _commit(mutator, rerender = true) {
    const s = structuredClone(this.getSettings());
    mutator(s);
    this.onChange(s);
    if (rerender) this.render();
    this.flashSaved();
  }

  _click(ev) {
    const act = ev.target?.closest?.('[data-act]')?.dataset?.act; // el clic puede caer en un hijo del botón
    if (!act) return;
    const item = ev.target.closest('.item');
    const i = item ? +item.dataset.i : -1;
    const list = item?.parentElement?.matches('[data-artists]') ? 'artists' : 'loop';
    const move = (arr, d) => {
      const j = i + d;
      if (j < 0 || j >= arr.length) return;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    };
    if (act === 'close') this.toggle(false);
    else if (act === 'pt-gama') {
      const g = ev.target.closest('[data-gama]').dataset.gama;
      const cur = particulas(this.getSettings()).color;
      const color = g === 'verdes' ? (VERDES.some(([c]) => c === cur) ? cur : VERDES[0][0]) : g === 'manual' ? (MANUAL.some(([c]) => c === cur) ? cur : MANUAL[0][0]) : g === 'blanco' ? '#ffffff' : cur;
      this._setParticulas({ gama: g, color });
    } else if (act === 'pt-color') this._setParticulas({ color: ev.target.dataset.color.toLowerCase() });
    else if (act === 'avanzado') {
      this.avanzado = !this.avanzado;
      this.el.classList.toggle('simple', !this.avanzado);
      ev.target.textContent = this.avanzado ? 'Ajustes ▾' : 'Ajustes ▸';
      try {
        localStorage.setItem('panelC_avanzado', this.avanzado ? '1' : '0');
      } catch {}
    }
    else if (act === 'pick-input' && ev.shiftKey) {
      // Shift + clic: segunda entrada (sumada); sobre la que ya era segunda, la saca
      const ch = +ev.target.closest('button').dataset.ch;
      const next = ch === this.inputsSec || ch === this.currentChannel ? 0 : ch;
      this.inputsSec = next;
      const csel2 = this.$('[data-channel2]');
      if (csel2) csel2.value = String(next);
      this.onChannel2?.(next);
      this.flashSaved();
    } else if (act === 'pick-input') {
      const ch = +ev.target.closest('button').dataset.ch;
      this.currentChannel = ch;
      this.inputsCur = ch;
      const csel = this.$('[data-channel]');
      if (csel && csel.options.length >= ch) csel.value = String(ch);
      this.peak = 0;
      this.onChannel?.(ch);
      this.flashSaved();
    }
    else if (act === 'devices') this.requestDevices();
    else if (act === 'show-prompt') this.onShowPrompt?.(this.$('[data-grid-text]')?.value || '');
    else if (act === 'reparto-parejo' || act === 'reparto-auto') {
      const ws = physicalWalls().walls;
      const tot = ws.reduce((a, w) => a + (w.x1 - w.x0), 0) || 1;
      const vals = act === 'reparto-auto' ? null : ws.map((w) => Math.round(((w.x1 - w.x0) / tot) * 100));
      this._commit((s) => (s.cero = { ...(s.cero || {}), reparto: vals }), false);
      this._renderReparto(this.getSettings(), true);
    }    else if (act === 'franjas-clear') this._setFranjas([]);
    else if (act === 'add-artist') this._commit((s) => (s.artists = [...(s.artists || []), { name: '' }]));
    else if (act === 'add-step') this._commit((s) => (s.loop = [...(s.loop || []), { tipo: 'texto', contenido: '', render: 'letras', duracion: 10, letras: '' }]));
    else if (act === 'up') this._commit((s) => move(s[list], -1));
    else if (act === 'down') this._commit((s) => move(s[list], +1));
    else if (act === 'del') this._commit((s) => s[list].splice(i, 1));
    else if (act === 'reset-prompt') this._commit((s) => (s.prompt_estetica = ''));
    else if (act === 'tecla') {
      const k = ev.target.closest('[data-k]').dataset.k;
      if (!k.startsWith('arrow')) this.setActiveKey(k);
      this.onKey?.(k);
    }
    else if (act === 'lest-color') this._commit((s) => (s.loop_estilo = { ...(s.loop_estilo || {}), color_particulas: ev.target.dataset.color.toLowerCase() }));
    else if (act === 'swatch') this._commit((s) => (s.marca = { ...(s.marca || {}), acento: ev.target.dataset.color.toUpperCase() }));
    else if (act === 'open-logos') this.onOpenFolder?.('logos');
    else if (act === 'open-rec') this.onOpenFolder?.('grabaciones');
    else if (act === 'crono-hoy') {
      const f = this.$('[data-crono-fecha]');
      if (f) f.value = '';
      this.onCronograma?.('');
    } else if (act === 'crono-refresh') this.onCronograma?.(this.$('[data-crono-fecha]')?.value || '');
    else if (act === 'acreditaciones') this.onOpenPage?.('acreditaciones', 'https://www.flatfestival.org/acreditaciones');
    else if (act === 'crono-usar') this._useCrono(ev.target.closest('[data-g]').dataset.g);
    else if (act === 'rec-dir') this.onSetRec?.(this.$('[data-rec-on]').checked, this.$('[data-rec-dir]').value.trim());
    else if (act === 'reset-prompt-grilla') this._commit((s) => (s.prompt_grilla = ''));
    else if (act === 'test-grid') {
      this.$('[data-grid-preview]').textContent = 'Pidiendo la grilla…';
      this.onTestGrid?.(this.$('[data-grid-text]').value.trim());
    }
    else if (act === 'preview') this.onPreviewStyle?.(ev.target.dataset.stylePreview);
    else if (act === 'brand-font') {
      const input = Object.assign(document.createElement('input'), { type: 'file', accept: '.woff2,.woff,.ttf,.otf' });
      input.onchange = () => {
        const f = input.files?.[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => this._commit((s) => (s.marca = { ...(s.marca || {}), fuente: r.result, fuente_nombre: f.name }));
        r.readAsDataURL(f);
      };
      input.click();
    } else if (act === 'record') this.onRecord?.();
    else if (act === 'stop') this.onStop?.();
    else if (act === 'save-key') {
      const input = this.$('[data-key]');
      const key = input.value.trim();
      if (!key) return;
      if (!this.onSaveKey(key)) this.setKeyStatus({ ok: false, error: 'backend desconectado: abre start_mac.command' });
      else {
        input.value = '';
        this.$('[data-key-status]').textContent = 'guardando…';
      }
    } else if (act === 'scan') this.onScanLogos?.(this.getSettings().loop[i].carpeta);
    else if (act === 'del-logo') this._commit((s) => s.loop[i].imagenes.splice(+ev.target.dataset.k, 1));
    else if (act === 'upload-logos') {
      const input = Object.assign(document.createElement('input'), { type: 'file', accept: 'image/*', multiple: true });
      input.onchange = async () => {
        const files = [...(input.files || [])];
        const urls = await Promise.all(
          files.map((f) => new Promise((res) => {
            const r = new FileReader();
            r.onload = () => res(r.result);
            r.readAsDataURL(f);
          })),
        );
        this._commit((s) => (s.loop[i].imagenes = [...(s.loop[i].imagenes || []), ...urls]));
      };
      input.click();
    }
    else if (act === 'upload') {
      this.fileInput.value = '';
      this.fileInput.onchange = () => {
        const file = this.fileInput.files?.[0];
        if (!file) return;
        const r = new FileReader();
        r.onload = () => this._commit((s) => (s.loop[i].contenido = r.result));
        r.readAsDataURL(file);
      };
      this.fileInput.click();
    }
  }

  _input(ev) {
    const t = ev.target;
    if (t.matches('[data-pt-contraste]')) {
      this._setParticulas({ contraste: +t.value });
      return;
    }
    if (t.matches('[data-pt-color]')) {
      if (ev.type === 'change' || ev.type === 'input') this._setParticulas({ color: t.value.toLowerCase() });
      return;
    }
    if (t.matches('[data-pt-mezcla]')) {
      if (ev.type === 'change') this._setParticulas({ mezcla: t.checked });
      return;
    }
    if (t.matches('[data-channel2]')) {
      if (ev.type === 'change') {
        this.inputsSec = +t.value;
        this.onChannel2?.(+t.value);
        this.flashSaved();
      }
      return;
    }
    if (t.matches('[data-channel]')) {
      if (ev.type === 'change') {
        this.currentChannel = +t.value;
        this.peak = 0;
        this.onChannel?.(+t.value);
        this.flashSaved();
      }
      return;
    }
    if (t.matches('[data-device]')) {
      if (ev.type === 'change') {
        this.currentDevice = t.value;
        this._renderChannels();
        this.peak = 0;
        this.onDevice(t.value);
        this.flashSaved();
      }
      return;
    }
    if (t.matches('[data-prompt-grilla]')) {
      clearTimeout(this._promptGT);
      this._promptGT = setTimeout(() => {
        const v = t.value.trim();
        this._commit((s) => (s.prompt_grilla = v === (this.defaultPromptGrid || '').trim() ? '' : v), false);
      }, 500);
      return;
    }
    if (t.matches('[data-prompt]')) {
      clearTimeout(this._promptT);
      this._promptT = setTimeout(() => {
        const v = t.value.trim();
        this._commit((s) => (s.prompt_estetica = v === this.defaultPrompt.trim() ? '' : v), false);
      }, 500);
      return;
    }
    if (t.dataset.opt) {
      const k = t.dataset.opt;
      if (t.type !== 'checkbox') t.nextElementSibling.textContent = (+t.value).toFixed(2);
      this._commit((s) => (s[k] = t.type === 'checkbox' ? t.checked : +t.value), false);
      return;
    }
    if (t.dataset.style) {
      this._commit((s) => {
        const est = { activos: [], modo: 'llm', ...(s.estilos || {}) };
        const set = new Set(est.activos);
        if (t.checked) set.add(t.dataset.style);
        else set.delete(t.dataset.style);
        s.estilos = { ...est, activos: [...set] };
      }, false);
      return;
    }
    if (t.matches('[data-estmodo]')) {
      if (ev.type === 'input') return;
      this._commit((s) => (s.estilos = { ...(s.estilos || {}), modo: t.value }), false);
      return;
    }
    if (t.dataset.marca) {
      if (ev.type === 'input' && t.type === 'checkbox') return;
      this._commit((s) => (s.marca = { ...(s.marca || {}), [t.dataset.marca]: t.type === 'checkbox' ? t.checked : t.value }), false);
      return;
    }
    if (t.dataset.reparto != null) {
      const vals = this._repartoValues(this.getSettings());
      vals[+t.dataset.reparto] = +t.value;
      t.nextElementSibling.textContent = t.value;
      this._commit((s) => (s.cero = { ...(s.cero || {}), reparto: vals }), false);
      this._renderReparto(this.getSettings());
      return;
    }
    if (t.dataset.cero || t.dataset.brillo) {
      if (ev.type === 'input' && t.tagName === 'SELECT') return;
      const grp = t.dataset.cero ? 'cero' : 'brillo', k = t.dataset.cero || t.dataset.brillo;
      if (t.type === 'range') t.nextElementSibling.textContent = grp === 'brillo' ? (+t.value).toFixed(2) : t.value;
      this._commit((s) => (s[grp] = { ...(s[grp] || {}), [k]: t.type === 'range' ? +t.value : t.value }), false);
      return;
    }
    if (t.dataset.web) {
      if (ev.type !== 'change') return;
      this._commit((s) => (s.web_vista = { en_vivo: true, aviso: true, boton: true, ...(s.web_vista || {}), [t.dataset.web]: t.checked }), false);
      return;
    }
    if (t.matches('[data-ocultos]')) {
      if (ev.type !== 'change') return;
      const lista = [...new Set(t.value.split(',').map((x) => x.trim()).filter(Boolean))];
      this._commit((s) => (s.logos_ocultos = lista), false);
      return;
    }
    if (t.dataset.lest) {
      const k = t.dataset.lest;
      if (ev.type === 'input' && (t.tagName === 'SELECT' || t.type === 'checkbox')) return;
      if (t.type === 'range') t.nextElementSibling.textContent = (+t.value).toFixed(2);
      this._commit((s) => (s.loop_estilo = { ...(s.loop_estilo || {}), [k]: t.type === 'checkbox' ? t.checked : t.type === 'range' ? +t.value : t.value }), false);
      return;
    }
    if (t.dataset.muro) {
      const k = t.dataset.muro;
      if (t.type === 'range') t.nextElementSibling.textContent = t.value;
      if (ev.type === 'input' && t.tagName === 'SELECT') return;
      this._commit((s) => (s.muro = { ...(s.muro || {}), [k]: t.type === 'checkbox' ? t.checked : t.type === 'range' ? +t.value : t.value }), false);
      return;
    }
    if (t.dataset.cad) {
      if (ev.type === 'input' && t.tagName === 'SELECT') return;
      const k = t.dataset.cad;
      this._commit((s) => {
        const cad = this._cadence(s);
        if (k === 'preset') Object.assign(cad, { preset: t.value }, CADENCE_PRESETS[t.value] || {});
        else cad[k] = Math.max(0, +t.value || 0);
        s.cadencia = cad;
      }, k === 'preset');
      return;
    }
    if (t.matches('[data-voz]')) {
      this._commit((s) => (s.inicio_por_voz = t.checked), false);
      return;
    }
    if (t.matches('[data-umbral-voz]')) {
      this.$('[data-umbral-val]').textContent = Number(t.value).toFixed(2);
      this._commit((s) => (s.umbral_voz = +t.value), false);
      return;
    }
    if (t.matches('select[data-formato]')) {
      if (t.value === 'otro') {
        this.$('[data-formato-otro]').style.display = '';
        this.$('[data-formato-otro]').focus();
      } else this._commit((s) => (s.formato = t.value), false);
      return;
    }
    if (t.matches('[data-franjas]')) {
      if (ev.type === 'input') return; // se aplica al salir del campo o con Enter
      this._setFranjas(parseFranjas(t.value));
      return;
    }
    if (t.matches('[data-formato-otro]')) {
      if (/^\s*\d{3,5}\s*[x×X*]\s*\d{3,5}\s*(@\s*\d{1,5}\s*)?(\/\s*\*?\d{2,5}(\s*,\s*\*?\d{2,5})+\s*)?$/.test(t.value)) this._commit((s) => (s.formato = t.value.replace(/\s/g, '').replace(/^(\d+)[×*X]+(\d+)/, '$1x$2')), false);
      return;
    }
    if (t.matches('[data-dibujos]')) {
      this._commit((s) => (s.dibujos = t.checked), false);
      return;
    }
    if (t.dataset.sopt) {
      if (t.type === 'radio' && !t.checked) return;
      const k = t.dataset.sopt;
      this._commit((s) => (s[k] = t.value), false);
      if (k === 'forma_grilla' || k === 'grilla_preset') this._renderPresets(this.getSettings());
      if (k === 'dibujo_letras') this.$('select[data-sopt="tratamiento"]').disabled = t.value !== 'brillo';
      return;
    }
    if (t.matches('[data-rec-on]')) {
      if (ev.type === 'change') this.onSetRec?.(t.checked, this.$('[data-rec-dir]').value.trim());
      return;
    }
    if (t.matches('[data-rec-dir]')) return; // se aplica con «Usar esta carpeta»
    if (t.matches('[data-crono-fecha]')) {
      if (ev.type === 'change' && t.value) {
        this.$('[data-crono-info]').textContent = 'Leyendo el cronograma…';
        this.onCronograma?.(t.value);
      }
      return;
    }
    if (t.matches('[data-crono-i]')) {
      if (ev.type !== 'change') return;
      const g = t.closest('[data-g]').dataset.g;
      this.crono[g][+t.dataset.cronoI].usar = t.checked;
      this._cronoConfirm = '';
      this._renderCrono();
      return;
    }
    if (t.matches('[data-presentacion]')) {
      if (ev.type !== 'change') return;
      // cambia el título del loop: el paso de texto que tenía una presentación (o el primero de texto)
      const titulos = [...Object.values(PRESENTACIONES), 'UMBRAL'].map((x) => x.toLowerCase());
      const nuevo = PRESENTACIONES[t.value] || PRESENTACIONES.flat;
      this._commit((s) => {
        s.presentacion = t.value;
        const loop = s.loop || [];
        let i = loop.findIndex((st) => st && st.tipo === 'texto' && titulos.includes(String(st.contenido || '').trim().toLowerCase()));
        if (i < 0) i = loop.findIndex((st) => st && st.tipo === 'texto');
        if (i >= 0) loop[i] = { ...loop[i], contenido: nuevo, letras: nuevo.toUpperCase() };
      });
      return;
    }
    if (t.matches('[data-curaduria]')) {
      clearTimeout(this._curT);
      this._curT = setTimeout(() => this._commit((s) => (s.curaduria = t.value.trim()), false), 500);
      return;
    }
    const field = t.dataset.field;
    const item = t.closest('.item');
    if (!field || !item) return;
    const i = +item.dataset.i;
    if (field === 'artist') {
      this._commit((s) => (s.artists[i].name = t.value), false);
      return;
    }
    if (field === 'imagen') {
      this._commit((s) => (s.artists[i].imagen = t.value.trim() || undefined), false);
      return;
    }
    if (field === 'tecla') {
      if (ev.type !== 'input') return;
      const k = t.value.trim().toLowerCase().slice(0, 1);
      if (k && (RESERVED_KEYS.has(k) || !/^[\p{L}\p{N}]$/u.test(k))) {
        this._keyMsg = RESERVED_KEYS.has(k) ? `La tecla ${k.toUpperCase()} es del show (C, D, F, S, P, T, L, 0, 5): elegí otra.` : 'Sólo una letra o un número.';
        this.render();
        return;
      }
      this._commit((s) => (s.artists[i].tecla = k || undefined));
      return;
    }
    if (field === 'animacion') {
      if (ev.type === 'change') this._commit((s) => (s.artists[i].animacion = t.value || undefined), false);
      return;
    }
    if (ev.type === 'input' && (field === 'tipo' || field === 'render')) return; // los select llegan por change
    const rerender = field === 'tipo';
    this._commit((s) => {
      const st = s.loop[i];
      if (field === 'duracion') st.duracion = Math.max(2, +t.value || 10);
      else if (field === 'por_pagina') st.por_pagina = Math.max(1, +t.value || 8);
      else if (field === 'monocromo') st.monocromo = t.checked;
      else if (field === 'contenido' && t.readOnly) return;
      else st[field] = t.value;
      if (field === 'tipo') {
        st.render = st.tipo === 'logos' ? 'imagen' : 'letras';
        if (st.tipo === 'logos') Object.assign(st, { carpeta: st.carpeta || 'logos/otros', imagenes: st.imagenes || [], por_pagina: st.por_pagina || 8, monocromo: st.monocromo ?? true });
      }
    }, rerender);
  }
}
