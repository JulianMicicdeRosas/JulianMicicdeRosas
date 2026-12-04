// Color de las partículas (figuras de puntos del loop y de las ilustraciones): panel C → «Partículas».
// gama «verdes» (los verdes del manual de marca FLAT, mezclados o uno solo), «manual» (los demás colores del manual),
// «blanco» (como flatfestival.org) o «libre» (cualquier color); y el contraste de la luz sobre las partículas.

export const VERDES = [
  ['#ccff00', 'Lima · Conexión Sonora'],
  ['#e5ff80', 'Lima claro'],
  ['#a3cc00', 'Lima oscuro'],
  ['#30d618', 'Verde · Blockchain'],
  ['#8ef07f', 'Verde claro'],
  ['#1e8a0f', 'Verde oscuro'],
];
export const MANUAL = [
  ['#ff9898', 'Rosa'], ['#9999ff', 'Ciclo Refracción'], ['#3333cb', 'Cinema Liminal'], ['#cccccc', 'Talleres y charlas'],
  ['#9900cc', 'Espacio Inmersivo'], ['#0074ff', 'Hackatón'], ['#e6005c', 'Exposición'], ['#8ecddd', 'Órbita Performer'],
];
export const GAMAS = { verdes: 'Verdes de marca', manual: 'Otros colores del manual', blanco: 'Blanco', libre: 'Color libre' };

const HEX = /^#[0-9a-f]{6}$/i;
const LIMAS = new Set(['#ccff00', '#e5ff80', '#a3cc00']);

/** Lo que hay que pintar: color principal, el segundo (mezcla de la gama) y el contraste (1 = como siempre). */
export function particulas(settings) {
  const viejo = settings?.loop_estilo?.color_particulas; // antes: un solo color en «Estética del loop»
  const p = { gama: '', color: '', mezcla: true, contraste: 1, ...(settings?.particulas || {}) };
  let color = HEX.test(p.color || '') ? p.color.toLowerCase() : HEX.test(viejo || '') ? viejo.toLowerCase() : '#ffffff';
  let gama = GAMAS[p.gama] ? p.gama : VERDES.some(([c]) => c === color) ? 'verdes' : color === '#ffffff' ? 'blanco' : MANUAL.some(([c]) => c === color) ? 'manual' : 'libre';
  if (gama === 'blanco') color = '#ffffff';
  if (gama === 'verdes' && !VERDES.some(([c]) => c === color)) color = VERDES[0][0];
  // mezcla de verdes: cada partícula toma uno de los dos verdes de marca (lima ↔ verde, en el tono elegido)
  const par = LIMAS.has(color) ? '#30d618' : '#ccff00';
  const color2 = gama === 'verdes' && p.mezcla !== false ? par : color;
  const contraste = Math.min(3, Math.max(0.3, +p.contraste || 1));
  return { gama, color, color2, mezcla: p.mezcla !== false, contraste };
}
