// ─────────────────────────────────────────────────────────────────────────────
//  relay.js — Espectador por internet.
//  En la versión alojada (o con ?ver=1) la página no habla con server.py: le pregunta cada medio segundo al relé
//  (api.php, en el mismo hosting) qué pasó en la sala, y se lo entrega a los mismos manejadores que usa el show.
//  Tiene la misma forma que BackendSocket (open, send, handlers por tipo), pero es de sólo lectura.
// ─────────────────────────────────────────────────────────────────────────────

const PASE_KEY = 'charlas-sys.pase';

export class RelaySocket {
  constructor(url, handlers = {}) {
    this.url = url;
    this.handlers = handlers;
    this.open = false;
    this.desde = -1; // último evento recibido (-1: recién llegado, pide la instantánea)
    this.ajustesN = -1;
    this.enVivo = null;
    this.pase = '';
    try {
      this.pase = sessionStorage.getItem(PASE_KEY) || '';
    } catch {
      /* sin sessionStorage: pide la contraseña cada vez */
    }
    this._ui();
    this._start();
  }

  /** El espectador no manda nada a la sala. */
  send() {
    return true;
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
      if (status === 200 && j.configurado === false) return this._gate('Falta configurar la página: en el servidor, copiar config.ejemplo.php como config.php y elegir las claves.', false);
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
    const vista = document.createElement('button');
    vista.id = 'ver-vista';
    vista.type = 'button';
    vista.textContent = propia ? 'Vista: mi pantalla · ver la sala completa' : 'Vista: sala completa · ajustar a mi pantalla';
    vista.addEventListener('click', () => {
      if (propia) q.delete('formato');
      else q.set('formato', 'pantalla');
      location.search = q.toString();
    });
    document.body.append(gate, chip, vista);
    this.gate = gate;
    this.chip = chip;
  }

  _gate(msg, askPassword = true) {
    clearTimeout(this._t);
    this.gate.querySelector('[data-msg]').textContent = msg || 'Show en vivo. Escribí la contraseña para entrar.';
    this.gate.querySelector('input').style.display = askPassword ? '' : 'none';
    this.gate.querySelector('button').style.display = askPassword ? '' : 'none';
    this.gate.classList.add('on');
    if (askPassword) this.gate.querySelector('input').focus();
  }

  async _login(clave) {
    const err = this.gate.querySelector('[data-err]');
    err.textContent = '';
    try {
      const { status, j } = await this._post('entrar', { clave });
      if (status === 200 && j.pase) {
        this.pase = j.pase;
        try {
          sessionStorage.setItem(PASE_KEY, j.pase);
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
      const { status, j } = await this._post('sub', { pase: this.pase, desde: this.desde, ajustes_n: this.ajustesN });
      if (status === 401) {
        // el pase venció (12 horas): se vuelve a pedir la contraseña
        this.pase = '';
        try {
          sessionStorage.removeItem(PASE_KEY);
        } catch {
          /* nada que borrar */
        }
        this._setOpen(false);
        return this._gate('La sesión venció. Escribí la contraseña de nuevo.');
      }
      if (status !== 200) throw new Error(j.error || `HTTP ${status}`);
      this._setOpen(true);
      const snap = j.instantanea;
      const ajustes = snap ? snap.ajustes : j.ajustes;
      if (ajustes) this._deliver({ type: 'settings', settings: ajustes });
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
    const text = msg || (v ? '● EN VIVO' : 'La sala no está transmitiendo en este momento');
    if (this.chip.textContent !== text) this.chip.textContent = text;
    this.chip.classList.toggle('vivo', v);
    this.chip.classList.toggle('on', true);
    if (v !== this.enVivo) {
      this.enVivo = v;
      this.handlers.en_vivo?.({ en_vivo: v });
    }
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
