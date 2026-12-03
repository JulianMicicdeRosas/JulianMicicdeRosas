#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
//  Elige las claves de la página en vivo y arma su config.php SIN contraseñas escritas.
//
//    npm run web:claves                         (pregunta la contraseña de quien mira)
//    npm run web:claves -- --ver "la-que-comparto"
//    npm run web:claves -- --destino "…/FLAT - Desarrollos/web/elzorroazul.studio/charlas-sys"
//    npm run web:claves -- --nueva              (cambia también la clave de la sala)
//    otras: --url <dirección de la página> · --env <otro archivo .env> · --sin-env (no toca el .env: muestra las líneas)
//
//  Qué hace:
//    · config.php (en web/charlas-sys/, o en --destino): guarda sólo las HUELLAS de las dos claves. Con una huella no
//      se puede entrar ni publicar, así que el archivo se sube con la página por GitHub como cualquier otro.
//    · .env de este programa: DIFUSION_URL y DIFUSION_CLAVE (la clave de la sala, que se genera sola). Por eso
//      conviene correrlo en la PC de la sala. En otra computadora: --sin-env y copiar las dos líneas que muestra.
// ─────────────────────────────────────────────────────────────────────────────
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const has = (name) => process.argv.includes(name);
const arg = (name) => {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] || '' : '';
};
const VUELTAS = 120000;

/** Huella de la contraseña de quien mira (corta, elegida por una persona): lenta de probar. */
export function huellaEspectador(clave, sal = crypto.randomBytes(16)) {
  return `pbkdf2:${VUELTAS}:${sal.toString('hex')}:${crypto.pbkdf2Sync(clave, sal, VUELTAS, 32, 'sha256').toString('hex')}`;
}
/** Huella de la clave de la sala (larga y al azar). */
export const huellaEmisor = (clave) => `sha256:${crypto.createHash('sha256').update(clave).digest('hex')}`;

function leerEnv(file) {
  try {
    return fs.readFileSync(file, 'utf8');
  } catch {
    return '';
  }
}
function ponerEnv(texto, clave, valor) {
  const linea = `${clave}=${valor}`;
  const re = new RegExp(`^\\s*#?\\s*${clave}\\s*=.*$`, 'm');
  if (re.test(texto)) return texto.replace(re, linea);
  return `${texto}${texto && !texto.endsWith('\n') ? '\n' : ''}${linea}\n`;
}

async function preguntar(texto) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const r = await new Promise((ok) => rl.question(texto, ok));
  rl.close();
  return r.trim();
}

async function main() {
  const destino = path.resolve(arg('--destino') || path.join(ROOT, 'web', 'charlas-sys'));
  const url = (arg('--url') || 'https://elzorroazul.studio/charlas-sys').replace(/\/+$/, '');
  const envFile = path.resolve(arg('--env') || path.join(ROOT, '.env'));
  let env = leerEnv(envFile);

  let ver = arg('--ver');
  if (!ver) ver = await preguntar('Contraseña para quien entra a mirar (la que vas a compartir, 4 caracteres o más): ');
  if (ver.length < 4 || /cambiar/i.test(ver)) {
    console.error('La contraseña tiene que tener 4 caracteres o más (y no decir «cambiar»). No cambié nada.');
    process.exit(1);
  }

  // la clave de la sala: se conserva la del .env si ya hay una (así no hay que tocar la sala al cambiar la otra)
  const previa = (env.match(/^\s*DIFUSION_CLAVE\s*=\s*(\S+)\s*$/m) || [])[1] || '';
  const conservar = previa.length >= 16 && !has('--nueva') && !has('--sin-env');
  const emisor = conservar ? previa : crypto.randomBytes(24).toString('base64url');

  fs.mkdirSync(destino, { recursive: true });
  const php = `<?php
// Armado por «npm run web:claves». Son huellas, no las claves: con esto no se puede entrar ni publicar.
// Para cambiar las claves, volver a correr ese comando y publicar este archivo de nuevo.
$HASH_EMISOR = '${huellaEmisor(emisor)}';
$HASH_ESPECTADOR = '${huellaEspectador(ver)}';
`;
  fs.writeFileSync(path.join(destino, 'config.php'), php);

  console.log(`\nListo: ${path.join(destino, 'config.php')}  (sólo huellas: se publica con la página)`);
  if (has('--sin-env')) {
    console.log(`\nEn el .env del programa, en la PC de la sala, poner estas dos líneas:\n\n  DIFUSION_URL=${url}\n  DIFUSION_CLAVE=${emisor}\n`);
  } else {
    env = ponerEnv(ponerEnv(env, 'DIFUSION_URL', url), 'DIFUSION_CLAVE', emisor);
    fs.writeFileSync(envFile, env);
    console.log(`       ${envFile}  (DIFUSION_URL y DIFUSION_CLAVE${conservar ? ', la clave de la sala no cambió' : ''})`);
    console.log('\nSi este programa no es el de la PC de la sala, copiar esas dos líneas del .env al .env de la sala.');
  }
  console.log('Falta: publicar la carpeta charlas-sys (con este config.php adentro) y arrancar el programa en la sala.');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
