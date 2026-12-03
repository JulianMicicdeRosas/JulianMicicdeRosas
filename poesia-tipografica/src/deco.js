// ─────────────────────────────────────────────────────────────────────────────
//  deco.js — Grilla tenue y bloques de píxeles del loop.
//  Como las placas del festival: una cuadrícula fina sobre el negro y cuadrados del color de acento que aparecen y
//  cambian de lugar a los saltos, encajados en la cuadrícula. Va encima del fondo y debajo de los logos y el título.
// ─────────────────────────────────────────────────────────────────────────────
import { frameRect, wallLayout } from './frame.js';

export class LoopDeco {
  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.id = 'loopdeco';
    document.body.appendChild(this.canvas);
    this.g = this.canvas.getContext('2d');
    this.blocks = [];
    this.key = '';
    this.nextAt = 0;
    this.on = false;
    window.addEventListener('resize', () => (this.key = ''));
  }

  /** @param opts { on, grilla, bloques, acento } · se llama en cada cuadro; sólo redibuja cuando algo cambia */
  update(now, { on, grilla = true, bloques = true, acento = '#ccff00', evitar = [] }) {
    this.evitar = evitar.filter(Boolean);
    const ek = this.evitar.map((e) => `${e.x0.toFixed(2)},${e.y0.toFixed(2)},${e.x1.toFixed(2)},${e.y1.toFixed(2)}`).join(';');
    if (ek !== this.ek) {
      // cambió lo que hay en pantalla (otro grupo de logos, el título): los bloques se reacomodan ya
      this.ek = ek;
      this.blocks = [];
      this.nextAt = 0;
    }
    const show = on && (grilla || bloques);
    if (show !== this.on) {
      this.on = show;
      this.canvas.classList.toggle('on', show);
    }
    if (!show) return;
    const r = frameRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.round(r.w * dpr), H = Math.round(r.h * dpr);
    const walls = wallLayout().walls;
    const key = `${W}x${H}|${grilla}|${bloques}|${acento}|${walls.map((w) => w.x0.toFixed(3)).join(',')}`;
    let redraw = false;
    if (key !== this.key) {
      this.key = key;
      this.canvas.width = W;
      this.canvas.height = H;
      this.blocks = [];
      this.nextAt = 0;
      redraw = true;
    }
    // la cuadrícula: 15 celdas de alto (como en las placas); en cada pared arranca desde su borde
    const cell = H / 15;
    if (bloques && now >= this.nextAt) {
      this.nextAt = now + 700 + Math.random() * 900;
      this._shuffle(walls, W, H, cell);
      redraw = true;
    }
    if (!redraw) return;
    const g = this.g;
    g.clearRect(0, 0, W, H);
    if (grilla) {
      g.strokeStyle = 'rgba(255,255,255,0.075)';
      g.lineWidth = Math.max(1, Math.round(dpr));
      g.beginPath();
      for (const w of walls) {
        const x0 = w.x0 * W, x1 = w.x1 * W;
        for (let x = x0; x <= x1 + 0.5; x += cell) {
          g.moveTo(Math.round(x) + 0.5, 0);
          g.lineTo(Math.round(x) + 0.5, H);
        }
      }
      for (let y = 0; y <= H + 0.5; y += cell) {
        g.moveTo(0, Math.round(y) + 0.5);
        g.lineTo(W, Math.round(y) + 0.5);
      }
      g.stroke();
    }
    if (bloques) {
      g.fillStyle = acento;
      for (const b of this.blocks) g.fillRect(Math.round(b.x), Math.round(b.y), Math.ceil(cell), Math.ceil(cell));
    }
  }

  /** Bloques en los bordes de cada pared (arriba, abajo y a los costados), en racimos; cada vez cambia una parte. */
  _shuffle(walls, W, H, cell) {
    const rows = 15;
    const place = (w) => {
      const x0 = w.x0 * W, cols = Math.max(4, Math.floor(((w.x1 - w.x0) * W) / cell));
      // lejos del centro de la pared: ahí van los logos y el título
      let c, r;
      for (let k = 0; k < 40; k++) {
        c = Math.floor(Math.random() * cols);
        r = Math.floor(Math.random() * rows);
        const fx = (x0 + (c + 0.5) * cell) / W, fy = ((r + 0.5) * cell) / H;
        const hit = this.evitar.some((e) => fx > e.x0 && fx < e.x1 && fy > e.y0 && fy < e.y1);
        const dx = Math.abs((c + 0.5) / cols - 0.5) * 2, dy = Math.abs((r + 0.5) / rows - 0.5) * 2;
        // fuera de lo ocupado; y si la pared está libre, más hacia los bordes que al medio
        if (!hit && (this.evitar.length || dx > 0.55 || dy > 0.6 || Math.random() < 0.25)) return { wall: w, c, r, x: x0 + c * cell, y: r * cell };
      }
      return null; // no hay lugar libre en esta pared
    };
    const per = (w) => Math.round(Math.min(22, Math.max(8, (((w.x1 - w.x0) * W) / H) * 3.2)));
    if (!this.blocks.length) {
      for (const w of walls) {
        for (let n = per(w); n > 0; ) {
          const b = place(w);
          n--;
          if (!b) continue;
          this.blocks.push(b);
          // racimo en damero: un vecino en diagonal
          if (n > 0 && Math.random() < 0.55) {
            const d = { ...b, c: b.c + (Math.random() < 0.5 ? 1 : -1), r: b.r + (Math.random() < 0.5 ? 1 : -1) };
            d.x = w.x0 * W + d.c * cell;
            d.y = d.r * cell;
            const fx = (d.x + cell / 2) / W, fy = (d.y + cell / 2) / H;
            const libre = !this.evitar.some((e) => fx > e.x0 && fx < e.x1 && fy > e.y0 && fy < e.y1);
            if (libre && d.r >= 0 && d.r < rows && d.x >= w.x0 * W && d.x + cell <= w.x1 * W + 1) {
              this.blocks.push(d);
              n--;
            }
          }
        }
      }
      return;
    }
    // salto: una cuarta parte cambia de lugar
    for (let i = 0; i < this.blocks.length; i++) {
      if (Math.random() >= 0.25) continue;
      const b = place(this.blocks[i].wall);
      if (b) this.blocks[i] = b;
    }
  }
}
