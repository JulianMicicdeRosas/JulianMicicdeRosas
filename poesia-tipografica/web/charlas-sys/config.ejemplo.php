<?php
// ─────────────────────────────────────────────────────────────────────────────
//  Las claves de la página. Mientras este archivo no exista como  config.php  (o diga CAMBIAR), la página avisa que
//  falta configurar y no muestra nada.
//
//  FORMA RECOMENDADA (la página se publica por GitHub, y ahí no puede haber contraseñas escritas):
//    en la carpeta del programa,   npm run web:claves
//    Pregunta la contraseña de quien mira, genera la clave de la sala y arma config.php con las HUELLAS de las dos
//    (con una huella no se puede entrar ni publicar). Ese config.php se publica con el resto de la carpeta.
//
//  A MANO (sólo si este archivo se crea directo en el servidor y no se sube a ningún repositorio):
// ─────────────────────────────────────────────────────────────────────────────

// La que usa la PC de la sala para publicar. Larga y difícil (8 caracteres o más). Va también en el .env del
// programa, como DIFUSION_CLAVE. No se comparte con nadie.
$CLAVE_EMISOR = 'CAMBIAR-por-una-clave-larga';

// La que escribe quien entra a mirar. Es la que se comparte.
$CLAVE_ESPECTADOR = 'CAMBIAR';
