# El show en vivo por internet · elzorroazul.studio/charlas-sys

Quien entra a la página con la contraseña ve, desde cualquier computadora, lo mismo que la sala: el loop, las placas,
las palabras que se van diciendo y las imágenes. La sala sigue funcionando igual que siempre; la página sólo mira.

```
PC de la sala (programa con el micrófono)
   └─► publica lo que pasa ─► elzorroazul.studio/charlas-sys/api.php  (el «relé», en tu hosting)
                                        ▲
        quien mira, con la contraseña ──┘  (su navegador dibuja el show)
```

Por qué así: el hosting del sitio es un WordPress compartido. Sirve páginas y PHP, pero no puede correr el programa
en Python que toma el micrófono. Entonces el programa se queda en la sala y le cuenta al sitio qué está pasando.

## Qué viaja y qué no

- **Viaja:** las palabras transcriptas, las imágenes del director, la escena (loop, placa, tecla 0, cierre), el nivel
  de voz y los ajustes del show (nombres de los artistas, loop, formato, colores).
- **No viaja:** el audio, la clave de OpenAI, la carpeta de grabaciones ni el micrófono elegido.
- El espectador **sólo mira**: no tiene panel C ni teclas del show (la F pone pantalla completa).
- Demora: alrededor de un segundo.

## Puesta en marcha (una sola vez)

### 1. Subir la carpeta

Subir **`poesia-tipografica/web/charlas-sys/`** entera a la raíz del sitio (donde están `wp-admin` y `wp-content`),
con ese mismo nombre. Se puede con el administrador de archivos del hosting o por FTP. Queda en
`https://www.elzorroazul.studio/charlas-sys`.

Dentro de `datos/` hay un archivo que empieza con punto (`.htaccess`). Algunos programas lo ocultan: activar «mostrar
archivos ocultos» y comprobar que se haya subido.

### 2. Elegir las claves, en el servidor

En la carpeta subida, copiar `config.ejemplo.php` como **`config.php`** y editarlo:

```php
$CLAVE_EMISOR = 'una-clave-larga-y-dificil';   // la usa la PC de la sala; no se comparte
$CLAVE_ESPECTADOR = 'la-que-compartis';        // la escribe quien entra a mirar
```

Mientras digan `CAMBIAR`, la página avisa que falta configurar y no muestra nada.

### 3. Decirle al programa de la sala dónde publicar

En el `.env` del programa (en la PC de la sala):

```
DIFUSION_URL=https://www.elzorroazul.studio/charlas-sys
DIFUSION_CLAVE=una-clave-larga-y-dificil
```

Arrancar el programa como siempre. En su ventana tiene que aparecer **«Difusión en vivo: publicando»**. Si dice
«sin conexión con la página», al lado está el motivo (clave incorrecta, dirección mal escrita, sin internet). Si el
sitio no responde, el show de la sala sigue igual y vuelve a intentar solo.

### 4. Compartir

Pasarle a quien va a mirar la dirección y la contraseña del espectador. La contraseña se pide una vez por pestaña y
dura 12 horas.

## Lo que ve el espectador

- Abajo a la izquierda, **● EN VIVO** cuando la sala está transmitiendo, o «La sala no está transmitiendo en este
  momento» (y queda en el loop hasta que vuelva).
- Abajo a la derecha, el botón de **vista** (aparece al mover el mouse):
  - **Sala completa:** el mismo formato que la sala. Con las tres paredes (8400 × 690) es una tira muy ancha y
    baja: sirve para ver el conjunto.
  - **Mi pantalla:** lo mismo, acomodado a la ventana de quien mira. Es la que conviene para leer.
- Lo que se repite es el contenido (qué palabra, qué imagen, qué escena y cuándo). El lugar exacto de cada letra
  tiene azar propio en cada computadora, igual que en la re-proyección: no es un video de la pared.
- Quien entra con el show empezado ve la escena actual; las palabras dichas antes de entrar no aparecen.

## Logos

La página usa los de su carpeta `logos/<grupo>/` en el hosting (los mismos que trae el programa, más el de FLAT).
Para sumar o sacar uno alcanza con subir o borrar el archivo ahí; no hay que tocar nada más.

Si en la sala cambiaste logos en `Documentos/Ciclo FLAT/logos`, la página no se entera sola. Para llevarlos:

```
npm run web -- --logos "C:\Users\TU-USUARIO\Documents\Ciclo FLAT\logos"
```

y volver a subir la carpeta `web/charlas-sys/logos/`.

## Actualizar la página

Cuando cambie el programa: `npm run web` (vuelve a armar `web/charlas-sys/`) y subir de nuevo `index.html`,
`assets/`, `api.php` y, si cambiaron, `logos/` y `loop/`. **No borrar `config.php` ni `datos/` del servidor.**

## Probarlo sin el hosting

`npm run e2e:web` levanta una sala simulada, un relé con el PHP local y un espectador, y comprueba todo el recorrido
(contraseña, ajustes, loop, placa, palabras, vista, corte de transmisión). Necesita PHP en la línea de comandos.

Para mirar a mano desde la misma red sin subir nada: en la carpeta `web/`, `php -S 0.0.0.0:8088`, poner
`DIFUSION_URL=http://127.0.0.1:8088/charlas-sys` en el `.env` y abrir `http://IP-DE-LA-PC:8088/charlas-sys/`.

## Seguridad y privacidad

- La página muestra en internet lo que dicen los disertantes. Compartir la contraseña sólo con quien corresponda y
  cambiarla (en `config.php`) después de cada función si hace falta.
- Los datos que guarda el relé (los últimos eventos del show) están en `datos/`. Nadie los puede leer desde la web:
  cada archivo lleva una traba propia y la carpeta, un `.htaccess`. Se recortan solos: quedan los últimos 400 eventos.
- La clave del emisor permite publicar en la página. Si se filtra, cambiarla en `config.php` y en el `.env`.
- Para dejar de transmitir sin tocar el sitio: borrar `DIFUSION_URL` del `.env`, o arrancar con `--no-difusion`.

## Qué no se probó

Todo esto se probó con un servidor PHP local, no en el hosting real: falta comprobar ahí que la carpeta se sirva
bien (WordPress no debería meterse con una carpeta que existe) y que `datos/` se pueda escribir. Si la página queda
en «Sin conexión con la página», mirar los permisos de escritura de `charlas-sys/datos/`.
