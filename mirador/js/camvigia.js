/* Mirador · vigía de la cámara
   Si la cámara se corta (el USB se desconecta un instante, Windows la suspende, alguien toca el cable),
   el navegador da por terminada la conexión y la imagen queda congelada: no se detecta a nadie hasta recargar.
   Acá se revisa cada 1,5 s y se reabre sola apenas la cámara vuelve, sin perder la calibración ni la sincronización
   (se conserva la misma fuente; solo cambia el stream). */
const CamVigia = {
  cortes:0, ultimo:null, _t:new Map(), _ocupado:false,
  // '' = bien · 'terminada' = el navegador cerró la conexión · 'congelada' = la conexión sigue pero no llegan cuadros
  estado(src){
    const t = camTrack(src); if (!t || t.readyState === 'ended') return 'terminada';
    const v = src.video, ahora = performance.now(), m = this._t.get(src.id);
    if (!m || m.ct !== v.currentTime) { this._t.set(src.id, { ct:v.currentTime, at:ahora }); return ''; }
    return ahora - m.at > 8000 ? 'congelada' : '';
  },
  async reabrir(src){
    await refreshCameraList();
    // la misma cámara: por id y, si Windows le cambió el id al reconectarla, por nombre
    const dev = availableCameras.find(c => c.deviceId === src.deviceId) || (src.devLabel && availableCameras.find(c => c.label === src.devLabel));
    if (!dev) return false;
    const stream = await openStream(dev.deviceId);
    try { src.stream?.getTracks().forEach(t => t.stop()); } catch (e) {}
    src.stream = stream; src.deviceId = dev.deviceId; src.video.srcObject = stream; await src.video.play();
    await applyCamHW(src); this._t.delete(src.id);
    return true;
  },
  async revisar(){
    if (this._ocupado || typeof sources === 'undefined') return; this._ocupado = true;
    try {
      for (const src of sources) {
        if (src.deviceId === 'sim' || !src.stream) continue;
        if (!src.devLabel) { const t = camTrack(src); if (t && t.label) src.devLabel = t.label; }
        const por = this.estado(src);
        if (!por) continue;
        const ahora = Date.now();
        if (por === 'congelada' && src._reabierta && ahora - src._reabierta < 30000) continue;   // no insistir si reabrir no la descongela
        if (!src._cortada) { src._cortada = ahora; this.cortes++; this.ultimo = new Date().toISOString(); console.warn('Cámara ' + por + ': ' + src.label); toast('Se cortó la cámara: la reabro apenas vuelva…', 0); }
        let ok = false; try { ok = await this.reabrir(src); } catch (e) { console.warn('No pude reabrir la cámara todavía:', e.name || e); }
        if (ok) {
          toast('La cámara volvió (' + Math.max(1, Math.round((Date.now() - src._cortada) / 1000)) + ' s sin imagen)', 5000);
          src._cortada = 0; src._reabierta = Date.now();
          if (typeof UI !== 'undefined') UI.refresh('camaras');
        }
      }
    } finally { this._ocupado = false; }
  },
};
setInterval(() => CamVigia.revisar(), 1500);
navigator.mediaDevices?.addEventListener?.('devicechange', () => setTimeout(() => CamVigia.revisar(), 600));
