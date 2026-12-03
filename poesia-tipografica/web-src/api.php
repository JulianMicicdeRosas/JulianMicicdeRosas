<?php
// ─────────────────────────────────────────────────────────────────────────────
//  charlas-sys · relé del show en vivo
//
//  La PC de la sala (server.py) le manda acá lo que pasa en el show; quien entra a la página con la contraseña lo
//  recibe y su navegador dibuja lo mismo. No hay base de datos: todo queda en la carpeta datos/.
//
//  Acciones (todas por POST, con JSON en el cuerpo):
//    pub     la sala publica eventos            (encabezado X-Clave-Emisor)
//    entrar  el espectador manda la contraseña  → pase válido por 12 horas
//    sub     el espectador pide lo nuevo        (campo «pase»)
//    estado  ¿está configurado? ¿hay transmisión? (sin contraseña: no devuelve nada del show)
//    logos   lista de los logos de la carpeta logos/ (sin contraseña: son imágenes públicas)
// ─────────────────────────────────────────────────────────────────────────────
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('X-LiteSpeed-Cache-Control: no-cache');
header('X-Robots-Tag: noindex, nofollow');

$DIR = __DIR__ . '/datos';
$F_EVENTOS = $DIR . '/eventos.php';       // una línea JSON por evento (la primera línea impide verlo desde la web)
$F_FOTO = $DIR . '/instantanea.php';      // último estado: ajustes, escena, numeración
$F_SECRETO = $DIR . '/secreto.php';
$GUARDA = "<?php exit; ?>\n";
const VIVO_S = 15;          // sin publicaciones en este tiempo: «la sala no está transmitiendo»
const MAX_BYTES = 1500000;  // el archivo de eventos se recorta al pasar este tamaño
const CONSERVAR = 400;      // …dejando los últimos eventos
const PASE_HORAS = 12;

function salir($codigo, $datos) {
    http_response_code($codigo);
    echo json_encode($datos, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

// config.php trae las dos claves de una de dos formas:
//   · como huellas (HASH_…): las arma «npm run web:claves». No sirven para entrar ni para publicar, así que el
//     archivo puede ir en el repositorio privado que publica el sitio.
//   · escritas tal cual (CLAVE_…): sólo si el archivo se crea a mano en el servidor y no se sube a ningún repositorio.
$CLAVE_EMISOR = '';
$CLAVE_ESPECTADOR = '';
$HASH_EMISOR = '';
$HASH_ESPECTADOR = '';
if (is_file(__DIR__ . '/config.php')) require __DIR__ . '/config.php';

function clara_valida($clave, $minimo) {
    return strlen($clave) >= $minimo && stripos($clave, 'CAMBIAR') === false;
}

/** ¿La clave recibida es la configurada? Huella «sha256:hex» o «pbkdf2:vueltas:sal:hex»; si no hay, la escrita. */
function clave_ok($recibida, $clara, $huella, $minimo) {
    $recibida = (string) $recibida;
    $p = explode(':', (string) $huella);
    if ($p[0] === 'sha256' && count($p) === 2 && strlen($p[1]) === 64) {
        return hash_equals(strtolower($p[1]), hash('sha256', $recibida));
    }
    if ($p[0] === 'pbkdf2' && count($p) === 4 && ctype_digit($p[1]) && ctype_xdigit($p[2]) && strlen($p[3]) === 64) {
        $vueltas = min(1000000, max(1000, (int) $p[1]));
        return hash_equals(strtolower($p[3]), hash_pbkdf2('sha256', $recibida, hex2bin($p[2]), $vueltas, 64));
    }
    return clara_valida($clara, $minimo) && hash_equals($clara, $recibida);
}

function huella_valida($h) {
    return (bool) preg_match('/^(sha256:[0-9a-f]{64}|pbkdf2:\d+:([0-9a-f]{2})+:[0-9a-f]{64})$/i', (string) $h);
}

$sinConfigurar = !(huella_valida($HASH_EMISOR) || clara_valida($CLAVE_EMISOR, 8))
    || !(huella_valida($HASH_ESPECTADOR) || clara_valida($CLAVE_ESPECTADOR, 4));

if ($_SERVER['REQUEST_METHOD'] !== 'POST') salir(405, ['error' => 'sólo POST']);
$a = $_GET['a'] ?? '';
$crudo = file_get_contents('php://input');
$cuerpo = json_decode($crudo ?: '{}', true);
if (!is_array($cuerpo)) salir(400, ['error' => 'JSON inválido']);
if (!is_dir($DIR)) @mkdir($DIR, 0755, true);
// segunda llave de la carpeta de datos (la primera es la traba de cada archivo); se repone si no llegó al servidor
if (is_dir($DIR) && !is_file($DIR . '/.htaccess')) @file_put_contents($DIR . '/.htaccess', "<IfModule mod_authz_core.c>\n  Require all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\n  Order allow,deny\n  Deny from all\n</IfModule>\n");

function leer_foto($f, $guarda) {
    if (!is_file($f)) return ['n' => 0, 't' => 0, 'ajustes' => null, 'escena' => null];
    $j = json_decode(substr((string) file_get_contents($f), strlen($guarda)), true);
    return is_array($j) ? $j + ['n' => 0, 't' => 0, 'ajustes' => null, 'escena' => null] : ['n' => 0, 't' => 0, 'ajustes' => null, 'escena' => null];
}

function secreto($f, $guarda) {
    if (is_file($f)) {
        $s = trim(substr((string) file_get_contents($f), strlen($guarda)));
        if (strlen($s) >= 32) return $s;
    }
    $s = bin2hex(random_bytes(32));
    file_put_contents($f, $guarda . $s, LOCK_EX);
    return $s;
}

function pase_valido($pase, $secreto) {
    $p = explode('.', (string) $pase);
    if (count($p) !== 2 || !ctype_digit($p[0])) return false;
    return (int) $p[0] > time() && hash_equals(hash_hmac('sha256', $p[0], $secreto), $p[1]);
}

// lista de logos por carpeta (logos/<grupo>/…): se arma mirando la carpeta, así se pueden sumar o sacar por FTP
if ($a === 'logos') {
    $out = [];
    foreach (glob(__DIR__ . '/logos/*', GLOB_ONLYDIR) ?: [] as $d) {
        $files = [];
        foreach (scandir($d) ?: [] as $f) {
            if (preg_match('/\.(png|jpe?g|webp|gif|svg)$/i', $f)) $files[] = 'logos/' . basename($d) . '/' . rawurlencode($f);
        }
        sort($files, SORT_NATURAL | SORT_FLAG_CASE);
        $out['logos/' . basename($d)] = $files;
    }
    salir(200, ['logos' => $out]);
}

if ($a === 'estado') {
    $foto = leer_foto($F_FOTO, $GUARDA);
    salir(200, ['configurado' => !$sinConfigurar, 'en_vivo' => !$sinConfigurar && time() - (int) $foto['t'] <= VIVO_S]);
}
if ($sinConfigurar) salir(503, ['error' => 'falta configurar: armar config.php con «npm run web:claves» y publicarlo con la página']);

// ── la sala publica ──────────────────────────────────────────────────────────
if ($a === 'pub') {
    $clave = $_SERVER['HTTP_X_CLAVE_EMISOR'] ?? '';
    if (!clave_ok($clave, $CLAVE_EMISOR, $HASH_EMISOR, 8)) {
        usleep(600000);
        salir(403, ['error' => 'clave del emisor incorrecta']);
    }
    $eventos = $cuerpo['eventos'] ?? [];
    if (!is_array($eventos) || count($eventos) > 2000) salir(400, ['error' => 'eventos inválidos']);
    $candado = fopen($DIR . '/candado', 'c');
    flock($candado, LOCK_EX);
    $foto = leer_foto($F_FOTO, $GUARDA);
    $lineas = '';
    foreach ($eventos as $m) {
        if (!is_array($m) || !isset($m['type'])) continue;
        if ($m['type'] === 'settings') {           // los ajustes no van a la cola: quedan en la instantánea
            $foto['ajustes'] = $m['settings'] ?? null;
            $foto['ajustes_n'] = ($foto['ajustes_n'] ?? 0) + 1;
            continue;
        }
        if ($m['type'] === 'estado') $foto['escena'] = $m;
        $foto['n']++;
        $lineas .= json_encode(['i' => $foto['n'], 'm' => $m], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n";
    }
    if ($lineas !== '') {
        if (!is_file($F_EVENTOS)) file_put_contents($F_EVENTOS, $GUARDA);
        file_put_contents($F_EVENTOS, $lineas, FILE_APPEND);
        clearstatcache();
        if (filesize($F_EVENTOS) > MAX_BYTES) {
            $todas = file($F_EVENTOS, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
            file_put_contents($F_EVENTOS, $GUARDA . implode("\n", array_slice($todas, -CONSERVAR)) . "\n");
        }
    }
    $foto['t'] = time();
    file_put_contents($F_FOTO, $GUARDA . json_encode($foto, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
    flock($candado, LOCK_UN);
    salir(200, ['ok' => true, 'n' => $foto['n']]);
}

// ── el espectador entra ──────────────────────────────────────────────────────
$secreto = secreto($F_SECRETO, $GUARDA);
if ($a === 'entrar') {
    if (!clave_ok($cuerpo['clave'] ?? '', $CLAVE_ESPECTADOR, $HASH_ESPECTADOR, 4)) {
        sleep(1);  // frena a quien prueba claves
        salir(403, ['error' => 'contraseña incorrecta']);
    }
    $vence = (string) (time() + PASE_HORAS * 3600);
    salir(200, ['pase' => $vence . '.' . hash_hmac('sha256', $vence, $secreto)]);
}

// ── el espectador pide lo nuevo ──────────────────────────────────────────────
if ($a === 'sub') {
    if (!pase_valido($cuerpo['pase'] ?? '', $secreto)) salir(401, ['error' => 'pase vencido o inválido']);
    $foto = leer_foto($F_FOTO, $GUARDA);
    $desde = (int) ($cuerpo['desde'] ?? -1);
    $ajustesN = (int) ($foto['ajustes_n'] ?? 0);
    $resp = ['n' => (int) $foto['n'], 'en_vivo' => time() - (int) $foto['t'] <= VIVO_S, 'ajustes_n' => $ajustesN, 'eventos' => []];
    // recién llegado (o la numeración volvió a empezar): recibe la instantánea y sigue desde ahora
    if ($desde < 0 || $desde > $foto['n']) {
        $resp['instantanea'] = ['ajustes' => $foto['ajustes'], 'escena' => $foto['escena']];
        salir(200, $resp);
    }
    if ((int) ($cuerpo['ajustes_n'] ?? -1) !== $ajustesN) $resp['ajustes'] = $foto['ajustes'];
    if ($desde < $foto['n'] && is_file($F_EVENTOS)) {
        $fh = fopen($F_EVENTOS, 'r');
        fgets($fh);  // la línea de guarda
        // la cola puede ser larga: se salta de a bloques hasta cerca del final
        $tam = filesize($F_EVENTOS);
        $faltan = $foto['n'] - $desde;
        if ($faltan < 200 && $tam > 400000) {
            fseek($fh, -300000, SEEK_END);
            fgets($fh);  // línea cortada
        }
        while (($l = fgets($fh)) !== false) {
            $e = json_decode($l, true);
            if (is_array($e) && $e['i'] > $desde) $resp['eventos'][] = $e;
        }
        fclose($fh);
        // si el espectador quedó muy atrás (pestaña dormida), no se le manda todo: salta a lo último
        if (count($resp['eventos']) > 600) {
            $resp['eventos'] = array_slice($resp['eventos'], -150);
            $resp['salto'] = true;
        }
    }
    salir(200, $resp);
}

salir(404, ['error' => 'acción desconocida']);
