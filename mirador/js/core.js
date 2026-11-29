"use strict";
/* =====================================================================
   MIRADOR — núcleo
   Parámetros, contexto WebGL, shaders, formato de salida y utilidades.
   Scripts clásicos: todo lo declarado arriba del archivo es global.
   ===================================================================== */
const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const deepClone = o => JSON.parse(JSON.stringify(o));
function fail(m){ const e = $('err'); if (e) e.textContent = m; console.error(m); }

const urlParams = new URLSearchParams(location.search);
const STRETCH = urlParams.get('ajuste') === 'estirar';

/* ---------- ruido simplex 2D (dominio público) ---------- */
const Noise = (() => { const grad = [[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];
  const p = new Uint8Array(256); for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [p[i], p[j]] = [p[j], p[i]]; }
  const pr = new Uint8Array(512); for (let i = 0; i < 512; i++) pr[i] = p[i & 255];
  const F2 = .5 * (Math.sqrt(3) - 1), G2 = (3 - Math.sqrt(3)) / 6;
  return (xin, yin) => { const s = (xin + yin) * F2, i = Math.floor(xin + s), j = Math.floor(yin + s);
    const t = (i + j) * G2, x0 = xin - (i - t), y0 = yin - (j - t); const i1 = x0 > y0 ? 1 : 0, j1 = x0 > y0 ? 0 : 1;
    const x1 = x0 - i1 + G2, y1 = y0 - j1 + G2, x2 = x0 - 1 + 2 * G2, y2 = y0 - 1 + 2 * G2; const ii = i & 255, jj = j & 255; let n = 0;
    let t0 = .5 - x0 * x0 - y0 * y0; if (t0 > 0) { t0 *= t0; const g = grad[pr[ii + pr[jj]] & 7]; n += t0 * t0 * (g[0] * x0 + g[1] * y0); }
    let t1 = .5 - x1 * x1 - y1 * y1; if (t1 > 0) { t1 *= t1; const g = grad[pr[ii + i1 + pr[jj + j1]] & 7]; n += t1 * t1 * (g[0] * x1 + g[1] * y1); }
    let t2 = .5 - x2 * x2 - y2 * y2; if (t2 > 0) { t2 *= t2; const g = grad[pr[ii + 1 + pr[jj + 1]] & 7]; n += t2 * t2 * (g[0] * x2 + g[1] * y2); }
    return 70 * n; }; })();

/* =====================================================================
   PARÁMETROS (intención artística). Se guardan completos en la sesión.
   ===================================================================== */
const P_DEFAULT = {
  cam:   { mirror:true, showVideo:false, videoOpacity:.5, contrast:1.15, brightness:1, saturate:.7 },
  track: { minScore:.22, smoothing:.55, skelMode:'plantilla', showSkeleton:true, boneWidth:3, showJoints:false, jointSize:5, showId:false, glow:.85, maxPoses:1 },
  det:   { preset:'sala', res:384, tiles:2, minPose:.12, expo:'auto', light:1, black:0, white:1, gamma:1, gray:false, target:.45, speed:.8, meter:'auto' },
  link:  { enabled:true, range:.4, width:2.2, energy:1 },
  mask:  { source:'esqueleto', threshold:.34, softness:.12, learnBg:false, bodyWidth:1 },
  // módulos
  fog:      { enabled:false, zDepth:.28, drift:.4, size:2.6, hue:200, hueSpread:60 },
  vivas:    { enabled:false, selMin:.4, soft:.18, scatter:.6, keepForm:.5, size:2.4, hue:160 },
  push:     { enabled:false, force:1.2, size:2.2, hue:330 },
  scribble: { enabled:false, iso:.5, jitter:.011, width:2, hue:48, glow:.8 },
  swarm:    { enabled:false, density:240, sensitivity:5, keepForm:.25, size:2.4, useBodyHue:true, hue:190, glow:.9 },
  silueta:  { enabled:false, hue:0, white:1, opacity:.95, soft:.06, edge:0, edgeHue:200, fill:true },
  lluvia:   { enabled:false, text:'cuerpo señal luz sombra mirador movimiento', density:1, size:22, speed:1, hue:48, white:.4, font:'serif' },
  pintura:  { enabled:false, width:14, fade:.012, useBodyHue:true, hue:300, parts:'manos', glow:.8 },
  grilla:   { enabled:false, cell:26, gap:.2, inertia:.86, hue:190, white:.3, useBodyHue:false, square:true },
  cortinas: { enabled:false, spacing:22, force:1, radius:.22, segments:18, width:1.2, hue:200, white:.6, glow:.7 },
  aves:     { enabled:false, rate:1, lift:1, size:3, hue:30, white:.6, life:1 },
  // efectos GPU (efectos.js)
  fluido:     { enabled:false, paleta:'aurora', hue:200, emision:1, soloBorde:true, todoElCuerpo:false, empuje:.6, ascenso:.5, corriente:.3, agitar:1, remolino:.5, memoria:.4, duracion:3, brillo:1, saturacion:1.1, detalle:2 },
  particulas: { enabled:false, modo:'flujo', paleta:'hielo', hue:200, cantidad:1, tamano:1.2, brillo:1, corriente:1, escala:1, apartar:1, atraer:.6, friccion:.3, caida:.6, agitar:1, cuerpoBrilla:.6 },
  membrana:   { enabled:false, trama:'vertical', separacion:18, grosor:1, empuje:1, estela:1, ondular:.5, brillo:1, paleta:'oro', hue:40 },
  ondas:      { enabled:false, cantidad:14, velocidad:.25, grosor:1, relleno:.15, brillo:1, temblor:.5, paleta:'neon', hue:300 },
  liquida:    { enabled:false, deformar:1, escala:1, separarColor:1, estirar:1, borde:1, relleno:.8, brillo:1, paleta:'coral', hue:10 },
  // mezcla y posproceso
  reaccion:   { enabled:false, tipo:'coral', siembra:1, alcance:1, velocidad:1, brillo:1, paleta:'coral', hue:10 },
  cintas:     { enabled:false, partes:'manos y pies', largo:40, ancho:14, ondular:.5, brillo:1, paleta:'neon', hue:300 },
  crono:      { enabled:false, modo:'copias', copias:6, retraso:1.2, desde:'pies', grosor:1, brillo:1, paleta:'hielo', hue:200 },
  echo: { mode:'screen', decay:.9, zoom:1.004, rotate:0, drift:0, warp:0, warpScale:1, rise:0 },
  fx:   { bloom:1, threshold:.42, radius:1.6, chroma:.9, glitch:0, glitchBlocks:38, vignette:.35, gamma:1 },
  map:  { blackout:false, testGrid:false, calibrate:false, scale:1, slices:1, blend:0,
          mosaic:false, mosW:7680, mosH:4320, tileW:1920, tileH:1080, mosCols:4, mosOrder:'filas', mosMap:'', mosPreview:false, pins:{},
          // paredes de la sala (lienzo). Oeste = izquierda, Este = derecha. Ancho en px de cada pared; alto común.
          useWalls:true, wallH:690, walls:[{ nombre:'Oeste', w:3175 }, { nombre:'Norte', w:1775 }, { nombre:'Este', w:3450 }], mosMode:'paredes' },
  // zoom de la imagen proyectada (se aplica a todo, antes del keystone y del mosaico)
  view: { zoom:1, x:0, y:0 },
  // colorimetría de TODO lo proyectado (etapa final, después de módulos, ecos y bloom)
  color: { mode:'libre', c1:'#ffffff', c0:'#000000', mix:1, exposure:1, contrast:1, sat:1, gamma:1, black:0, white:1, r:1, g:1, b:1,
           bands:[], bandsName:'', flag:.4, tinte:'', oneHue:false, bodyHue:200, lockAudioHue:false, test:false, segs:[] },
  perf: { targetFps:30, autoScale:true, scene2d:1 },
  // aplicación Acreditaciones FLAT (js/acred.js y js/acred-salida.js; mismos valores de fábrica en los dos)
  acred: { modo:'sala', alcance:.7, radio:260, altura:.55, fuerza:1, remolino:.5, agitar:1, quieto:.45, tinte:.6, crecer:.6,
           cantidad:1, tamano:1, deriva:1, brillo:1, figura:true, figuraEscala:1, paralaje:.35,
           pagina:true, pagEscala:1, velo:.55, color1:'#ccff00', color2:'#9999ff', ahorrar:true, verMirador:false },
  // audio
  audio:{ source:'off', gain:1, smooth:.6, react:{ size:.8, glow:.6, bloom:.8, scatter:.5, hue:.3, echo:.4, flash:.3, speed:.5 } },
};
const P = deepClone(P_DEFAULT);
const PALETTES = [200, 330, 48, 130, 275];
const MODULE_IDS = ['fluido','particulas','membrana','ondas','liquida','reaccion','cintas','crono','silueta','swarm','scribble','lluvia','pintura','grilla','cortinas','aves','fog','vivas','push'];

/* =====================================================================
   PERFIL DE HARDWARE (topes). eff(obj,key,cap)=min(preset,tope)
   ===================================================================== */
const prof = { name:'—', tier:'equilibrado', renderScale:1, gridN:200, bloomIter:2, allowChroma:true, allowGlitch:true, inferHz:30,
  caps:{ 'fx.radius':6, 'fog.size':14, 'vivas.size':14, 'push.size':14 } };
const eff = (obj, key, cap) => cap !== undefined ? Math.min(obj[key], cap) : obj[key];

/* =====================================================================
   FORMATO DE SALIDA
   OUT.w/OUT.h = tamaño lógico de la imagen proyectada (px). W/H = tamaño
   interno de render (OUT * escala). DPR = W/OUT.w: todas las medidas en
   píxeles "de salida" se multiplican por DPR al dibujar.
   ===================================================================== */
const OUT = { mode:'ventana', w:1920, h:1080, cssW:0, cssH:0 };
let W = 2, H = 2, DPR = 1, MAX_TEX = 4096;
function setOutputFormat(mode, w, h){
  OUT.mode = mode;
  if (mode === 'ventana') { OUT.w = innerWidth; OUT.h = innerHeight; }
  else if (/^\d+x\d+$/.test(mode)) { const [a, b] = mode.split('x').map(Number); OUT.w = a; OUT.h = b; }
  else { OUT.w = Math.max(64, w | 0 || 1920); OUT.h = Math.max(64, h | 0 || 1080); }
}
function outputSize(){
  if (typeof multiMode !== 'undefined' && multiMode && virt) return { w: virt.w, h: virt.h };
  if (OUT.mode === 'ventana') return { w: innerWidth, h: innerHeight };
  return { w: OUT.w, h: OUT.h };
}
/* El canvas se ve "contenido" en la ventana si el formato es fijo (previsualización a escala). */
/* Mosaico 8K: la salida (panorama) se recorta en franjas y se acomoda en un cuadro grande
   (p. ej. 7680×4320) que un splitter vuelve a repartir en proyectores Full HD. */
function mosaicActive(){ return !!(P.map.mosaic && !P.map.mosPreview && !(typeof multiMode !== 'undefined' && multiMode)); }
/* paredes como fracciones del panorama: [{nombre, w, u0, u1}] */
function wallRanges(){
  const ws = (P.map.useWalls && Array.isArray(P.map.walls)) ? P.map.walls.filter(w => w && +w.w > 0) : [];
  const tot = ws.reduce((a, w) => a + +w.w, 0); if (!tot) return [];
  let acc = 0; return ws.map(w => { const u0 = acc / tot; acc += +w.w; return { nombre:w.nombre || '', w:+w.w, u0, u1:acc / tot }; });
}
function wallsTotal(){ return wallRanges().reduce((a, w) => a + w.w, 0); }
/* Baldosas del mosaico: qué parte del panorama (sx,sy,sw,sh en fracciones) va a qué rectángulo del cuadro (x,y,w,h en px).
   Modo "paredes": una baldosa por pared, del ancho de la pared, acomodadas en filas dentro del cuadro.
   Modo "franjas": P.map.slices franjas iguales de tileW×tileH.
   Mapa a mano (una línea por baldosa):  x,y   ó   sx,sy,sw,sh > x,y[,w,h]   (sx… en px del panorama). */
function mosaicTiles(){
  const out = [], o = outputSize(), walls = wallRanges(), byWalls = P.map.mosMode === 'paredes' && walls.length;
  const tw = P.map.tileW | 0 || 1920, th = P.map.tileH | 0 || 1080, cols = Math.max(1, P.map.mosCols | 0 || 1), FW = P.map.mosW | 0 || 7680;
  const base = [];
  if (byWalls) { const hh = P.map.wallH | 0 || 690; let x = 0, y = 0;
    walls.forEach((w, i) => { if (x > 0 && x + w.w > FW) { x = 0; y += hh; } base.push({ i, nombre:w.nombre, sx:w.u0, sy:0, sw:w.u1 - w.u0, sh:1, x, y, w:w.w, h:hh }); x += w.w; }); }
  else { const n = Math.max(1, Math.round(P.map.slices)), rows = Math.max(1, Math.round((P.map.mosH | 0 || 4320) / th));
    for (let i = 0; i < n; i++) { const c = P.map.mosOrder === 'columnas' ? Math.floor(i / rows) : i % cols, r = P.map.mosOrder === 'columnas' ? i % rows : Math.floor(i / cols);
      base.push({ i, nombre:String(i + 1), sx:i / n, sy:0, sw:1 / n, sh:1, x:c * tw, y:r * th, w:tw, h:th }); } }
  const lines = String(P.map.mosMap || '').split(/[;\n]+/).map(l => l.trim()).filter(Boolean);
  lines.forEach((ln, i) => { let m;
    if ((m = ln.match(/^(-?\d+)\s*[, ]\s*(-?\d+)$/)) && base[i]) { base[i].x = +m[1]; base[i].y = +m[2]; }
    else if ((m = ln.match(/^(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*>\s*(-?\d+)\s*,\s*(-?\d+)(?:\s*,\s*(\d+)\s*,\s*(\d+))?$/))) {
      const t = { i, nombre:String(i + 1), sx:+m[1] / o.w, sy:+m[2] / o.h, sw:+m[3] / o.w, sh:+m[4] / o.h, x:+m[5], y:+m[6], w:+(m[7] || m[3]), h:+(m[8] || m[4]) };
      if (base[i]) base[i] = t; else base.push(t); } });
  return base;
}
function canvasSize(){ return mosaicActive() ? { w:P.map.mosW | 0 || 7680, h:P.map.mosH | 0 || 4320 } : outputSize(); }
function layoutStage(){
  const o = canvasSize(), stage = $('stage'), vw = innerWidth, vh = innerHeight;
  let cw = vw, ch = vh, left = 0, top = 0;
  if (OUT.mode !== 'ventana' || mosaicActive() || (typeof multiMode !== 'undefined' && multiMode)) {
    /* ?ajuste=estirar: el lienzo llena toda la ventana sin respetar la proporción. Es para cuando otro programa
       (OBS + Resolume, etc.) captura la ventana y la vuelve a estirar al tamaño del lienzo: así no se pierde alto. */
    if (STRETCH && !mosaicActive()) { cw = vw; ch = vh; }
    else { const s = Math.min(vw / o.w, vh / o.h); cw = Math.round(o.w * s); ch = Math.round(o.h * s);
      left = Math.round((vw - cw) / 2); top = Math.round((vh - ch) / 2); }
  }
  stage.style.left = left + 'px'; stage.style.top = top + 'px'; stage.style.width = cw + 'px'; stage.style.height = ch + 'px';
  OUT.cssW = cw; OUT.cssH = ch;
}

/* =====================================================================
   ELEMENTOS / CONTEXTOS
   ===================================================================== */
const glCanvas = $('gl'), uiCanvas = $('ui'), uiCtx = uiCanvas.getContext('2d');
const scene = document.createElement('canvas'), sctx = scene.getContext('2d', { alpha:true, desynchronized:true });
let S2 = 1;   // escala de la capa 2D (scene) respecto de W,H

const gl = glCanvas.getContext('webgl', { alpha:false, antialias:false, premultipliedAlpha:false, powerPreference:'high-performance', preserveDrawingBuffer:true });
if (!gl) fail('Este navegador no expone WebGL.');
const EXT_VTF = gl ? gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS) > 0 : false;
if (gl) MAX_TEX = gl.getParameter(gl.MAX_TEXTURE_SIZE) || 4096;

/* ---------- helpers GL ---------- */
function sh(t, src){ const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) + '\n' + src); return s; }
function prog(fs, vs){ const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); p._u = {}; p._a = {}; return p; }
const U = (p, n) => p._u[n] !== undefined ? p._u[n] : (p._u[n] = gl.getUniformLocation(p, n));
const AT = (p, n) => p._a[n] !== undefined ? p._a[n] : (p._a[n] = gl.getAttribLocation(p, n));
const quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
function drawQuad(p){ const l = AT(p, 'a_pos'); gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
function makeTex(w, h){ const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; }
function fboFixed(w, h){ const t = makeTex(w, h), f = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
  const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); if (!ok) console.warn('FBO incompleto', w, h); return { t, f, w, h, ok }; }
function freeFBO(o){ if (o) { gl.deleteTexture(o.t); gl.deleteFramebuffer(o.f); } }
function bindFBO(o){ gl.bindFramebuffer(gl.FRAMEBUFFER, o ? o.f : null); gl.viewport(0, 0, o ? o.w : glCanvas.width, o ? o.h : glCanvas.height); }
function useTex(unit, tex, p, name){ gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(U(p, name), unit); }
function uploadCanvas(tex, cv){ gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); }

/* =====================================================================
   SHADERS
   ===================================================================== */
const VS_QUAD = `attribute vec2 a_pos;varying vec2 v_uv;void main(){v_uv=a_pos*.5+.5;gl_Position=vec4(a_pos,0.,1.);}`;
const VS_KEY = `attribute vec2 a_pos;uniform mat3 uH;varying vec2 v_uv;
void main(){vec2 uv=a_pos*.5+.5;v_uv=uv;vec3 p=uH*vec3(uv,1.);gl_Position=vec4(p.xy,0.,p.z);}`;
const FS_BLIT = `precision mediump float;varying vec2 v_uv;uniform sampler2D uTex;void main(){gl_FragColor=vec4(texture2D(uTex,v_uv).rgb,1.);}`;
/* Máscara. uMode: 0 brillo · 1 fondo aprendido · 2 esqueleto · 3 esqueleto y brillo (ambos).
   R = silueta, G = luminancia del video (para la niebla), B = esqueleto solo. */
const FS_MASK = `precision mediump float;varying vec2 v_uv;uniform sampler2D uVid,uBg,uSkel;uniform float uThr,uSoft,uMir;uniform int uMode;uniform vec2 uScale,uMaskRes;
void main(){vec2 q=(v_uv-.5)*uScale+.5;float inside=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);
  if(uMir>.5)q.x=1.-q.x;q=clamp(q,0.,1.);
  vec3 c=texture2D(uVid,q).rgb;float l=dot(c,vec3(.299,.587,.114))*inside;float bg=texture2D(uBg,q).g;
  float sk=texture2D(uSkel,gl_FragCoord.xy/uMaskRes).r;
  float sig=uMode==1?abs(l-bg):l;float sb=smoothstep(uThr-uSoft,uThr+uSoft,sig)*inside;
  float sil=uMode==2?sk:(uMode==3?max(sk*.6,sb*sk):sb);
  gl_FragColor=vec4(sil,l,sk,1.);}`;
const FS_FEED = `precision highp float;varying vec2 v_uv;uniform sampler2D uScene,uPrev;uniform float uDecay,uZoom,uRot,uDrift,uWarp,uWScale,uRise,uTime,uAsp;uniform int uMode;
void main(){vec2 c=v_uv-.5;float s=sin(uRot),co=cos(uRot);c=mat2(co,-s,s,co)*c/uZoom;vec2 puv=c+.5+vec2(uDrift,-uRise);
  if(uWarp>0.){vec2 q=vec2(v_uv.x*uAsp,v_uv.y)*uWScale*6.;vec2 fl=vec2(sin(q.y*1.7+uTime*.6)+sin(q.x*1.1-uTime*.4+q.y*.6),cos(q.x*1.5+uTime*.5)+cos(q.y*1.2+uTime*.3-q.x*.7));puv-=vec2(fl.x/uAsp,fl.y)*uWarp*.0012;}
  vec3 sc=texture2D(uScene,v_uv).rgb;vec3 pv=max(texture2D(uPrev,puv).rgb*uDecay-vec3(1.6/255.),0.);
  if(puv.x<0.||puv.x>1.||puv.y<0.||puv.y>1.)pv=vec3(0.);
  vec3 o;if(uMode==0)o=sc;else if(uMode==1)o=sc+pv;else if(uMode==2)o=1.-(1.-sc)*(1.-pv);else o=max(sc,sc*(.35+pv*1.9)+pv*.25);
  gl_FragColor=vec4(o,1.);}`;
const FS_BRIGHT = `precision mediump float;varying vec2 v_uv;uniform sampler2D uTex;uniform float uThr;
void main(){vec3 c=texture2D(uTex,v_uv).rgb;float l=dot(c,vec3(.2126,.7152,.0722));float k=max(l-uThr,0.)/max(l,1e-4);gl_FragColor=vec4(c*k,1.);}`;
const FS_BLUR = `precision mediump float;varying vec2 v_uv;uniform sampler2D uTex;uniform vec2 uDir;
void main(){vec3 s=texture2D(uTex,v_uv).rgb*.227027;
  s+=(texture2D(uTex,v_uv+uDir*1.3846).rgb+texture2D(uTex,v_uv-uDir*1.3846).rgb)*.316216;
  s+=(texture2D(uTex,v_uv+uDir*3.2307).rgb+texture2D(uTex,v_uv-uDir*3.2307).rgb)*.070270;gl_FragColor=vec4(s,1.);}`;
const FS_COMP = `precision mediump float;varying vec2 v_uv;uniform sampler2D uBase,uBloom;
uniform float uBloomAmt,uChroma,uGlitch,uBlocks,uTime,uVig,uGamma,uFlash,uSlices,uBlend;
uniform vec3 uZoom;                                   /* zoom, desplazamiento x, y */
uniform int uCMode,uTest,uNSeg;uniform vec3 uC0,uC1,uBal;uniform float uMix,uExpo,uCon,uSat,uCGam,uBlk,uWht,uFlag;
uniform vec4 uSeg[8];uniform vec3 uSegRGB[8],uBand[8];          /* tramos (paredes/proyectores): u0,u1,ganancia,negro · RGB */
uniform int uSyncMode;uniform vec3 uMark;uniform vec2 uCRes;   /* sincronización: 1 negro, 2 negro + punto blanco (x,y en uv, radio en px) */
float hash(vec2 v){return fract(sin(dot(v,vec2(12.9898,78.233)))*43758.5453);}
vec3 pattern(vec2 p,float u0,float u1){float x=clamp((p.x-u0)/max(u1-u0,1e-4),0.,1.),y=1.-p.y;
  if(y<.45)return vec3(floor(x*11.)/10.);
  if(y<.85){float i=floor(x*7.);return i<1.?vec3(1,0,0):i<2.?vec3(0,1,0):i<3.?vec3(0,0,1):i<4.?vec3(0,1,1):i<5.?vec3(1,0,1):i<6.?vec3(1,1,0):vec3(1);}
  float k=floor(x*5.);return vec3(k<1.?0.:k<2.?.02:k<3.?.05:k<4.?.1:.2);}
void main(){vec2 uv=(v_uv-.5-uZoom.yz)/uZoom.x+.5;
  float ins=(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)?0.:1.;uv=clamp(uv,0.,1.);
  if(uSyncMode>0){float on=0.;if(uSyncMode==2)on=1.-smoothstep(uMark.z-1.5,uMark.z+.5,length((uv-uMark.xy)*uCRes));gl_FragColor=vec4(vec3(on*ins),1.);return;}
  if(uGlitch>.001){float row=floor(uv.y*uBlocks),seed=floor(uTime*14.),r=hash(vec2(row,seed));
    if(r>1.-uGlitch*.55){uv.x+=(hash(vec2(row,seed+7.))-.5)*uGlitch*.22;uv.y+=(hash(vec2(row,seed+3.))-.5)*uGlitch*.012;}}
  vec2 d=uv-.5;float ca=uChroma*.012*(.35+length(d));
  vec3 b;b.r=texture2D(uBase,uv+d*ca).r;b.g=texture2D(uBase,uv).g;b.b=texture2D(uBase,uv-d*ca).b;
  vec3 c=b+texture2D(uBloom,uv).rgb*uBloomAmt;c*=1.-uVig*dot(d,d)*2.1;c+=uFlash;
  if(uSlices>1.5&&uBlend>0.){float fx=fract(uv.x*uSlices);float e=min(fx,1.-fx)/uBlend;c*=clamp(e,0.,1.)*.5+.5;}
  c=pow(max(c,0.),vec3(1./uGamma))*ins;
  /* tramo físico (pared o proyector) según la posición en la salida, no en la imagen con zoom */
  float sg=1.,sb=0.;vec3 srgb=vec3(1.),band=vec3(1.);float su0=0.,su1=1.;
  for(int i=0;i<8;i++){if(i>=uNSeg)break;vec4 s=uSeg[i];if(v_uv.x>=s.x&&v_uv.x<=s.y){sg=s.z;sb=s.w;srgb=uSegRGB[i];band=uBand[i];su0=s.x;su1=s.y;}}
  if(uTest==1)c=pattern(v_uv,su0,su1);   /* el patrón salta la parte creativa pero pasa por la calibración de salida */
  else{
    c*=uExpo;c=(c-.5)*uCon+.5;float l=dot(max(c,0.),vec3(.2126,.7152,.0722));c=mix(vec3(l),c,uSat);
    if(uCMode==1)c=mix(c,uC1*l,uMix);else if(uCMode==2)c=mix(c,mix(uC0,uC1,clamp(l,0.,1.)),uMix);
    else if(uCMode==3){float lf=clamp(uFlag+l*(1.-uFlag),0.,1.);c=mix(c,band*lf,uMix);}}   /* un color por pared (banderas). uFlag: cuánto se ve la bandera aunque no haya nada dibujado (0 = solo tiñe lo proyectado, 1 = la pared entera del color) */
  c=clamp(c*uBal,0.,1.)*srgb*sg;
  c=uBlk+sb+c*(uWht-uBlk-sb);c=pow(clamp(c,0.,1.),vec3(1./uCGam));
  gl_FragColor=vec4(clamp(c,0.,1.),1.);}`;
/* la imagen de la cámara llevada a la proyección por la calibración de una pared (para verificar la sincronización) */
const FS_CAMWARP = `precision mediump float;varying vec2 v_uv;uniform sampler2D uVid;uniform mat3 uHi;uniform vec2 uRange;uniform vec3 uZoom;uniform float uAlpha;
void main(){vec2 uv=(v_uv-.5-uZoom.yz)/uZoom.x+.5;if(uv.x<uRange.x||uv.x>uRange.y||uv.y<0.||uv.y>1.)discard;
  vec3 q=uHi*vec3((uv.x-uRange.x)/max(uRange.y-uRange.x,1e-5),1.-uv.y,1.);vec2 c=q.xy/q.z;if(q.z<=0.||c.x<0.||c.x>1.||c.y<0.||c.y>1.)discard;
  gl_FragColor=vec4(texture2D(uVid,vec2(c.x,1.-c.y)).rgb,uAlpha);}`;
const FS_FINAL = `precision mediump float;varying vec2 v_uv;uniform sampler2D uTex;
void main(){vec2 uv=v_uv;if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.){gl_FragColor=vec4(0.,0.,0.,1.);return;}gl_FragColor=vec4(texture2D(uTex,uv).rgb,1.);}`;
/* silueta sólida a partir de la máscara (dibuja en el pase GL aditivo) */
const FS_SIL = `precision mediump float;varying vec2 v_uv;uniform sampler2D uMask;uniform vec3 uCol,uEdgeCol;uniform float uOpacity,uSoft,uEdge,uFill;uniform vec2 uRes;
void main(){vec4 m=texture2D(uMask,v_uv);float s=smoothstep(.5-uSoft,.5+uSoft,m.r);
  vec3 c=uCol*s*uOpacity*uFill;
  if(uEdge>0.){vec2 tx=1.5/uRes;float gx=texture2D(uMask,v_uv+vec2(tx.x,0.)).r-texture2D(uMask,v_uv-vec2(tx.x,0.)).r;
    float gy=texture2D(uMask,v_uv+vec2(0.,tx.y)).r-texture2D(uMask,v_uv-vec2(0.,tx.y)).r;c+=uEdgeCol*clamp(length(vec2(gx,gy))*2.,0.,1.)*uEdge;}
  gl_FragColor=vec4(c,1.);}`;
/* puntos: un programa, uMode elige módulo (niebla 0, líneas vivas 1, empuje 2) */
const VS_POINTS = `precision highp float;attribute vec2 a_ref;
uniform sampler2D uMask;uniform vec2 uRes;uniform float uTime;uniform int uMode;
uniform float uZ,uDrift,uScatter,uSelMin,uSoft,uKeep,uForce,uSize;
varying float v_b,v_z;
void main(){
  vec2 ref=a_ref;vec4 m=texture2D(uMask,ref);float sil=m.r,br=m.g;
  vec2 pos=ref*2.-1.;float z=0.;float show=br;
  if(uMode==0){z=br*uZ;pos.x+=sin(uTime*.7+ref.y*30.)*uDrift*.04*br;pos.y+=cos(uTime*.6+ref.x*28.)*uDrift*.04*br;show=br;}
  else if(uMode==1){float sel=smoothstep(uSelMin-uSoft,uSelMin+uSoft,sil);
    vec2 dsp=vec2(sin(ref.x*60.+uTime),cos(ref.y*57.-uTime))*uScatter*.5;pos+=dsp*sel*(1.-uKeep);show=sil;}
  else{vec2 tx=1./uRes;float sx=texture2D(uMask,ref+vec2(tx.x,0.)).r-texture2D(uMask,ref-vec2(tx.x,0.)).r;
    float sy=texture2D(uMask,ref+vec2(0.,tx.y)).r-texture2D(uMask,ref-vec2(0.,tx.y)).r;
    vec2 g=vec2(sx,sy);pos-=g*uForce*.5;show=max(sil,length(g)*4.);}
  if(show<.04){gl_Position=vec4(3.,3.,0.,1.);return;}
  gl_Position=vec4(pos,0.,1.);v_b=show;v_z=z;
  gl_PointSize=clamp(uSize*(.5+show*1.4),1.,42.);}`;
const FS_POINTS = `precision mediump float;varying float v_b,v_z;uniform float uHue,uSpread;
vec3 hsv(float h,float s,float v){vec3 k=vec3(1.,2./3.,1./3.);vec3 p=abs(fract(vec3(h)+k)*6.-3.);return v*mix(vec3(1.),clamp(p-1.,0.,1.),s);}
void main(){vec2 d=gl_PointCoord-.5;float r=dot(d,d);if(r>.25)discard;float a=(1.-r*4.)*v_b;
  float h=fract((uHue+v_z*180.+v_b*uSpread)/360.);gl_FragColor=vec4(hsv(h,.85,1.)*a,a);}`;

/* corner pin por baldosa (proyector): la baldosa se dibuja deformada a 4 esquinas propias dentro de su rectángulo */
const VS_PIN = `attribute vec2 a_pos;uniform vec2 uOff,uScale;uniform mat3 uH;varying vec2 v_uv;void main(){vec2 uv=a_pos*.5+.5;v_uv=uv*uScale+uOff;vec3 p=uH*vec3(uv,1.);gl_Position=vec4(p.xy,0.,p.z);}`;
const VS_TILE = `attribute vec2 a_pos;uniform vec2 uOff,uScale;varying vec2 v_uv;void main(){v_uv=(a_pos*.5+.5)*uScale+uOff;gl_Position=vec4(a_pos,0.,1.);}`;
let pBlit, pMask, pFeed, pBright, pBlur, pComp, pFinal, pPoints, pSil, pTile, pCamWarp, pPin;
try {
  pBlit = prog(FS_BLIT, VS_QUAD); pMask = prog(FS_MASK, VS_QUAD); pFeed = prog(FS_FEED, VS_QUAD);
  pBright = prog(FS_BRIGHT, VS_QUAD); pBlur = prog(FS_BLUR, VS_QUAD); pComp = prog(FS_COMP, VS_QUAD); pFinal = prog(FS_FINAL, VS_KEY);
  pSil = prog(FS_SIL, VS_QUAD); pTile = prog(FS_BLIT, VS_TILE); pCamWarp = prog(FS_CAMWARP, VS_QUAD); pPin = prog(FS_BLIT, VS_PIN);
  if (EXT_VTF) pPoints = prog(FS_POINTS, VS_POINTS);
} catch (e) { fail('Fallo al compilar shaders: ' + e.message); }

/* =====================================================================
   RECURSOS PERSISTENTES
   ===================================================================== */
let sceneTex = makeTex(2, 2), skelTex = makeTex(2, 2);
let fbScene = null, fbFeed = [null, null], fbBright = null, fbB1 = null, fbB2 = null, fbComp = null, fbMask = null, fbKey = null;
let MASK_W = 384, MASK_H = 216;
const maskCv = document.createElement('canvas'), mctx = maskCv.getContext('2d');   // silueta por esqueleto
let readBuf = new Uint8Array(4);   // lectura CPU de la máscara (garabato, lluvia, grilla)
let refBuf = null, refCount = 0;

function buildRefBuffer(){
  const N = Math.round(prof.gridN), asp = Math.sqrt(W / H);
  const Nx = Math.max(8, Math.round(N * asp)), Ny = Math.max(8, Math.round(N / asp));
  const arr = new Float32Array(Nx * Ny * 2); let k = 0;
  for (let y = 0; y < Ny; y++) for (let x = 0; x < Nx; x++) { arr[k++] = (x + .5) / Nx; arr[k++] = (y + .5) / Ny; }
  if (refBuf) gl.deleteBuffer(refBuf);
  refBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, refBuf); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
  refCount = Nx * Ny;
}
function resize(){
  layoutStage();
  const o = outputSize();
  const dprWin = OUT.mode === 'ventana' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
  let scale = dprWin * prof.renderScale;
  // tope del hardware: ningún FBO puede superar MAX_TEXTURE_SIZE (en 13440 px eso importa)
  const capScale = Math.min(MAX_TEX / o.w, MAX_TEX / o.h, 1.5);
  if (scale > capScale) scale = capScale;
  W = Math.max(2, Math.floor(o.w * scale)); H = Math.max(2, Math.floor(o.h * scale)); DPR = W / o.w;
  S2 = clamp(P.perf.scene2d, .3, 1);
  const cs = canvasSize(); if (mosaicActive()) { glCanvas.width = Math.min(cs.w, MAX_TEX); glCanvas.height = Math.min(cs.h, MAX_TEX); } else { glCanvas.width = W; glCanvas.height = H; }
  uiCanvas.width = W; uiCanvas.height = H;
  scene.width = Math.max(2, Math.round(W * S2)); scene.height = Math.max(2, Math.round(H * S2));
  [fbScene, fbFeed[0], fbFeed[1], fbComp, fbBright, fbB1, fbB2, fbMask, fbKey].forEach(freeFBO); fbKey = null;
  fbScene = fboFixed(W, H); fbFeed[0] = fboFixed(W, H); fbFeed[1] = fboFixed(W, H); fbComp = fboFixed(W, H);
  if (mosaicActive()) fbKey = fboFixed(W, H);
  const hw = Math.max(2, W >> 1), hh = Math.max(2, H >> 1);
  fbBright = fboFixed(hw, hh); fbB1 = fboFixed(hw, hh); fbB2 = fboFixed(hw, hh);
  MASK_H = 216; MASK_W = clamp(Math.round(MASK_H * W / H), 64, Math.min(4096, MAX_TEX));
  fbMask = fboFixed(MASK_W, MASK_H); maskCv.width = MASK_W; maskCv.height = MASK_H;
  readBuf = new Uint8Array(MASK_W * MASK_H * 4);
  if (typeof layoutCells === 'function') layoutCells();
  if (typeof onResizeModules === 'function') onResizeModules();
  clearFeedback();
}
function clearFeedback(){ [fbFeed[0], fbFeed[1], fbComp].forEach(o => { if (!o) return; bindFBO(o); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); }); bindFBO(null); if (typeof clearFX === 'function') clearFX(); bindFBO(null); }
addEventListener('resize', () => { if (typeof running !== 'undefined' && running) { resize(); if (typeof updateMainOut === 'function') updateMainOut(); } else layoutStage(); });

/* =====================================================================
   HOMOGRAFÍA (keystone global)
   ===================================================================== */
let corners = [{ x:0, y:0 }, { x:1, y:0 }, { x:1, y:1 }, { x:0, y:1 }];
const resetCorners = () => { corners = [{ x:0, y:0 }, { x:1, y:0 }, { x:1, y:1 }, { x:0, y:1 }]; };
function homography(cs = corners, s = P.map.scale){
  const q = cs.map(c => ({ x:(c.x - .5) * 2 * s, y:(c.y - .5) * 2 * s })); const [p0, p1, p2, p3] = q;
  const dx1 = p1.x - p2.x, dx2 = p3.x - p2.x, dx3 = p0.x - p1.x + p2.x - p3.x, dy1 = p1.y - p2.y, dy2 = p3.y - p2.y, dy3 = p0.y - p1.y + p2.y - p3.y;
  let a, b, c, d, e, f, g, h;
  if (Math.abs(dx3) < 1e-9 && Math.abs(dy3) < 1e-9) { a = p1.x - p0.x; b = p2.x - p1.x; c = p0.x; d = p1.y - p0.y; e = p2.y - p1.y; f = p0.y; g = 0; h = 0; }
  else { const den = dx1 * dy2 - dy1 * dx2; g = (dx3 * dy2 - dy3 * dx2) / den; h = (dx1 * dy3 - dy1 * dx3) / den;
    a = p1.x - p0.x + g * p1.x; b = p3.x - p0.x + h * p3.x; c = p0.x; d = p1.y - p0.y + g * p1.y; e = p3.y - p0.y + h * p3.y; f = p0.y; }
  return new Float32Array([a, d, g, b, e, h, c, f, 1]);
}

/* tramos para la colorimetría por pared / proyector: paredes si las hay, si no las franjas de proyectores */
function colorSegments(){
  const ws = wallRanges(), n = ws.length ? ws.length : Math.max(1, Math.round(P.map.slices || 1));
  const list = ws.length ? ws.map(w => ({ nombre:w.nombre, u0:w.u0, u1:w.u1 })) : Array.from({ length:n }, (_, i) => ({ nombre:'proyector ' + (i + 1), u0:i / n, u1:(i + 1) / n }));
  const segs = P.color.segs || (P.color.segs = []);
  while (segs.length < list.length) segs.push({ gain:1, black:0, r:1, g:1, b:1 });
  return list.slice(0, 8).map((l, i) => Object.assign(l, { c:segs[i] }));
}
/* Colores por pared (modo "bandas"): un color por tramo, de izquierda a derecha. Con tres paredes, una bandera de tres franjas
   verticales queda una franja por pared. */
const BANDERAS = {
  peru: { nombre:'Perú', colores:['#D91023', '#FFFFFF', '#D91023'] },
};
/* Paletas para que la proyección haga juego con el vestuario: toda la imagen pasa a matices de un color (del negro al color de luz,
   según el brillo), con el tono ajustado para cada caso. Son el modo "gradiente" con valores ya elegidos. */
const VESTUARIOS = {
  blanco: { nombre:'Blanco', titulo:'vestuario blanco', mode:'gradiente', c0:'#000000', c1:'#ffffff', mix:1, sat:1, contrast:1, gamma:1.3, exposure:1.1,
            nota:'blancos y grises claros, luminoso' },
  negro:  { nombre:'Negro',  titulo:'vestuario negro',  mode:'gradiente', c0:'#000000', c1:'#c4c4c4', mix:1, sat:1, contrast:1.25, gamma:.8, exposure:1,
            nota:'negros profundos y grises, sin blanco pleno' },
  rojo:   { nombre:'Rojo',   titulo:'vestuario rojo',   mode:'gradiente', c0:'#000000', c1:'#ff1a1a', mix:1, sat:1, contrast:1.05, gamma:1.1, exposure:1,
            nota:'del rojo oscuro al rojo vivo' },
};
/* todos los botones de color de toda la proyección: [id, texto del botón] */
function tintes(){ return [...Object.keys(BANDERAS).map(id => [id, 'Colores de ' + BANDERAS[id].nombre + (id === 'peru' ? ' (P)' : '')]), ...Object.keys(VESTUARIOS).map(id => [id, VESTUARIOS[id].nombre + ' · ' + VESTUARIOS[id].titulo])]; }
const TINTE_CAMPOS = ['mode', 'c0', 'c1', 'mix', 'sat', 'contrast', 'gamma', 'exposure', 'bands', 'bandsName'];
/* prende o apaga un color de toda la proyección (bandera o paleta). Guarda lo que había y lo devuelve al apagar;
   si se pasa de uno a otro, lo guardado sigue siendo lo de antes del primero. Devuelve true si quedó prendido. */
function toggleTinte(id){
  const C = P.color, f = BANDERAS[id], p = VESTUARIOS[id]; if (!f && !p) return false;
  const era = C.tinte || (C.mode === 'bandas' ? C.bandsName : '');
  if (era) {   // quitar el que estaba: vuelve lo guardado (o, si no hay nada guardado, colores libres)
    if (C._antes) { for (const k of TINTE_CAMPOS) if (k in C._antes) C[k] = deepClone(C._antes[k]); }
    else { C.mode = 'libre'; C.mix = 1; }
    C.tinte = ''; if (C.mode !== 'bandas') C.bandsName = '';
  }
  if (era !== id) {
    if (!era || !C._antes) { C._antes = {}; for (const k of TINTE_CAMPOS) C._antes[k] = deepClone(C[k] ?? (k === 'bands' ? [] : '')); }
    if (f) { const n = colorSegments().length || 1;
      C.bands = Array.from({ length:n }, (_, i) => f.colores[Math.min(f.colores.length - 1, Math.floor(i * f.colores.length / n))]);
      C.bandsName = id; C.mode = 'bandas'; C.mix = 1; }
    else for (const k of TINTE_CAMPOS) if (k in p) C[k] = p[k];
    C.tinte = id;
  } else delete C._antes;
  if (typeof Sessions !== 'undefined') Sessions.touch(); if (typeof UI !== 'undefined' && UI.refresh) UI.refresh('proyeccion');
  return C.tinte === id;
}
function toggleBandera(id){ return toggleTinte(id); }
function hexRGB(h){ const m = /^#?([0-9a-f]{6})$/i.exec(h || ''); if (!m) return [1, 1, 1]; const v = parseInt(m[1], 16); return [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255]; }

/* =====================================================================
   AVISOS
   ===================================================================== */
const toastEl = $('toast'); let toastT = 0;
function toast(msg, ms = 2500){ toastEl.textContent = msg; toastEl.classList.remove('hide'); clearTimeout(toastT); if (ms > 0) toastT = setTimeout(() => toastEl.classList.add('hide'), ms); }
function hideToast(){ toastEl.classList.add('hide'); }
const cueEl = $('cue');
function showCue(msg){ cueEl.textContent = msg; cueEl.classList.add('show'); }
function hideCue(){ cueEl.classList.remove('show'); }
function hsl(h, s, l, a = 1){ return `hsla(${h},${s}%,${l}%,${a})`; }
function hsvToRgb(h, s, v){ h = ((h % 360) + 360) % 360 / 60; const i = Math.floor(h), f = h - i, p = v * (1 - s), q = v * (1 - s * f), t = v * (1 - s * (1 - f));
  return [[v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q]][i % 6]; }
