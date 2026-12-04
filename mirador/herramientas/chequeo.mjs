// Mirador - chequeos desde afuera, por el puerto local de depuracion de Chrome (lanzar con MIRADOR_CDP=9222).
// Lo usa herramientas/reiniciar_sala.ps1.   Uso:  node chequeo.mjs estado | cadena
//   estado: como esta Mirador por dentro (placa, sesion, camara, cuadros por segundo, ventana de salida).
//   cadena: prende el patron de ajuste unos segundos y mira con la camara si llega a las paredes,
//           cuanto tarda y que zona de cada proyector se ilumina.
// Imprime una sola linea JSON. Si no puede hablar con Mirador: {"error":"..."} y codigo de salida 2.
const PUERTO = process.env.MIRADOR_CDP || '9222';
const cmd = process.argv[2] || 'estado';
function fin(obj, code = 0) { console.log(JSON.stringify(obj)); process.exit(code); }

const ESTADO = `(async()=>{
  if (typeof started === 'undefined' || !started) return { arrancado:false, error:(document.getElementById('err')||{}).textContent || 'Mirador no termino de encender' };
  const e = gl.getExtension('WEBGL_debug_renderer_info'), src = sources[0];
  await new Promise(r => setTimeout(r, 1500));
  const fps = await new Promise(res => { let n = 0, t0 = performance.now(); const g = now => { n++; if (now - t0 < 2000) requestAnimationFrame(g); else res(Math.round(n * 1000 / (now - t0))); }; requestAnimationFrame(g); setTimeout(() => res(0), 5000); });
  return { arrancado:true, simulacion:!!simMode, placa:e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : '?', sesion:Sessions.current || '', plantilla:plantillaActual || '',
    fps, perfil:prof.name, errores:Guardian.errs || 0, camara:src ? src.label : '', camaraViva:!!(src && src.stream && src.stream.getVideoTracks()[0] && src.stream.getVideoTracks()[0].readyState === 'live'), camaraCortes:typeof CamVigia !== 'undefined' ? CamVigia.cortes : null, videoListo:!!(src && src.video && src.video.readyState >= 2),
    deteccionMs:src && src._diag ? Math.round(src._diag.ms) : null, errorDeteccion:DET.error || '', salidaAbierta:!!(Salida.isOpen && Salida.isOpen()),
    sincronizado:src && src.cal && src.cal.synced ? src.cal.synced.t : '', color:P.color.tinte || P.color.mode, cuerposMax:P.track.maxPoses, lienzo:OUT.w + 'x' + OUT.h };
})()`;

const CADENA = `(async()=>{
  const src = sources[0], v = src && src.video; if (!v || v.readyState < 2) return { error:'la camara no da imagen' };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const c = document.createElement('canvas'); c.width = 640; c.height = 360; const x = c.getContext('2d', { willReadFrequently:true });
  const W0 = wallRanges();
  // zonas: una por slice de Resolume (lienzo 8400): nombre, x de inicio y fin
  const SL = [['Oeste 0-1200',0,1200],['Oeste 1200-2400',1200,2400],['Oeste 2400-3172',2400,3172],['Norte 3172-3457',3172,3457],['Norte 3450-4650',3450,4650],['Norte 4650-4945',4650,4945],['Este 4945-6000',4945,6000],['Este 6000-7200',6000,7200],['Este 7200-8400',7200,8400]];
  const tot = W0.reduce((a, w) => a + w.w, 0) || 8400;
  const zonas = SL.map(([n, a, b]) => { const pts = [];
    for (const f of [.2, .5, .8]) { const u = (a + (b - a) * f) / tot, wi = W0.findIndex(w => u >= w.u0 && u <= w.u1); if (wi < 0 || !src._calH || !src._calH[wi]) continue;
      const w = W0[wi], p = applyH(src._calH[wi].Hi, (u - w.u0) / (w.u1 - w.u0), .22); if (p.x > .02 && p.x < .98 && p.y > .02 && p.y < .98) pts.push(p); }
    return { n, pts }; });
  const medir = () => { x.drawImage(v, 0, 0, 640, 360); const d = x.getImageData(0, 0, 640, 360).data; let s = 0; for (let i = 0; i < d.length; i += 16) s += d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11;
    const z = zonas.map(q => { if (!q.pts.length) return null; let a = 0; for (const p of q.pts) { const X = Math.round(p.x * 640), Y = Math.round(p.y * 360), k = x.getImageData(X - 4, Y - 4, 8, 8).data; let t = 0; for (let j = 0; j < k.length; j += 4) t += k[j] * .3 + k[j + 1] * .59 + k[j + 2] * .11; a += t / 64; } return a / q.pts.length; });
    return { total:s / (d.length / 16), z }; };
  const antes = { test:P.map.testGrid, negro:P.map.blackout };
  // 1) todo negro  2) patron  3) negro otra vez: la diferencia es lo que Mirador pone en las paredes
  P.map.testGrid = false; P.map.blackout = true; await wait(3500); const n1 = medir();
  P.map.blackout = false; P.map.testGrid = true; const t0 = performance.now(); let demora = null; const serie = [];
  for (let i = 0; i < 30; i++) { await wait(150); const m = medir(); serie.push(Math.round(m.total)); if (demora === null && m.total - n1.total > 8) demora = Math.round(performance.now() - t0); }
  await wait(800); const p1 = medir();
  P.map.testGrid = antes.test; P.map.blackout = antes.negro;
  return { negro:Math.round(n1.total), patron:Math.round(p1.total), diferencia:Math.round(p1.total - n1.total), demoraMs:demora,
    zonas:zonas.map((q, i) => ({ nombre:q.n, visible:q.pts.length > 0, negro:n1.z[i] === null ? null : Math.round(n1.z[i]), patron:p1.z[i] === null ? null : Math.round(p1.z[i]) })) };
})()`;

let list;
try { list = await (await fetch('http://127.0.0.1:' + PUERTO + '/json')).json(); }
catch (e) { fin({ error:'Chrome de Mirador no responde en el puerto ' + PUERTO + ' (¿se abrio con MIRADOR_CDP?)' }, 2); }
const page = list.find(t => t.type === 'page' && /127\.0\.0\.1:876\d\/index\.html/.test(t.url));
if (!page) fin({ error:'no encuentro la pagina de Mirador (paginas abiertas: ' + list.filter(t => t.type === 'page').map(t => t.url.slice(0, 60)).join(' | ') + ')' }, 2);
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r, j) => { ws.onopen = r; ws.onerror = () => j(new Error('ws')); }).catch(() => fin({ error:'no pude conectar con la pagina de Mirador' }, 2));
const res = await new Promise(r => { ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id === 1) r(d); };
  ws.send(JSON.stringify({ id:1, method:'Runtime.evaluate', params:{ expression:cmd === 'cadena' ? CADENA : ESTADO, awaitPromise:true, returnByValue:true } })); });
ws.close();
if (res.result && res.result.exceptionDetails) fin({ error:'error dentro de Mirador: ' + String((res.result.exceptionDetails.exception || {}).description || res.result.exceptionDetails.text).slice(0, 200) }, 2);
fin(res.result.result.value || { error:'sin respuesta' });
