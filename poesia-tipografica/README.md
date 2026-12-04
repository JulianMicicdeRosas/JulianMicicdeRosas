# FLAT · proyección en vivo

Programa de proyección en vivo del festival **FLAT** (antes se llamaba «UMBRAL»; el título del loop ahora dice **FLAT**) (basado en *Poesía
Tipográfica*). Salida por defecto: **8400 × 690 en tres paredes** (oeste 3175 · norte 1775 · este 3450).

Instalación interactiva para proyección mural. Una persona lee poemas frente a un micrófono; cada letra pronunciada
nace en la pared en el instante en que se dice y, verso a verso, las mismas letras se reorganizan en **caligramas
vivos** (una luna, un ojo, un árbol dibujados con el verso recorriendo su contorno y un *halftone* tipográfico en su
volumen) o en **composiciones simbólicas** herederas de Camille Utterback (*Text Rain*), Rafael Lozano-Hemmer
(*Subtitled Public*), Charles Sandison y Jeffrey Shaw.

```
 micrófono ─► server.py ──────────── ws://localhost:8765 ─────────────► Three.js (kiosk)
               │ AudioEngine   RMS + FFT cada 10 ms ─────── audio_reactive ─► temblor / eje Z / escala (shader)
               │ Realtime      OpenAI (sólo transcripción) ─ word_delta ─────► letras nacen en el subtítulo
               │                                            verse_completed ─► el verso se libera al campo
               └ ArtDirector   Ollama → DeepSeek → heurística art_direction ─► caligrama / física / paleta
```

## Estructura

```
poesia-tipografica/
├── server.py             Backend: audio, OpenAI Realtime, director de arte (LLM), WebSocket local
├── requirements.txt
├── .env.example          Toda la configuración del backend
├── package.json          Vite + Three.js + fuentes empaquetadas (funciona sin internet)
├── vite.config.js
├── index.html
├── start_mac.command     Arranque completo en macOS (doble clic)
├── start_instalacion.bat Arranque completo en Windows (backend + frontend + Chrome kiosk)
├── reproyectar.bat      Re-proyección de una sesión grabada (también reproyectar_mac.command)
├── start_instalacion_8400.bat / reproyectar_8400.bat     Tres paredes: 8400 × 690 (oeste · norte · este)
├── start_instalacion_13480.bat / reproyectar_13480.bat   Lo mismo en 13480 × 1080 sin los primeros 1920 px
├── start_instalacion_1920x690.bat / reproyectar_1920x690.bat   Una sola pantalla de 1920 × 690
│                         (Mac: start_mac_1920x690.command / reproyectar_mac_1920x690.command)
├── start_obs_charlas.bat / reproyectar_obs_charlas.bat   Charlas y Talleres para OBS + Resolume (8400 × 690, sin abrir Chrome)
├── obs/                  Perfil y colección de escenas de OBS para importar (ver docs/OBS-RESOLUME-CHARLAS.md)
├── abrir_pantalla.bat   Abre Chrome / Edge (pregunta pantalla completa o ventana) con el formato del lanzador
├── public/loop/          Imágenes del loop (flat.png) y public/loop/sponsors/ (todos los logos)
└── src/
    ├── main.js           Escena, cámara orbital, bucle, conexión al backend, simulador, teclado
    ├── show.js           Estados de la noche: loop → artista → poema / palabras
    ├── configPanel.js    Panel C: atajos, micrófono + vúmetro, artistas, loop, prompt, estética
    ├── pointCloud.js     Nube de puntos estilo TouchDesigner (morph en GPU)
    ├── logos.js          Grilla de logos adaptativa (limpieza de fondo, monocromo, paginación)
    ├── shaders.js        GLSL de glifos instanciados (reactividad acústica) + pase de grano/aberración
    ├── glyphAtlas.js     Atlas tipográfico dinámico en Canvas 2D (Cormorant Garamond + IBM Plex Mono)
    ├── typeField.js      Motor de partículas: 12 000 letras, 1 draw call, 4 físicas, caligramas, subtítulo vivo
    ├── svgSampler.js     SVG path → máscara 512² → luz volumétrica → puntos de contorno (con tangente) e interior
    ├── shapeLibrary.js   20 figuras de respaldo (luna, ojo, pájaro, árbol, mano…)
    ├── localDirector.js  Director heurístico en el navegador + normalización del contrato art_direction
    ├── debugPanel.js     Panel de calibración (tecla D)
    ├── postfx.js         UnrealBloom contenido + grano + aberración cromática
    ├── socket.js         WebSocket con reconexión
    └── style.css
```

## Puesta en marcha en Mac (MacBook Air, Apple Silicon)

Una sola vez, en Terminal:

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"   # si no tienes Homebrew
brew install python@3.12 node
brew install ollama            # opcional: director de arte local (Metal, muy rápido en chips M)
brew install --cask google-chrome   # si no tienes Chrome
git clone -b claude/lucid-goldberg-asyjj8 https://github.com/JulianMicicdeRosas/JulianMicicdeRosas.git ~/ciclo-flat   # fuera del Escritorio/iCloud
```

Después, cada noche: **doble clic en `poesia-tipografica/start_mac.command`** (la primera vez: clic derecho →
Abrir, porque macOS bloquea scripts descargados). El script:

1. crea `.venv`, instala dependencias y compila el frontend si hace falta;
2. la primera vez **pide la clave de OpenAI** (sin mostrarla) y la guarda en el **Llavero de macOS**, fuera de la
   carpeta: actualizar o volver a descargar el proyecto no la borra. También se puede pegar o cambiar en el
   **panel C → Clave de OpenAI** (si falta, el panel se abre solo);
3. arranca Ollama y descarga el modelo si falta (`OLLAMA_MODEL`, por defecto `qwen2.5:7b`; con 8 GB de RAM
   usar `qwen2.5:3b`);
4. arranca backend y frontend, **impide que la Mac se duerma** (`caffeinate`) y abre Chrome en kiosk;
5. al cerrar la ventana de Terminal se apaga todo. Logs en `logs/`.

Notas de macOS:

- **Permiso de micrófono**: la primera vez macOS pregunta si Terminal puede usar el micrófono → Permitir. Si se
  negó, macOS no da error: entrega silencio. El panel C lo detecta («silencio absoluto») y dice dónde activarlo:
  Ajustes del Sistema → Privacidad y seguridad → Micrófono → Terminal.
- **Proyector**: Chrome kiosk se abre en la pantalla principal. En Ajustes del Sistema → Pantallas, marca el
  proyector como pantalla principal (o usa duplicar). Conviene cerrar la tapa sólo con cargador conectado.
- **Rendimiento**: la MacBook Air no tiene ventilador; tras horas de show baja la frecuencia por temperatura. La
  app tiene **calidad adaptativa**: si los FPS bajan de 48 reduce resolución interna y cantidad de puntos, y los
  recupera cuando sobra margen (se ve en el panel D, «calidad»). En Mac la resolución interna se limita a 1.25×
  (Retina) para no calentar de más. Recomendado: enchufada, modo de bajo consumo apagado.
- Micrófonos USB o interfaces de audio aparecen en el panel C (host «Core Audio»). Si el dispositivo no acepta
  24 kHz, el backend lo abre a 48 kHz y remuestrea solo.

### Si no transcribe (problemas frecuentes)

Doble clic en **`diagnostico_mac.command`** (en Windows: `.venv\Scripts\python server.py --check`). Prueba la
clave contra OpenAI, graba 2 s del micrófono y dice qué falla. En los paneles D y C también se ve el motivo.

| Síntoma | Causa | Solución |
| --- | --- | --- |
| micrófono: `silencio` | macOS no dio permiso a Terminal (entrega ceros, no error) | Ajustes del Sistema → Privacidad y seguridad → Micrófono → activar Terminal; cerrar Terminal con Cmd+Q y reabrir. Si no aparece: `tccutil reset Microphone com.apple.Terminal` |
| openai: `error — clave rechazada (401)` | clave inválida o revocada | crear otra en platform.openai.com/api-keys y reemplazarla en `.env` |
| openai: `error — … (429)` / `insufficient_quota` | sin saldo | cargar crédito en Billing |
| openai: `error — unknown_parameter …` | variante de API no aceptada | automático: el backend prueba la otra (`OPENAI_REALTIME_API=auto`) |
| openai: `error — model_not_found` | modelo no habilitado en la cuenta | `TRANSCRIPTION_MODEL=gpt-4o-mini-transcribe` en `.env` |

## Puesta en marcha (Windows 10/11)

Lo más simple: descomprimir el ZIP y hacer doble clic en **`start_instalacion.bat`**. Si faltan Python o Node.js
los instala con winget (luego pide cerrar y volver a abrirlo); después prepara todo, compila y abre Chrome en kiosk.
La clave de OpenAI se pega en el panel C (tecla C) y queda fuera del programa. El logo de FLAT se copia solo desde
Descargas (`FLAT-Logo*.png`). Si algo falla: **`diagnostico_windows.bat`** (en Mac, **`diagnostico_mac.command`**):
prueba la clave de OpenAI, graba 5 s del micrófono (hay que decir una frase), **los manda a OpenAI y muestra lo que
transcribió** (la cadena completa del show) y prueba la conexión con la página web en vivo.

Requisitos (manual): Python 3.10+, Node.js 18+, Google Chrome, y opcionalmente [Ollama](https://ollama.com).

Notas de Windows:
- Sin internet en la sala el arranque no se frena: si las dependencias ya están instaladas, sigue.
- Si quedó abierta una ejecución anterior (o una re-proyección), el lanzador la cierra antes de arrancar.
- Sin Chrome se usa Microsoft Edge en modo kiosk.
- La carpeta de la muestra es la de **Documentos** que informa Windows (también si está en OneDrive).
- La clave de OpenAI queda en `C:\Users\<usuario>\.poesia-tipografica\openai_key` (fuera del programa).

**Ensayo sin micrófono**: `.venv\Scripts\python server.py --audio-archivo voz.wav` hace entrar un .wav (en bucle,
a tiempo real) exactamente por el camino de la placa de audio: análisis, arranque por voz en las placas, envío a
OpenAI y grabación de la sesión. Sirve para ensayar el show completo con una lectura grabada.

```bat
copy .env.example .env          :: opcional: el arranque lo crea solo. La clave se pega en el panel C
py -3 -m venv .venv
.venv\Scripts\pip install -r requirements.txt
.venv\Scripts\python server.py --list-devices   :: elegir el micrófono → AUDIO_DEVICE en .env

ollama pull qwen2.5:7b          :: o llama3.1:8b (OLLAMA_MODEL en .env)

npm install
npm run dev                     :: desarrollo: http://127.0.0.1:5173
```

Producción: `start_instalacion.bat` compila el frontend, abre el backend minimizado y lanza Chrome en
`--kiosk` contra `http://127.0.0.1:5173/` (lo abre `abrir_pantalla.bat`, que comparten el show y la re-proyección).
Para 13480 × 1080, ver «Versión 13480 × 1080» más abajo. Para la sala:

- Windows: desactivar suspensión de pantalla, notificaciones y "mejoras de audio" del micrófono (Configuración →
  Sonido → Propiedades del dispositivo). El supresor de ruido de Windows recorta las colas de los versos.
- Proyector: modo de imagen sin "realce dinámico de negros". El fondo es `#000000` y el grano/aberración están
  anclados a la luz: un píxel negro sale exactamente negro, el rectángulo del proyector desaparece.
- GPU: con una gráfica dedicada se sostienen 60 FPS con 12 000–15 000 glifos. En integradas, `?pool=8000&dpr=1`.

### Equipo de prueba: RTX 3070 Ti + Focusrite Scarlett 18i20 (2.ª gen.)

**Placa de video.** El lanzador abre Chrome forzando la GPU de alto rendimiento. Si el equipo también tiene video
integrado, conviene fijarlo a mano: Configuración de Windows → Sistema → Pantalla → Gráficos → Chrome → «Alto
rendimiento» (o Panel de control de NVIDIA → Programas → Chrome → «Procesador NVIDIA de alto rendimiento»). Con una
3070 Ti la calidad adaptativa queda siempre en «alta»; si se quiere más densidad: `http://127.0.0.1:5173/?pool=16000`.
En el Panel de NVIDIA, «Sincronización vertical: activada» para Chrome evita cortes en el proyector.

**Placa de audio.** Instalar el driver de Focusrite (Focusrite Control) y fijar la frecuencia en **48 kHz** (el
programa remuestrea a 24 kHz). En Windows la placa aparece varias veces (MME, DirectSound, WASAPI, WDM-KS) y, según
el driver, como pares de entradas («Analogue 1 + 2», «Analogue 3 + 4»…) o como un único dispositivo de 18 entradas.
En el panel C → Micrófono:

1. Elegir el dispositivo Focusrite del tipo **MME** o **Windows WASAPI** (WDM-KS suele fallar).
2. Debajo de «Entrada de la placa» aparece **una barra por cada entrada de la placa**, midiendo todas a la vez (el
   programa abre todas las entradas y manda al show sólo la elegida). Hablar al micrófono y **hacer clic en la barra
   que se mueve**: ésa queda elegida al instante (sin reabrir la placa) y se guarda. En «Analogue 3 + 4» la entrada 1
   es la 3 de la placa y la 2 es la 4; en el dispositivo de 18/20 entradas es el número directo.
3. **Dos micrófonos a la vez** (mic 1 y mic 2): en «+ segunda entrada» elegir la otra (o Shift + clic en su barra);
   las dos se suman y van juntas al show y a la grabación. Shift + clic de nuevo la saca. También en `.env`:
   `AUDIO_CHANNEL2=2`.
4. `diagnostico_windows.bat` hace lo mismo desde la consola (2 s de grabación con el nivel de cada entrada).

Micrófono de condensador: activar **48V** en la placa. Ganancia: que la voz normal pique entre −18 y −10 dBFS; sin
«Air» ni «Inst». Desactivar en Windows las «mejoras de audio» de la Focusrite. También se puede fijar en `.env`:
`AUDIO_DEVICE=Focusrite` y `AUDIO_CHANNEL=1`.

## Formato de salida

Panel C → **Formato de salida**: **8400 × 690 en tres paredes** (por defecto), 1920 × 690, 1024 × 768, 1822 × 737, 1920 × 1080, pantalla completa u
otro («ancho x alto»). Con formato fijo todo se compone para esa proporción y se centra en la ventana; lo que sobra
queda negro. El muro de palabras, el título, los nombres y la transcripción quedan centrados en el cuadro.

Con **«@N»** los primeros N px del ancho no se usan: `13480x1080@1920` es una salida de 13480 × 1080 donde el
primer proyector (a la izquierda) está apagado. Todo se compone y se centra en los 11560 × 1080 restantes; la franja de
la izquierda queda negra. Los paneles C y D también se abren dentro de la parte visible.

### Charlas y Talleres por OBS + Resolume (que no se pixele)

Configuración guardada y paso a paso en **[`docs/OBS-RESOLUME-CHARLAS.md`](docs/OBS-RESOLUME-CHARLAS.md)**: lanzador
`start_obs_charlas.bat` (no abre Chrome y copia la dirección para OBS), perfil y escena de OBS para importar (carpeta
`obs/`: lienzo y salida 8400 × 690, 60 cuadros, RGBA, fuente de navegador 8400 × 690 a 60 cuadros) y los valores de
Resolume (composición 8400 × 690, Spout, slices de las tres paredes). La regla: 8400 × 690 en todos los eslabones, sin
escalar en el medio. Dentro de OBS el show se dibuja píxel a píxel y nunca baja su calidad (antes, con los 30 cuadros
de la fuente de OBS, la calidad adaptativa bajaba la resolución interna hasta el 60 %). En la dirección:
`presentacion=flat|charlas|vertice` fija la presentación (`umbral`, de las direcciones viejas, vale como `flat`), `obs=1` el modo OBS y `atlas=2048` vuelve a las letras de antes
si la placa tiene poca memoria.

### Versión 1920 × 690

Una sola pantalla o proyector de 1920 × 690 (sin paredes: todo se compone en ese cuadro, con el título, los logos y el
logo de FLAT de la tecla 0 en su lugar de siempre). Tres maneras:

- **Windows:** doble clic en **`start_instalacion_1920x690.bat`** (y **`reproyectar_1920x690.bat`** para re-proyectar).
- **Mac:** **`start_mac_1920x690.command`** (y **`reproyectar_mac_1920x690.command`**).
- **Con cualquier lanzador:** panel C → Formato de salida → «1920 × 690» (queda guardado).

Los lanzadores de 1920 × 690 fijan el formato (manda sobre el panel C) y preguntan **P** = pantalla completa (si la
pantalla es más alta, el cuadro queda centrado con franjas negras arriba y abajo) o **V** = ventana de 1920 × 690 desde
la esquina 0,0 (si va en otra pantalla, cambiar `FLAT_VENTANA=x,y,ancho,alto` en el lanzador). Los lanzadores de Mac
ahora también entienden `FLAT_FORMATO` y `FLAT_VENTANA`, como los de Windows.

### Versión 13480 × 1080 (PC)

Doble clic en **`start_instalacion_13480.bat`** (y **`reproyectar_13480.bat`** para re-proyectar). Hacen lo mismo que
los normales, pero fijan el formato desde el lanzador (manda sobre el panel C, que lo avisa) y el programa reserva más
letras para el telón, que a esa proporción tiene cuatro veces más columnas que en el FLAT.

- Por defecto los **primeros 1920 px no se ven** (`13480x1080@1920`). Si ese proyector se usa, editar
  `start_instalacion_13480.bat` y `reproyectar_13480.bat` y dejar `set FLAT_FORMATO=13480x1080` (o elegir «13480 ×
  1080 completo» en el panel C si se arranca con el lanzador común).
- Al abrir, el lanzador pregunta **pantalla completa o ventana** (ver abajo). Pantalla completa necesita que Windows
  vea **una sola pantalla de 13480 × 1080** (NVIDIA Surround o un procesador de video wall). Si Windows ve los
  proyectores como pantallas separadas (escritorio extendido), elegir **ventana**: abre una ventana de 13480 × 1080
  desde la esquina 0,0 que cruza todas (si el primer proyector no está en 0,0, cambiar `FLAT_VENTANA=x,y,ancho,alto`
  en el .bat). La ventana conserva la barra de título.
- Panel C → Formato de salida muestra cuánto mide la ventana: tiene que decir 13480 × 1080.
- La placa de video tiene un máximo de 16 384 px por lado: si Windows usa escalado (125 %, 150 %), el programa baja
  la resolución interna lo justo para entrar. Conviene escala 100 % en esa pantalla.
- La velocidad de la partitura (7) y los tamaños de letra dependen del alto, así que en el formato ancho se lee igual;
  sólo hay más espacio a los costados.
- Si se elige un formato más ancho en el panel C (sin el lanzador), la página se recarga sola una vez para reservar
  más letras.

### Sigue animando con Alt+Tab

El show no se frena aunque se cambie de ventana (Alt+Tab / Cmd+Tab), quede otra encima o se minimice: los lanzadores
abren Chrome sin el ahorro de energía para ventanas tapadas o en segundo plano, y el programa tiene además un reloj de
respaldo (un worker) que sigue moviendo la animación, el loop y los temporizadores si el navegador deja de dar cuadros.
La transcripción y la grabación las hace el backend, así que tampoco dependen de la ventana. Si se abre el show a mano
en un Chrome común, igual sigue gracias al reloj de respaldo.

### Si se corta la transcripción o la imagen

En la tecla 0 la pantalla está negra salvo las palabras dichas, el logo de FLAT abajo a la izquierda y, abajo a la
derecha, el carrusel «Esto es posible gracias a» con todos los logos del loop de a uno y su rol (como en
flatfestival.org), con su logo del mismo alto y a la misma altura que el de FLAT. Los dos entran armándose y las palabras nunca se ponen encima. Si no llega transcripción, sólo quedan los logos. Para que
eso no pase (o dure lo menos posible):

- **OpenAI se corta, expira o se cuelga** (conectado pero sin responder): se detecta en ~20 s y se reconecta en ~1 s.
  Si además hay voz en el micrófono y OpenAI no manda nada en 30 s, se fuerza la reconexión. Lo dicho durante el
  corte no se transcribe (sí queda en la grabación de la sesión).
- **La placa de video se reinicia** (se reconecta un proyector, cambia la resolución, el driver se recupera de un
  cuelgue): la página se recarga sola y vuelve a la misma escena (la 0 sigue en la 0, grabando).
- **El micrófono se desconecta**: se reabre solo apenas vuelve.
- **Aviso al operador** (nunca en la pared): el título de la ventana —que se ve en la barra de tareas y en Alt+Tab—
  pasa a «⚠ transcripción reconectando», «⚠ sin transcripción» o «⚠ micrófono sin señal» mientras dure el problema;
  el detalle está en el panel C. «Sin transcripción» que no se va suele ser la clave o el saldo de OpenAI (panel C).
- Ojo con **S**: detiene la grabación (lo dicho deja de transcribirse) y en la 0 la pantalla queda como está.

### Pantalla completa o ventana

Todos los lanzadores (Windows y Mac, show y re-proyección) preguntan al abrir el navegador: **P** = pantalla completa
(kiosk, sin bordes) · **V** = ventana (la de 13480 × 1080 en los lanzadores de 13480; si no, una ventana común de
1600 × 900 que se puede mover y agrandar, y `F` la pone en pantalla completa). Sin respuesta en 10 s abre en pantalla
completa, así el arranque sin operador sigue funcionando. Para no preguntar: variable `FLAT_MODO=P` o `FLAT_MODO=V`.


### Tres paredes: 8400 × 690 (oeste 3175 · norte 1775 · este 3450)

La salida es un solo cuadro de 8400 × 690 que recorre tres paredes contiguas. Mirando de frente: a la izquierda la
pared **oeste** (3175 px), al frente la **norte** (1775 px) y a la derecha la **este** (3450 px). En el panel C y en
`FLAT_FORMATO` se escribe `8400x690/3175,1775,3450` (con `/A,B,C` = anchos de cada pared, de izquierda a derecha).

- **Pared de frente (norte):** ahí van el título del loop, los logos de los sponsors, el logo de FLAT del cierre (Z),
  los nombres de los disertantes, el verso en vivo de la clásica (1), los dibujos por oración y el logo de FLAT fijo de
  la tecla 0. Es una pared de 1775 × 690 (casi la misma proporción que la pantalla del FLAT), así que todo eso se compone
  como antes, pero en el frente.
- **Todo el recorrido (las tres paredes):** el telón de texto, el muro de palabras (2, 3), el sedimento (6), la
  partitura (7, corre de una pared a otra) y la lluvia de letras.
- **Esquinas:** ninguna palabra queda partida en un rincón (las columnas de las esquinas están bloqueadas para el muro,
  el sedimento, las palabras grandes y el telón). En la 0 y la 4, cada figura de palabras va entera en una pared (la
  mitad de las veces, en la de frente) y las líneas que las unen nunca cruzan de una pared a otra.
- Si la pared de frente fuera otra, se marca con `*`: `8400x690/*3175,1775,3450` pone el frente a la izquierda.
- Con el lanzador común (`start_instalacion.bat`) ya sale en este formato (es el de fábrica); la ventana o la pantalla
  completa tiene que medir 8400 × 690 para que cada pared caiga en su lugar. Panel C → Formato de salida muestra cuánto
  mide la ventana.

## Forma de las ilustraciones

Panel C → Grilla de texto. La imagen se arma en tres pasos: **fuente → tonos → tratamiento**, y se compone con las
letras del muro: cada letra se enciende según el tono de la imagen en su lugar (no sólo prendida / apagada).

**Forma (fuente)** — «Ver el prompt exacto que se envía» muestra el pedido completo al LLM:

| Forma | Qué pide al LLM | Cómo se ve |
| --- | --- | --- |
| **Dibujada por el LLM** (por defecto, formato «Composición») | una composición levemente abstracta de 12–40 elementos con tono: manchas, anillos, arcos, trazos, polígonos y vacíos | el programa la dibuja en grises y le aplica el tratamiento |
| **Silueta de emoji** | el concepto y un emoji | se calca la silueta del emoji y pasa por el tratamiento (más literal) |
| **Letras transcriptas** | arte ASCII de 30 × 64 sólo con las letras de lo dicho | se muestra tal cual, letra por letra (sin tratamiento) |

**Tratamiento** (cómo se dibuja con las letras): *Variado* (cambia en cada imagen) o fijo, o que lo elija el LLM:

- **Topografía**: curvas de nivel de la forma — el borde en el rosa de la marca, anillos interiores que siguen las
  capas y dos o tres ondas hacia afuera. La figura emerge de líneas concéntricas.
- **Luz y grano**: todas las letras de la forma, con brillo según la profundidad (núcleo pleno, borde que se apaga),
  grano y un halo tenue.
- **Erosión**: la forma se deshace por el borde, se agrieta y suelta restos hacia un lado (como ceniza al viento).
- **Eco**: la forma repetida en ecos que se desvanecen, con bandas desplazadas (tiempo, movimiento).
- **Silueta**: la forma plena con sus grises y el borde de las masas en acento.

Todo es determinista: la misma estrofa produce la misma imagen (la re-proyección es idéntica). El muro tiene 40 filas
(resolución de la imagen) y el programa usa 18 000 letras (`?pool=` para cambiarlo).

**Formatos de dibujo** (Forma = «Dibujada por el LLM»), para comparar con «Probar»:

1. **Composición abstracta en capas** (recomendado): 12–40 elementos con tono (elipses, anillos, arcos, trazos,
   polígonos, vacíos) en un lienzo 100 × 100; levemente abstracta, con referencias de dibujo (Klee, Gego, Mira
   Schendel, León Ferrari). El programa la dibuja en grises.
   **Figuras geométricas (silueta)**: lo mismo pero sólo para una silueta plena.
2. **Coordenadas por fila (tramos)**: `[fila, desde, hasta]` por cada tramo de figura.
3. **Filas de # y .** (clásico): la grilla escrita tal cual.
4. **Filas numeradas con regla**: cada fila con su número y una regla de columnas para no perder la cuenta.
5. **Plan y después dibujo**: primero describe partes, proporciones y posición; después dibuja siguiendo el plan.
6. **Arte ASCII con rampa de densidad** `" .:-=+*#%@"`: los tonos densos se toman como figura.

Por qué estos formatos: los modelos de lenguaje pierden la posición en 2D cuando escriben carácter por carácter;
pedir coordenadas o figuras geométricas y que el programa dibuje es lo que mejor resultado da según lo publicado
(ASCIIEval, ICLR 2026; SVE-ASCII, arXiv 2603.14505; notas sobre «code canvas» y coordenadas en lugar de dibujo).
Los formatos 3–6 son las variantes de prompt directo más usadas, para comparar.

El prompt de la grilla es corto y limpio: sólo pide lo que el programa usa (figura, la forma, física, palabras clave
y duración). El texto de «Cómo elegir la imagen» es el editable del panel; la curaduría se agrega si existe.
El muro tiene 34 filas, el borde de la forma va en el acento de la marca y mientras hay una ilustración
casi no caen letras sueltas.

## Si la grilla de texto falla

«Probar» (panel C → Grilla de texto) muestra por qué no sirvió la grilla del modelo (vacía, casi llena, formato raro…).
El servidor la limpia (acepta otros caracteres, la recentra y la escala) y, si igual falla, hace un segundo pedido
corto sólo de la grilla. Si eso también falla, se usa la silueta SVG que el modelo manda de respaldo, y si no hay,
la figura de la biblioteca. En modo palabras (T) las ilustraciones también se calan en el muro.

## Placa del artista · tamaños en grilla · tecla 0

**Cronograma del día (flatfestival.org)**: al arrancar, el programa se fija qué día es y lee el cronograma publicado
en flatfestival.org (la misma pestaña «WEB · Programa (VERSIÓN FINAL)» de la planilla que lee la web; sólo lo que
está publicado). Lo vuelve a mirar cada 30 min y, sin internet, usa la última copia (`Documentos/Ciclo FLAT/cronograma.csv`).
En panel C → **Cronograma del día** aparece la propuesta de placas:

- **Ciclo Umbral**: una placa por lector, en el orden del cronograma, y una para quien hace el desmontaje.
- **Charlas y talleres**: una placa por actividad, con sus disertantes («Gabriela Bazán y Iván Vidal»), en orden de
  horario. Lo que es en otra sala (Espacio de taller, teatros) viene sin tildar.
- Al lado de cada nombre, la tecla que le tocaría (1 … 9 y después letras); destildar uno corre las teclas.
- **Usar estas placas** reemplaza la lista de Artistas, pone la presentación que corresponde (FLAT o Ciclo de charlas
  y talleres FLAT) y cambia el título del loop. Si había otros nombres cargados, pide un segundo clic. Después se puede
  corregir todo a mano en Artistas.
- **Día**: para preparar otro día; **Hoy** vuelve a hoy. Abajo se listan las otras actividades de ese día.
- **Ver acreditaciones ↗** abre www.flatfestival.org/acreditaciones en el navegador común de la compu (no en la pared).

El nombre de la placa es el del cronograma sin lo que va entre paréntesis («Francisco Erian (Diadema)» → «Francisco
Erian»). Si el cronograma cambia de lugar: `CRONOGRAMA_URL=` en `.env` (un CSV con columnas Fecha, Inicio, Actividad,
Tipo, Artistas / participantes, Sede / sala, Ciclo y Publicar en la web).

**Disertantes y sus teclas**: en panel C → Artistas se escribe el nombre de cada disertante y **la tecla que muestra
su placa** (una letra o un número). Vacía = su número de orden (1 … 9). No se pueden usar C, D, F, S, P, T, L,
Z ni 0 (son del show): el panel lo avisa; si dos comparten tecla, se marca en rojo y sólo funciona la primera.

**Placas en imagen (diapositivas del día)**: una tecla de artista puede mostrar una imagen en lugar del nombre (campo
«placa» en panel C → Artistas, p. ej. `placas/2026-12-04/01-clinica-de-vj-munir-ots-acolor-y-dogrush.jpg`). La placa
ocupa toda la pared de frente y **se arma**: letras que llegan volando a su lugar y la imagen aparece celda por celda con
glitch. De una placa a otra pasa con glitch; al ir a la tecla 0 (o a S, T, L…) **se desarma**: las partes con luz se
vuelven letras que saltan y caen, y recién después entran los logos del 0. Las del 4/12 (Conexión Sonora, 8 placas) ya
están en `public/placas/2026-12-04/` y el panel C → Cronograma del día las propone primero («Placas del día» → «Usar
estas 8 placas»: teclas 1 … 8, sin cambiar la presentación del loop). **Ese día se cargan solas** en Artistas la
primera vez que el programa lee el cronograma, en el orden del line-up del PDF (1 Clínica de VJ · 2 Ableton Live 13 ·
3 Soundexile · 4 Locyfer · 5 Kamishibai · 6 Remigi y Gapp · 7 Te voy a hacer bailar · 8 Brindis); si después se
cambian a mano, quedan como se dejaron. Para otro día:
`node tools/placas_dia.cjs --origen <carpeta con las diapositivas> --destino public/placas/<fecha>` (los textos de cada
placa están al principio del archivo) y volver a compilar.

**Placa del artista**: primero se ve el nombre sobre el muro. **Los primeros 3 s no se transcribe nada**
(presentación, aplausos: ni la voz dispara ni ese audio llega a OpenAI). Después, cuando la persona **empieza a
hablar** (o se aprieta S), arranca su animación. Cada tecla numérica tiene la suya (5 repite Clásica, 8 Muro y 9 Constelación);
con una letra se reparten por orden. En el panel C cada artista puede fijar otra (el menú muestra cuál le toca en
automático):

| N.º | Animación | Qué se ve |
| --- | --- | --- |
| 1 | **Clásica** | el nombre se borra; muro de texto con la transcripción y dibujos calados en el muro |
| 2 | **Muro** | toda la placa se borra; cada palabra dicha en la grilla en tamaños de 1× a 12× (las grandes sólo para palabras con peso); al saturar se rompen las más viejas; **un dibujo por oración** hecho con lo dicho |
| 3 | **Cruce** | como Muro, pero la mitad de las palabras van en vertical, como un crucigrama |
| 4 | **Constelación** | toda la placa se borra; hasta 14 palabras unidas por líneas finas que arman figuras y se rompen con glitch; un dibujo por oración |
| 6 | **Sedimento** | cada palabra cae a saltos y se apoya sobre las anteriores, rellenando los valles, como estratos geológicos (1× a 5×). Cuando la pila llega a la mitad de la pantalla, el estrato más viejo (el de abajo) se desarma con glitch y todo baja un escalón; un dibujo por oración arriba de la pila |
| 7 | **Partitura** | cinco carriles horizontales (tamaños 1×, 3×, 2×, 5×, 1×) que se deslizan de derecha a izquierda a distinta velocidad —las grandes, lentas—; cada palabra entra en el carril de su tamaño, como una partitura o un subtitulado que corre; si un carril se atrasa, acelera hasta ponerse al día; un dibujo por oración de fondo |

En las animaciones con dibujo, las palabras que lo tapan se rompen para que se lea.

**Las palabras no se superponen**, en ninguna escena: cada palabra busca un lugar libre y, si no hay, se rompen las
más viejas que estorban. Debajo de cada palabra (y del verso en vivo) el telón y el dibujo se apagan; las letras que
caen pasan por detrás; las palabras grandes del muro no se ponen sobre el verso, el nombre, el dibujo ni otra palabra
(y si algo nuevo aparece debajo, se rompen); lo que se está borrando con glitch (el nombre de la placa, el telón) se
apaga en el acto si queda debajo de una palabra nueva.

Se ajusta en panel C → Micrófono («Placa del artista…» y «Nivel de voz para arrancar»); el comienzo de lo dicho no se pierde
(el backend guarda el último segundo y medio de audio).

**Tecla 0 — sólo transcripción**: se apaga todo en su lugar (sin polvo que cae) y graba. Cada palabra dicha aparece
alineada a la grilla, en tamaño mínimo o 2× / 3× (todo un 30 % más grande que el muro), sobre el trazado de una figura
(círculo, espiral, diagonal, onda, columna o constelación) que se renueva cada 7–10 palabras; líneas finas las unen.
Quedan a lo sumo 12 palabras: cada una vive 10–16 s y se rompe con glitch. Las letras llegan un 25 % más rápido que
en el resto de las escenas. **Abajo a la derecha queda fijo el logo de FLAT** (el de `logos/flat`), y ninguna palabra
se pone encima. S detiene / retoma; L vuelve al loop.

**Ajustes de la tecla 0** (panel C → Tecla 0 · palabras; se ven al instante): cuántas palabras **aparecen** (de cada
100 dichas, de 5 a 100; de fábrica 100 = todas; al bajar salen primero las de enlace —al 50 % no queda ninguna— y por
debajo de 50 % también se saltean palabras con peso), cuántas **quedan** a la vez (2 a 60; de
fábrica 12), cuántos segundos queda cada una (3 a 90, ±23 %; de fábrica 13), las **líneas** que las unen (todas las de
cada figura · sólo las de la misma oración, cortando en cada punto o pausa al hablar · sin líneas) y la **variación
de tamaños** (todas iguales · poca, 1× y 2× · media, 1× a 3× · mucha, 1× a 5×). Las palabras de enlace quedan chicas.

**Brillo** (panel C → Brillo; 1 = normal, 0 = apagado, 2 = el doble): **fondo** (el telón y las letras que caen),
**palabras** (lo dicho, nombres, títulos y las líneas de la tecla 0) y **logos, título sólido y dibujos**.

**Las palabras aparecen mientras se habla** (no al terminar la frase): el backend corta el audio en la primera
micro-pausa después de 1,35 s de habla continua (o a los 4 s como máximo) y OpenAI devuelve ese tramo enseguida. Se
regula con `OPENAI_COMMIT_S` en `.env` (más chico = más rápido pero con más cortes; `0` = esperar al silencio).

## Grabación de la sesión y re-proyección

**Todo se graba desde que arranca el programa** (no hace falta apretar nada), en
`Documentos/Ciclo FLAT/grabaciones/AAAA-MM-DD_HH-MM-SS/`:

| Archivo | Qué es |
| --- | --- |
| `audio.wav` | el micrófono, continuo, 24 kHz mono (≈ 170 MB por hora). Si el micrófono se corta, se rellena con silencio: el audio nunca se corre respecto de los eventos |
| `eventos.jsonl` | todo lo que pasa, con su segundo exacto en el audio: teclas y botones del show, palabras transcriptas, versos, imágenes del director de arte (grillas incluidas), ajustes cambiados en el panel, estado de micrófono/OpenAI |
| `ajustes.json`, `logos/` | copia de los ajustes y los logos del arranque (la re-proyección no depende de lo que se cambie después) |
| `sesion.json` | fecha y hora de inicio |

Se escribe a disco en el momento: un corte de luz no pierde la sesión. El diagnóstico verifica que se pueda escribir y
el espacio libre.

**Dónde y si se graba — panel C, sección «Grabación de la sesión»:**

- **Grabar la sesión** (tilde, prendido de fábrica): sacarlo cierra la sesión en curso y deja de grabar; volver a
  ponerlo empieza una sesión nueva. Queda guardado para la próxima vez que se abra el programa.
- **Carpeta**: escribir la ruta (por ejemplo un disco externo, `E:\FLAT\grabaciones`) y **Usar esta carpeta**. Se
  prueba que se pueda escribir antes de cambiar; si no se puede, sigue grabando donde estaba y avisa en rojo. Vacía =
  la carpeta de fábrica. También se puede fijar en `.env` con `GRABACIONES_DIR=` (el panel tiene prioridad).
- **Abrir carpeta** la abre en el Explorador / Finder. Debajo se ve la sesión en curso, los minutos y los eventos.

Al cambiar de carpeta o volver a prender la grabación con el show andando, la sesión nueva anota en qué escena estaba
(loop, tecla 0, artista, …) para que la re-proyección arranque desde ahí; lo mismo si la página se recargó sola por la
placa de video. Si el disco se llena o se desconecta en plena noche, la grabación se apaga y avisa en el panel C, pero el
show sigue. `reproyectar` busca las sesiones en la carpeta elegida.

**Re-proyectar otro día:** doble clic en **`reproyectar.bat`** (Windows) o **`reproyectar_mac.command`** (Mac).
Muestra la lista de sesiones, se elige una y el show se repite solo: el audio sale por la salida de sonido
(`AUDIO_OUTPUT_DEVICE` en `.env` para elegir otra) y su posición es el reloj, así que cada palabra, imagen y tecla
cae sincronizada con la voz. La reactividad al sonido se recalcula desde el audio grabado. Durante la re-proyección
las teclas del show no hacen nada (sólo C, D, F) y nada se graba ni se envía a OpenAI. Para empezar en otro punto:
`python server.py --replay ultima --desde 12:30`.

Lo que se repite es la secuencia completa (qué palabra, qué imagen, qué estado, en qué segundo); el movimiento fino de
cada letra tiene azar propio en cada función, así que no es un video cuadro por cuadro sino la misma obra otra vez.
Para un video fijo, grabar la pantalla durante la re-proyección (OBS).

## El show en vivo por internet

Para que alguien lo vea desde otra computadora: la carpeta **`web/charlas-sys/`** se publica como una página más del sitio
(`https://elzorroazul.studio/charlas-sys/`, por GitHub, desde el proyecto «FLAT - Desarrollos») y el programa de la sala le publica lo que pasa. Quien entra con la
contraseña ve lo mismo que la pared, con cerca de un segundo de demora, y sólo mira. Paso a paso, claves y qué viaja:
**[`docs/WEB-EN-VIVO.md`](docs/WEB-EN-VIVO.md)**.

- `npm run web:claves` elige las claves: arma `config.php` sólo con sus huellas (se puede subir a GitHub) y anota
  `DIFUSION_URL` y `DIFUSION_CLAVE` en el `.env` de la sala. Sin esas dos líneas no se publica nada.
- `npm run web` vuelve a armar la carpeta (`--logos <carpeta>` para llevar los logos de la sala; `--destino <carpeta>`
  para armarla directo en `web/elzorroazul.studio/charlas-sys/` del proyecto del sitio).
- `?ver=1&rele=<dirección del api.php>` abre el modo espectador desde la página común (para probar).
- **Página de control** (`https://elzorroazul.studio/charlas-sys/control/`, con su propia contraseña:
  `npm run web:claves -- --control "…"`): el panel C desde cualquier lado. Elige loop, placas, tecla 0 y cierre, toca
  la estética del loop (color de partículas con la paleta de la marca), los logos ocultos y qué avisos muestra la web
  (por ejemplo, ocultar «La sala no está transmitiendo»). Con la sala transmitiendo, la sala lo hace; sin sala, maneja
  directamente lo que ve la web. `--sin-control-remoto` (o `CONTROL_REMOTO=0`) hace que la sala no le haga caso.

## Pruebas

- **`npm test`** (o `python tests/test_server.py`): las partes puras del backend —imagen ASCII a tonos, origen del
  WebSocket, cronograma, ajustes— en un segundo, sin micrófono ni red.
- **`npm run e2e`**: la noche de punta a punta con un OpenAI simulado y un micrófono simulado, en un navegador sin
  ventana: arranque, título sólido, avisos, edición del loop, placa y sus 3 s de gracia, imagen ASCII del modelo y los
  cuatro modos de dibujo, tecla 0, tecla 5 como placa, cierre (Z), grabación de la sesión. Tarda unos 3 minutos y deja
  capturas y registros en `tests/e2e/salida/`. Necesita Playwright con Chromium
  (`npm i -g playwright && npx playwright install chromium`) y los puertos 5173, 8765, 9970 y 9971 libres (cerrar el
  show antes). Trabaja en una carpeta temporal: no toca `Documentos/Ciclo FLAT`.

- **`npm run e2e:web`**: el espejo en vivo: una sala simulada publica en un relé (PHP local) y un espectador entra
  con la contraseña y tiene que ver lo mismo. Necesita PHP en la línea de comandos y el puerto 8088 libre.

Correr las dos primeras antes de cada función y después de cualquier cambio.

**Avisos al operador:** lo que el operador tiene que leer («Ningún artista tiene la tecla 6», «No hay artista 3», «Fin
de la re-proyección») aparece 8 s en rojo arriba del panel C y en el título de la ventana. Nunca en la pared.

**Sólo este equipo:** el programa acepta órdenes únicamente de páginas abiertas en esta misma computadora
(`localhost` / `127.0.0.1`: el show, el panel, OBS). Para operar desde otra máquina de la red: `WS_ORIGINS=` en `.env`
con la dirección de esa página.

## Operación de la noche

**Título del loop en sólido:** «FLAT» o «Ciclo de charlas y talleres FLAT» se escribe en sólido con la tipografía
de FLAT (la de marca cargada en el panel C o, si no hay, Geist Mono Bold, la de títulos del manual), en hueso como los
logos, en la pared de frente. Entra con glitch y queda fijo. Al pasar a otra cosa (el paso siguiente del loop, T, la
tecla de un artista, 0, Z, L) **se desarma en letras**: el sólido se borra de izquierda a derecha y en cada parte
aparece, en su lugar, una letra del título (encimadas, así de lejos sigue pareciendo el sólido), que salta con glitch
y cae. En el panel C, Loop, el paso de texto tiene la opción «sólido (tipografía FLAT)»; con «letras» vuelve a armarse
con palabras. En el loop, el título y el cierre la cámara queda quieta, de frente (la pantalla no se inclina).

```
 LOOP (FLAT · título · logos, se repite)  ──→──→ (desde el último paso)
   │  → / ← avanza / retrocede                         ▼
   │                                       TÍTULO DEL CICLO (fijo)
   │                                                   │ T
   │                                                   ▼
   │                                      PALABRAS (graba sola)
   │                                                   │ tecla del artista
   │                                                   ▼
   │                                    NOMBRE DEL ARTISTA (no graba)
   │                                                   │ S ⇄ S
   └──────────────── L ──────────────────  POEMA (graba / detenido)
```

| Tecla | Acción |
| --- | --- |
| `→` / `←` | loop: alterna el logo de FLAT y el título «FLAT» (que queda fijo) |
| `T` | empieza a grabar en modo palabras (desde el título o cuando sea), hasta que se elige un artista |
| tecla del artista | su placa (la tecla elegida en panel C → Artistas; por defecto 1 … 9): deja de grabar; arranca cuando habla o con `S` |
| `0` / `Z` | sólo transcripción (pocas palabras) / cierre con el logo de FLAT |
| `S` | grabar / dejar de grabar (el poema dibuja; lo dibujado queda en pantalla) |
| `P` | detener la grabación (igual que `S` cuando graba) |
| `L` | volver al loop (deja de grabar) |
| `C` | panel de operación (y recordatorio de atajos) |
| `F` | pantalla completa · `D` panel técnico / simulación · `Esc` cierra paneles |

Toda letra que cambia de lugar lo hace con **glitch** (salta en escalones con cortes horizontales y parpadeo; cada
transición dispara además una ráfaga de glitch de pantalla). El fondo es un **telón de texto**: un bloque
monoespaciado con las últimas palabras dichas repetidas, del que se desprenden letras que caen y se apilan; el
título, el nombre y las figuras lo calan (quedan como huecos negros).

Sólo se envía audio a OpenAI mientras se graba (`S` o `T`): el loop y los nombres no consumen la API.

### Ilustraciones en grilla de texto

**Imagen ASCII del modelo (de fábrica desde noviembre).** Por cada estrofa el director devuelve la imagen como arte
ASCII de 48 × 26 con la escala de tonos `" .:-=+*#%@"`. El programa **conserva los tonos** (luz, sombra, volumen), los
lleva a la resolución del telón y la dibuja con las palabras dichas. Si el modelo devuelve algo inservible, se le pide
de nuevo una vez; si vuelve a fallar, se usa una figura de la biblioteca. Lo que el modelo ponga fuera de la rampa se
lleva al tono más parecido; un fondo de puntos se toma como fondo.

Cómo se dibuja en el telón: panel C → Grilla de texto → **Dibujo con letras**:

| Modo | Qué hace |
| --- | --- |
| **Híbrido legible** (de fábrica) | el texto sigue en orden y se lee; el tono elige punto, minúscula, mayúscula o negrita |
| **Rampa ASCII** | cada letra se elige por cuánta tinta tiene (letras de lo dicho + signos): más volumen, las palabras no se leen |
| **Estructura** | los bordes con `/ \ | _` según su dirección (en el color de acento); adentro, rampa |
| **Sólo brillo** | como antes: el texto corre y cada letra se enciende según el tono; es el único que usa los tratamientos (topografía, trama, erosión, eco, silueta) |

Los tres primeros van siempre en positivo (la figura hecha de letras sobre negro). El formato que se le pide al modelo
se elige en «Formato del dibujo» («Imagen ASCII con tonos» u otro de los anteriores); cualquier fuente (composición,
grilla, emoji, biblioteca) se puede dibujar con cualquiera de los modos. El botón **Probar**, en la misma sección, pide
una imagen al modelo y la muestra en el panel y en la pared: es la manera de ver qué devuelve el modelo real antes de
una función. Para volver a lo anterior: Dibujo «Sólo brillo» y Formato «Composición abstracta en capas».

La imagen está hecha de texto. Con cada estrofa el director (OpenAI, o Ollama sin internet) elige un concepto
dibujable y devuelve, además de la física, una **grilla de 48 × 26** caracteres (`#` figura, `.` fondo). El
programa la compone con el **muro de palabras** (las últimas palabras dichas, repetidas en ciclo hasta llenar todas
las celdas: cuantas menos palabras, más veces se repite cada una):

- **Positivo**: sólo quedan las palabras dentro de la figura (la figura hecha de palabras sobre negro).
- **Negativo**: la figura es un hueco negro calado en el muro.
- Polaridad en el panel C: alternar, siempre positivo, siempre negativo, o que la elija el LLM.
- Al terminar la imagen, el muro se reescribe de a poco hasta la próxima (en el tiempo de la cadencia).
- Si el modelo no responde o la grilla no es válida, la figura de la biblioteca se convierte a grilla.

En el panel C, sección **Grilla de texto**, se edita la **parte estética** del pedido (qué dibujar, cuán sintético,
cuánto ocupa…); el formato técnico se agrega solo. El botón **Probar** pide una grilla con un texto de ejemplo, la
muestra como texto en el panel y la aplica en la pared.

### Windows

`start_instalacion.bat`: en cada arranque instala/actualiza dependencias, recompila el frontend, abre el backend y
Chrome en modo kiosco. La clave de OpenAI se pega en el panel C (queda guardada fuera del programa).
`diagnostico_windows.bat`: prueba la clave, el director (muestra la grilla que devuelve) y el micrófono.
Requisitos: Python 3.10+ (python.org, marcar «Add to PATH»), Node.js LTS y Google Chrome.

### Manual de marca FLAT (integrado)

Tipografías **Geist Mono** (títulos, nombres, muro, figuras) y **Roboto** (texto), empaquetadas en el programa
(sin internet). Acento por defecto: **lima `#ccff00`** (el de las placas del festival; el rosa anterior es `#ff9898`); el panel C tiene la paleta completa del
manual (Ciclo Refracción `#9999ff`, Cinema Liminal `#3333cb`, Talleres y charlas `#cccccc`, Espacio Inmersivo `#9900cc`,
Blockchain `#30d618`, Hackatón `#0074ff`, Conexión Sonora `#ccff00`, Exposición `#e6005c`, Órbita `#8ecddd`).
El glitch de los logos separa el color en rosa y lila Refracción.

### Transcripción limpia

Se eliminan anotaciones (`[música]`, `(risas)`, `♪`) y las frases que los modelos inventan en silencio
(«Subtítulos realizados por la comunidad de Amara.org», «Gracias por ver»…). Un segmento que sólo era eso se
descarta y se desvanece. Cada estrofa produce una imagen (nunca queda sólo en física).

### Loop de logos (hasta que empieza la noche)

Los 39 logos de FLAT 2026 vienen **integrados en el programa** en `poesia-tipografica/logos/` (orden de la «Pirámide de logos»,
ver `logos/LEEME.txt`). Para cambiar uno sin esperar una versión nueva, ponerlo en **Documentos/Ciclo FLAT/logos/** (fuera del programa: actualizar o volver a descargar no los borra; los
ajustes del panel C también viven ahí, en `Documentos/Ciclo FLAT/ajustes.json`). El programa crea las carpetas solo;
si existe la carpeta de la versión anterior del programa, la renombra a `Ciclo FLAT` la primera vez (con logos, ajustes
y grabaciones adentro). Otra ubicación: variable `FLAT_DIR`.

**Atajo:** doble clic en `importar_logos.command` — busca la carpeta «FLAT 2026 - Logos…» en Descargas (o la que
arrastres), reconoce las subcarpetas organizadores / socio cultural / patrocinadores, convierte PDF a PNG y copia
todo a `Documentos/Ciclo FLAT/logos/`:

| Carpeta | Orden | Tiempo por página (por defecto) |
| --- | --- | --- |
| `flat` | abre el loop: logo al centro, sobre el fondo de figuras de puntos (o el muro de palabras, según el fondo elegido) | 10 s · al arrancar, si está vacía, se copia `FLAT-Logo*.png` de Descargas (o se baja de la web) |
| `organizadores` | 1º | 8 s |
| `socio-cultural` (también vale «socio cultural») | 2º | 16 s |
| `patrocinadores` | 3º | 8 s |
| `acompanan` | 4º | 8 s |
| `embajadas` | 5º | 8 s |
| `media-partner` | 6º | 6 s (vacía = se salta) |

El título («FLAT», «Ciclo de charlas y talleres FLAT» o «Vértice - Laboratorio de Blockchain», según la **Presentación** elegida en panel C → Loop) se escribe en letras justo después del logo de FLAT (en uno a cuatro
renglones, según la proporción de la pantalla); el loop vuelve a empezar hasta que se aprieta la tecla de un artista. Cada carpeta se muestra en grilla
adaptativa (o «de a uno»); entre logo y logo hay una transición de **glitch** (cortes, separación rojo/cian, bloques).
Se muestran en orden alfabético: para forzar un orden, numerar los archivos (`01-flat.png`, `02-…`).

#### Estética del loop (placas del festival + fondo de flatfestival.org)

El loop se ve como las placas de FLAT 2026: negro, **grilla fina**, **bloques lima** (`#ccff00`) que saltan de lugar,
etiqueta **«F L A T · Festival Latinoamericano de Arte & Tecnología»** arriba a la izquierda, etiqueta de lugar abajo
(«MMAMM») y cada grupo de logos dentro de una **tarjeta** con marco punteado y su título:

| Carpeta | Título de la tarjeta |
| --- | --- |
| `organizadores` | ORGANIZA |
| `socio-cultural`, `patrocinadores` | ESTO SOLO ES POSIBLE GRACIAS A |
| `acompanan`, `apoyan` | ACOMPAÑA |
| `embajadas` | EMBAJADAS Y CONSULADOS |
| `media-partner` | MEDIA PARTNER |

De fondo van las **figuras de puntos de flatfestival.org** (botella de Klein, teseracto, nudos… con sus anillos): se
arman, quedan girando, se dispersan y pasan a la siguiente, en un ciclo de 2 minutos. En tres paredes hay una figura
por pared, cada una con su propia perspectiva. La figura depende de la hora, no del azar: la sala y quien mira por
internet ven la misma. Detrás de las tarjetas la figura queda atenuada, para que los logos se lean.

Se regula en **panel C → Loop → Estética del loop**:

- **Fondo**: figuras de puntos · figuras + telón de palabras · telón de palabras (como antes).
- **Tamaño de las figuras**, **Tarjeta**, **Grilla**, **Bloques** y el texto de la **etiqueta de abajo**.
- En cada paso de logos, un campo para **otro título de tarjeta** (vacío: el de la tabla · un guion `-`: sin título).
- El color de bloques y etiquetas es el **acento** de la marca (panel C → Marca FLAT).

Para volver al loop anterior: fondo «Telón de palabras», destildar tarjeta, grilla y bloques, y acento rosa `#ff9898`.
El brillo de las figuras sigue al control «Fondo» de **Brillo**. Todo esto es sólo del loop y del título: durante la
lectura la pared no cambia.

### Estilos de imagen y muro de palabras

Las figuras oscilan entre los estilos activos (panel C → Estilos de imagen; elige el LLM según la estrofa, o azar,
o secuencia): **caligrama + nube de puntos**, **ASCII de densidad** (grilla mono, el glifo según la luz), **glitch
azaroso** (ráfagas: bandas desplazadas, letras sustituidas, separación de color) y **marca FLAT**. Con «Aplicar la
marca a todo», subtítulos, nombres, muro, figuras y colores usan la tipografía, paleta y mayúsculas de la marca
(provisorio hasta tener el manual). El modo `T` es un **muro en grilla monoespaciada**: palabras de 1, 2 o 3 módulos
de alto (las clave y las dichas con más voz, más grandes), alineadas, que llenan la pared en orden de lectura.

### Curaduría, imágenes en vivo y cadencia

- **Curaduría** (panel C): texto libre, en tus palabras, sobre la muestra. El director de arte lo recibe antes de
  cada estrofa como guía principal.
- **Imágenes en vivo**: el LLM dibuja cada figura (SVG) a partir de la estrofa y la curaduría. Si el dibujo no sirve
  (vacío, ilegible), se usa la biblioteca. Modo **Curadas**: elige entre 20 figuras (más rápido). El panel muestra la
  latencia y el origen de la última imagen.
- **Director de arte**: OpenAI (por defecto, misma clave, modelo `OPENAI_DIRECTOR_MODEL`, por defecto `gpt-4.1-mini`
  con respaldo `gpt-4o-mini`), Ollama local o DeepSeek; si falla, el siguiente disponible y al final la heurística.
- **Cadencia** (cada cuánto una imagen): por estrofa. Se acumulan versos hasta reunir N palabras y una pausa de cierre;
  nunca antes del mínimo entre imágenes; un tope fuerza la imagen si se lee de corrido.

| Preset | mínimo entre imágenes | palabras | pausa de cierre | tope |
| --- | --- | --- | --- | --- |
| Cada verso | 0 s | 1 | 0 s | — |
| **Por estrofa** (por defecto) | 14 s | 10 | 1,8 s | 45 s |
| Contemplativa | 25 s | 20 | 2,5 s | 70 s |

- **Grabar / detener**: `S` graba (o reanuda), `P` detiene; también hay botones en el panel C. El estado del show no se
  muestra nunca en la pared.

### Panel C

- **Micrófono**: lista los dispositivos de entrada que ve `server.py` y cambia en caliente. El vúmetro muestra nivel,
  pico, dBFS y avisa «sin señal», «saturando» o «backend desconectado».
- **Artistas**: nombres en orden; la posición es la tecla. Se reordenan con ↑ ↓.
- **Loop · logos**: el paso «logos» muestra **todos** los archivos de una carpeta (por defecto
  `public/loop/sponsors/`) más los que subas desde el panel. La grilla se adapta sola a la cantidad (1 logo grande,
  2 lado a lado, 3 en dos filas centradas, …): se prueban todas las combinaciones filas × columnas y cada logo se
  dimensiona por área visual para que uno apaisado y uno cuadrado pesen parecido. Más de «por pág.» logos se
  reparten en páginas equilibradas (10 con máx. 8 → 5 + 5), cada una «s/pág» segundos. Fondos opacos se vuelven
  transparentes y «monocromo» los pasa a silueta hueso. Agregar o quitar logos = copiar o borrar archivos en la
  carpeta (no hace falta recompilar ni reiniciar).
- **Loop**: pasos de texto o imagen. Las imágenes van en `public/loop/` (ej. `loop/flat.png`) o se suben con «Subir…».
  Render «letras» = la figura se forma con letras y nube de puntos; «imagen» = el logo tal cual (para sponsors
  legibles); «título» = texto compuesto en tipografía.
- **Prompt estético**: cómo interpreta el LLM los versos. La parte técnica (el JSON) se agrega sola.
- **Estética**: nube de puntos estilo *pointcloud* de TouchDesigner (on/off), profundidad, intensidad y órbita de cámara.

Todo se guarda solo en `settings.local.json` junto a `server.py` (y en el navegador como respaldo).

### Estética nube de puntos

Cada figura (caligrama, título, logos) se acompaña de ~80 000 puntos (`?points=`) muestreados de su máscara y
extruidos en Z por una luz rasante: un relieve que la cámara orbita lentamente. Los puntos viajan entre figuras
por curvas en GPU, se deshacen en polvo cuando la figura se suelta y la voz los empuja en profundidad. El brillo se
normaliza por densidad para que el fondo siga siendo negro absoluto.

### Sin micrófono / sin clave (calibración)

```bat
.venv\Scripts\python server.py --no-audio --no-openai
```

`D` abre el panel técnico: inyecta versos de prueba (respeta el modo poema/palabras), fuerza figuras y físicas.
Si el backend no está corriendo, el navegador usa su propio director heurístico.

Parámetros de URL: `?pool=12000 &points=80000 &ws=ws://localhost:8765 &bloom=0.55 &grain=0.055 &dpr=1.5 &debug`.

## Protocolo WebSocket (`ws://localhost:8765`)

Servidor → frontend (JSON, campo `type`):

| type | carga útil |
| --- | --- |
| `audio_reactive` | `rms` (0..1, envolvente), `level`, `db`, `freq` (Hz dominante de la voz), `centroid`, `bands[8]`, `t` |
| `speech` | `state`: `started` \| `stopped` (VAD de OpenAI) |
| `word_delta` | `item_id`, `delta` |
| `verse_completed` | `item_id`, `text` |
| `art_direction` | `data`: contrato abajo + `verso`, `provider`, `latencia_ms` |
| `status` / `hello` | `status`: `{mic, openai, llm}` |

Frontend → servidor: `session` (`recording`, `mode`), `list_devices` / `set_device`, `save_settings` / `get_settings`,
`inject_verse` (modo debug) y `ping`.

Contrato `art_direction.data` (saneado en `server.py` y otra vez en `localDirector.js`):

```json
{
  "modo_visual": "concreto | simbolico | hibrido",
  "figura": "luna",
  "svg_paths": ["M 256 40 C … Z"],
  "relleno": "contorno | volumen | ambos",
  "fisica": { "modo": "lluvia_text_rain | enjambre_lozano | vortice_sandison | dispersion_ceniza",
              "intensidad": 0.6, "velocidad": 0.45, "turbulencia": 0.4, "densidad": 0.6 },
  "paleta": { "base": "#F4F1EA", "secundario": "#8C8984", "acento": "#E3A14B", "uso_acento": 0.1 },
  "tipografia": "serif | mono | mixta",
  "palabras_clave": ["luna", "agua"],
  "emocion": "melancolia",
  "duracion_s": 14
}
```

Si el LLM devuelve `svg_paths` inválidos o inutilizables (cobertura < 1 % o > 88 % del lienzo), se usa la figura
de la biblioteca indicada en `figura`. Si el LLM no responde, `server.py` usa un director heurístico léxico.

## Decisiones técnicas

- **Latencia de la reactividad**: bloques de 10 ms a 24 kHz; RMS y FFT (ventana Hann de 2048 con interpolación
  parabólica del pico) se emiten en cuanto llega cada bloque. En el navegador el valor va directo a un uniform;
  ningún cálculo por partícula en CPU depende del audio.
- **Deltas de transcripción**: llegan en cuanto el modelo los produce (con `gpt-4o-transcribe`, tras cada segmento
  que el VAD de servidor confirma; `silence_duration_ms: 350` mantiene los segmentos cortos). Mientras tanto, el
  cursor del subtítulo respira con la voz para que la pared nunca quede muda. `whisper-1` sólo emite `completed`:
  el verso aparece entero con un barrido rápido.
- **Sesión Realtime**: `modalities: ["text"]`, `create_response: false` y cancelación defensiva de cualquier
  `response.created`: el modelo nunca contesta, sólo transcribe. Reconexión con *backoff* exponencial con *jitter*;
  el audio acumulado durante un corte se descarta salvo los últimos 500 ms.
- **Tipografía**: un atlas Canvas 2D de 2048² (256 celdas de 128 px) con mipmaps; el juego latino-español completo
  se pre-rasteriza en serif y mono, y cualquier carácter nuevo se dibuja al vuelo. Un único `InstancedBufferGeometry`
  con tres atributos `vec4` por instancia: un draw call para todo el poema.
- **Caligramas**: el contorno se recorre con `getPointAtLength`; cada letra se coloca según su avance real y se rota
  con la tangente, así el verso *se lee* siguiendo el trazo. El interior usa una retícula hexagonal cuya escala,
  brillo y gris dependen de una luz rasante calculada sobre la máscara desenfocada (*halftone* volumétrico). El
  contorno se dibuja en el orden del trazo; el volumen florece desde el centro.
- **Físicas**: lluvia con pilas por columna sobre el suelo, la silueta de la figura y la repisa invisible del verso
  anterior; enjambre con un campo de densidad/velocidad interpolado bilinealmente (sin vecinos O(n²)); vórtice en
  espiral logarítmica ascendente con profundidad; ceniza con ruido curl de alta frecuencia, deriva lateral y vida
  limitada. Las físicas se funden por pesos, y una turbulencia curl transitoria acompaña cada cambio de figura.
- **Reciclaje**: las letras dormidas no cuestan nada (fuera del clip en el shader, sin física). La densidad visible
  crece con el poema; al reaparecer, cada letra toma su glifo del texto recién leído.

## Actualizar la sala (o la Mac) sin Git

Doble clic en `actualizar_windows.bat` (o `actualizar_mac.command`). En Mac, sin bajar nada, en Terminal:
`bash -c "$(curl -fsSL https://raw.githubusercontent.com/JulianMicicdeRosas/JulianMicicdeRosas/charlas-flat/poesia-tipografica/actualizar_mac.command)"`. Se puede bajar suelto desde
https://raw.githubusercontent.com/JulianMicicdeRosas/JulianMicicdeRosas/charlas-flat/poesia-tipografica/actualizar_windows.bat
(clic derecho → «Guardar como…»): si no está dentro de la carpeta del programa, la busca. Baja la última versión,
la copia encima sin tocar `.env`, ajustes, grabaciones ni dependencias (lo reemplazado queda en `respaldos/`),
agrega `DIFUSION_URL`/`DIFUSION_CLAVE` al `.env` desde `charlas-sys-claves.txt` si faltan, y suma los logos
nuevos a `Documentos/Ciclo FLAT/logos/<grupo>`. Además crea en el escritorio el ícono «Poesía Tipográfica (FLAT)» (logo de FLAT, `icono/`) que abre el show; si ya había un ícono que apuntaba a otra variante del arranque (13480, 8400, 1920x690…), la respeta. Después: cerrar el show y volver a abrirlo con ese ícono.

## Panel C simple: el line-up del día

El panel C (y la página de control `charlas-sys/control`) arranca simple: tres botones grandes —**Escucha** (0),
**Loop** (L), **Cierre** (Z)— y debajo el line-up del día como en el PDF, por turno y horario, con la miniatura de cada
placa (tecla 1 … 8). La placa en pantalla queda resaltada. Todo lo demás (cronograma, artistas, micrófono, imagen,
logos…) está en **«Ajustes ▸»**. Los turnos, horarios y títulos salen de `public/placas/<fecha>/placas.json`
(campos `turno`, `horario`, `parte`, `titulo`, `quien`, `mini`; los escribe `tools/placas_dia.cjs`).

## Probar todo en la Mac

`probar_mac.command` (o el ícono «Poesía Tipográfica (FLAT) · probar todo» que deja el actualizador) arranca el show
en una ventana y abre la página del público y la de control, para probar la secuencia completa en una sola compu.

## Partículas: gama de color y contraste

Panel C → **Partículas** (a la vista, debajo del line-up): **Verdes de marca** (lima de Conexión Sonora y verde de
Blockchain, con tonos claros y oscuros; «Mezclar lima y verde» hace que cada partícula tome uno de los dos),
**Otros colores del manual**, **Blanco** (como flatfestival.org) o **Color libre**; y **Contraste** (0,3 a 3; 1 = como
siempre). Vale para las figuras de puntos del loop y para las de las ilustraciones; se guarda en `particulas` y viaja
a la página del público y a la de control.

## Si la web no recibe

El título de la ventana del show dice el motivo («la web no recibe: …»). El actualizador prueba la clave de la sala
contra la página y escribe el resultado («probada: la página la acepta» o por qué no). Si la página de control quedó
con una lista vieja de artistas (nombres de ejemplo), la sala no la toma: conserva las placas del día.
