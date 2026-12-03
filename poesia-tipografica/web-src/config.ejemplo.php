<?php
// ─────────────────────────────────────────────────────────────────────────────
//  Copiar este archivo como  config.php  (en la misma carpeta, en el servidor) y elegir las dos claves.
//  Mientras digan CAMBIAR, la página no funciona.
// ─────────────────────────────────────────────────────────────────────────────

// La que usa la PC de la sala para publicar. Larga y difícil (8 caracteres o más). Va también en el .env del
// programa, como DIFUSION_CLAVE. No se comparte con nadie.
$CLAVE_EMISOR = 'CAMBIAR-por-una-clave-larga';

// La que escribe quien entra a mirar. Es la que se comparte.
$CLAVE_ESPECTADOR = 'CAMBIAR';
