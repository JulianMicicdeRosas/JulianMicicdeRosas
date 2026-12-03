// ─────────────────────────────────────────────────────────────────────────────
//  relay.js — Espectador por internet.
//  En la versión alojada (o con ?ver=1) la página no habla con server.py: le pregunta cada medio segundo al relé
//  (api.php, en el mismo hosting) qué pasó en la sala, y se lo entrega a los mismos manejadores que usa el show.
//  Tiene la misma forma que BackendSocket (open, send, handlers por tipo). El espectador es de sólo lectura.
//
//  Con { control: true } es la página de control (charlas-sys/control): entra con su propia contraseña y manda al relé
//  las teclas del show, los ajustes, su escena y los pedidos de cronograma. El relé se los pasa a la sala (que los
//  levanta cada segundo) y, mientras la sala no transmite, la página web muestra lo que se elige acá.
// ─────────────────────────────────────────────────────────────────────────────

export class RelaySocket {
  constructor(url, handlers = {}, { control = false } = {}) {
    this.url = url;
    this.handlers = handlers;
    this.control = control;
    this.paseKey = control ? 'charlas-sys.control' : 'charlas-sys.pase';
    this.open = false;
    this.desde = -1; // último evento recibido (-1: recién llegado, pide la instantánea)
    this.ajustesN = -1;
    this.cronogramaT = 0;
    this.enVivo = null;
    this.listo = false;
    this.vista = { en_vivo: true, aviso: true, boton: true }; // qué avisos muestra la página web (ajuste «web_vista»)
    this.salida = { mandos: [] }; // lo que la página de control tiene para mandar
    this.pase = '';
    try {
      this.pase = sessionStorage.getItem(this.paseKey) || '';
    } catch {
      /* sin sessionStorage: pide la contraseña cada vez */
    }
    this._ui();
    this._start();
  }

  /**
   * El espectador no manda nada. La página de control manda teclas del show, ajustes, su escena y pedidos de
   * cronograma; lo demás (micrófono, clave, carpetas) es de la PC de la sala y no viaja: devuelve false.
   */
  send(m) {
    if (!this.control) return true;
    if (!m || !this.pase) return false;
    const o = this.salida;
    if (m.type === 'mando') o.mandos.push({ key: m.key || '', action: m.action || '' });
    else if (m.type === 'save_settings') o.ajustes = m.settings;
    else if (m.type === 'estado') {
      // la escena de esta página sólo le importa a la web mientras la sala no transmite
      if (this.enVivo) return true;
      const s = JSON.stringify(m.escena);
      if (s === this._escenaEnviada && performance.now() - (this._escenaAt || 0) < 5000) return true;
      this._escenaEnviada = s;
      this._escenaAt = performance.now();
      o.estado = { escena: m.escena, label: m.label || '' };
    } else if (m.type === 'cronograma') o.cronograma = { fecha: m.fecha || '' };
    else return false;
    clearTimeout(this._tf);
    this._tf = setTimeout(() => this._flush(), 60);
    return true;
  }

  async _flush() {
    const o = this.salida;
    if (!o.mandos.length && !o.ajustes && !o.estado && !o.cronograma) return;
    this.salida = { mandos: [] };
    try {
      const { status, j } = await this._post('ctl', { pase: this.pase, ...o });
      if (status === 401) return this._vencido();
      if (status !== 200) throw new Error(j.error || `HTTP ${status}`);
      if (typeof j.sala === 'boolean') this._live(j.sala);
      this.handlers.enviado?.(o);
      this._poll(); // lo recién mandado vuelve enseguida (la tecla, como eco)
    } catch (e) {
      // no salió: se reintenta con lo próximo (las teclas viejas se descartan: ya pasó su momento)
      if (o.ajustes && !this.salida.ajustes) this.salida.ajustes = o.ajustes;
      this.handlers.error_envio?.(String(e.message || e));
    }
  }
  _vencido() {
    this.pase = '';
    try {
      sessionStorage.removeItem(this.paseKey);
    } catch {
      /* nada que borrar */
    }
    this._setOpen(false);
    return this._gate('La sesión venció. Escribí la contraseña de nuevo.');
  }

  /** Avisos de la página web (ajuste «web_vista» del panel C): «● EN VIVO», «La sala no está transmitiendo», vista. */
  setVista(v = {}) {
    this.vista = { en_vivo: v.en_vivo !== false, aviso: v.aviso !== false, boton: v.boton !== false };
    if (!this.control) this.vistaBtn.classList.toggle('oculto', !this.vista.boton);
    this._pintar();
  }

  async _post(a, body) {
    const r = await fetch(`${this.url}${this.url.includes('?') ? '&' : '?'}a=${a}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      cache: 'no-store',
    });
    let j = {};
    try {
      j = await r.json();
    } catch {
      /* respuesta que no es JSON (p. ej. una página de error del hosting) */
    }
    return { status: r.status, j };
  }

  async _start() {
    try {
      const { status, j } = await this._post('estado', {});
      if (status === 200 && j.configurado === false) return this._gate('Falta configurar la página: armar config.php con «npm run web:claves» y publicarlo.', false);
      if (status === 200 && this.control && j.control === false) return this._gate('La página de control no tiene contraseña todavía: «npm run web:claves -- --control …» y publicar config.php.', false);
    } catch {
      /* sin red: se reintenta al pedir */
    }
    if (this.pase) this._poll();
    else this._gate('');
  }

  // ── contraseña ─────────────────────────────────────────────────────────────
  _ui() {
    const gate = document.createElement('form');
    gate.id = 'ver-gate';
    gate.innerHTML = `<p data-msg></p><input type="password" autocomplete="current-password" placeholder="Contraseña" aria-label="Contraseña"><button type="submit">Entrar</button><p class="err" data-err></p>`;
    gate.addEventListener('submit', (e) => {
      e.preventDefault();
      this._login(gate.querySelector('input').value);
    });
    const chip = document.createElement('div');
    chip.id = 'ver-chip';
    // Vista: «sala completa» respeta el formato de la sala (una tira ancha, como las paredes); «mi pantalla» acomoda
    // lo mismo a esta ventana. Se guarda en la dirección (?formato=pantalla), así el enlace se puede compartir.
    const q = new URLSearchParams(location.search);
    const propia = q.get('formato') === 'pantalla';
    const vista = (this.vistaBtn = document.createElement('button'));
    vista.id = 'ver-vista';
    vista.type = 'button';
    vista.textContent = propia ? 'Vista: mi pantalla · ver la sala completa' : 'Vista: sala completa · ajustar a mi pantalla';
    vista.addEventListener('click', () => {
      if (propia) q.delete('formato');
      else q.set('formato', 'pantalla');
      location.search = q.toString();
    });
    if (this.control) {
      document.body.classList.add('remoto');
      document.body.append(gate, chip);
    } else document.body.append(gate, chip, vista);
    this.gate = gate;
    this.chip = chip;
  }

  _gate(msg, askPassword = true) {
    clearTimeout(this._t);
    this.gate.querySelector('[data-msg]').textContent = msg || (this.control ? 'Página de control del show. Escribí la contraseña de control.' : 'Show en vivo. Escribí la contraseña para entrar.');
    this.gate.querySelector('input').style.display = askPassword ? '' : 'none';
    this.gate.querySelector('button').style.display = askPassword ? '' : 'none';
    this.gate.classList.add('on');
    if (askPassword) this.gate.querySelector('input').focus();
  }

  async _login(clave) {
    const err = this.gate.querySelector('[data-err]');
    err.textContent = '';
    try {
      const { status, j } = await this._post(this.control ? 'ctl_entrar' : 'entrar', { clave });
      if (status === 200 && j.pase) {
        this.pase = j.pase;
        try {
          sessionStorage.setItem(this.paseKey, j.pase);
        } catch {
          /* queda sólo en memoria */
        }
        this.gate.classList.remove('on');
        this.gate.querySelector('input').value = '';
        this._poll();
      } else err.textContent = j.error || `No pude entrar (${status}).`;
    } catch {
      err.textContent = 'No pude conectarme. Revisá tu conexión y probá de nuevo.';
    }
  }

  // ── pedir lo nuevo ─────────────────────────────────────────────────────────
  _deliver(m) {
    const fn = m && this.handlers[m.type];
    if (!fn) return;
    try {
      fn(m);
    } catch (e) {
      console.error('[relé] manejador', m.type, e);
    }
  }

  async _poll() {
    clearTimeout(this._t);
    let wait = 500;
    try {
      const { status, j } = await this._post('sub', { pase: this.pase, desde: this.desde, ajustes_n: this.ajustesN, cronograma_t: this.cronogramaT });
      if (status === 401) return this._vencido(); // el pase venció (12 horas): se vuelve a pedir la contraseña
      if (status !== 200) throw new Error(j.error || `HTTP ${status}`);
      this._setOpen(true);
      const snap = j.instantanea;
      const ajustes = snap ? snap.ajustes : j.ajustes;
      if (ajustes) this._deliver({ type: 'settings', settings: ajustes });
      if (j.cronograma) {
        this.cronogramaT = j.cronograma_t || 0;
        this._deliver({ ...j.cronograma, type: 'cronograma' });
      }
      if (!this.listo) {
        this.listo = true; // ya llegó lo que había en el relé (o no había nada): la página de control puede mandar
        this.handlers.listo?.();
      }
      if (snap?.escena) this._deliver(snap.escena);
      this.ajustesN = j.ajustes_n ?? this.ajustesN;
      for (const e of j.eventos || []) this._deliver(e.m);
      this.desde = j.n ?? this.desde;
      this._live(!!j.en_vivo);
      if (!j.en_vivo) wait = 2500; // sin transmisión: se pregunta más espaciado
    } catch (e) {
      this._setOpen(false);
      this._live(false, 'Sin conexión con la página. Reintentando…');
      wait = 3000;
    }
    this._t = setTimeout(() => this._poll(), document.hidden ? Math.max(wait, 2000) : wait);
  }

  _setOpen(v) {
    if (v === this.open) return;
    this.open = v;
    (v ? this.handlers.open : this.handlers.close)?.();
  }

  _live(v, msg = '') {
    this._msg = msg;
    if (v !== this.enVivo) {
      this.enVivo = v;
      this._escenaEnviada = ''; // la sala se apagó o volvió: la página de control vuelve a contar su escena
      this.handlers.en_vivo?.({ en_vivo: v });
    }
    this._pintar();
  }

  _pintar() {
    const v = !!this.enVivo, msg = this._msg;
    const text = this.control
      ? msg || (v ? '● Sala transmitiendo · lo que elegís lo hace la sala' : '○ Sala sin transmitir · la página web muestra lo que elegís acá')
      : msg || (v ? '● EN VIVO' : 'La sala no está transmitiendo en este momento');
    if (this.chip.textContent !== text) this.chip.textContent = text;
    this.chip.classList.toggle('vivo', v);
    // la página web puede no mostrar los avisos (panel de control → Página web); un problema de conexión sí se ve
    const mostrar = this.control || !!msg || (v ? this.vista.en_vivo : this.vista.aviso);
    this.chip.classList.toggle('on', mostrar);
  }
}

/** Logos de la versión alojada: la lista la da el relé mirando la carpeta logos/ del hosting (no el backend). */
let indice = null;
export async function staticLogos(carpeta, url = new URL('api.php', location.href).href) {
  if (!indice) {
    indice = fetch(`${url}${url.includes('?') ? '&' : '?'}a=logos`, { method: 'POST', body: '{}', cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : {}))
      .then((j) => j.logos || {})
      .catch(() => ({}));
  }
  const key = String(carpeta || '').replace(/^\/+|\/+$/g, '');
  return ((await indice)[key] || []).map((f) => new URL(f, url).href);
}
