# El show en vivo por internet · elzorroazul.studio/charlas-sys

Quien entra a la página con la contraseña ve, desde cualquier computadora, lo mismo que la sala: el loop, las placas,
las palabras que se van diciendo y las imágenes. La sala sigue funcionando igual que siempre; la página sólo mira.

Además hay una **página de control** (`https://elzorroazul.studio/charlas-sys/control/`, con otra contraseña) para
manejar el show desde cualquier lado: elegir loop, placa de un disertante o actividad, tecla 0, cierre, y tocar los
ajustes (estética del loop, color de partículas, logos ocultos, qué avisos muestra la web). Ver
«[La página de control](#la-página-de-control)».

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

La página se publica como cualquier otra de elzorroazul.studio, siguiendo «Cómo subir páginas a las tres webs»:
va en **su propia carpeta** dentro del proyecto **FLAT - Desarrollos** (repositorio privado
`JulianMicicdeRosas/FLAT-Desarrollos`) y GitHub la sube sola al hosting. No hace falta entrar a Namecheap.

```
FLAT - Desarrollos/web/elzorroazul.studio/charlas-sys/index.html   →   https://elzorroazul.studio/charlas-sys/
```

### 1. Elegir las claves (en la PC de la sala)

En la carpeta del programa:

```
npm run web:claves
```

Pregunta **la contraseña de quien mira** (la que vas a compartir) y hace dos cosas:

- arma `web/charlas-sys/config.php` con las **huellas** de las dos claves. Con una huella no se puede entrar ni
  publicar: por eso este archivo sí puede ir a GitHub, que no admite contraseñas escritas;
- anota en el `.env` del programa `DIFUSION_URL` y `DIFUSION_CLAVE` (la clave de la sala, que se genera sola y no
  hay que conocer ni compartir).

Si lo corrés en otra computadora (por ejemplo la Mac del proyecto), agregá `-- --sin-env`: muestra las dos líneas
para copiar en el `.env` de la PC de la sala. La clave de la sala no se manda por chat ni por mail.

### 2. Copiar la carpeta al proyecto del sitio

Copiar **`poesia-tipografica/web/charlas-sys/`** entera (con el `config.php` recién armado) a
`FLAT - Desarrollos/web/elzorroazul.studio/charlas-sys/`. O armarla directo ahí:

```
npm run web -- --destino "RUTA/FLAT - Desarrollos/web/elzorroazul.studio/charlas-sys"
npm run web:claves -- --destino "RUTA/FLAT - Desarrollos/web/elzorroazul.studio/charlas-sys"
```

Va con todo: `index.html`, `api.php`, `config.php`, `assets/`, `logos/`, `loop/` y `datos/` (adentro hay un archivo
que empieza con punto, `.htaccess`; si no llega al servidor, el relé lo repone solo).

### 3. Publicar por GitHub (Forma A de la guía)

En la terminal, dentro de `FLAT - Desarrollos`:

```bash
git pull
git add "web/elzorroazul.studio/charlas-sys"
git commit -m "elzorroazul.studio: nueva página charlas-sys (show en vivo)"
git push
```

Sin terminal: en github.com → `web/elzorroazul.studio/` → «Add file» → «Upload files», arrastrar la carpeta
`charlas-sys` y confirmar en la rama principal. En la pestaña **Actions** corre «Publicar en Namecheap»; con el tilde
verde la página ya está en línea.

### 4. Comprobar

```bash
curl -s -o /dev/null -w '%{http_code}\n' https://elzorroazul.studio/charlas-sys/
curl -s -X POST 'https://elzorroazul.studio/charlas-sys/api.php?a=estado' -d '{}'
```

La primera tiene que dar **200**; la segunda, `{"configurado":true,"en_vivo":false}`. Si dice
`"configurado":false`, no se publicó `config.php`. Si la página da 404, la carpeta no quedó dentro de
`web/elzorroazul.studio/` o falta `index.html` (ver «Si algo falla» en la guía).

### 5. Arrancar la sala y compartir

Arrancar el programa como siempre. En su ventana tiene que aparecer **«Difusión en vivo: publicando»**. Si dice
«sin conexión con la página», al lado está el motivo (clave incorrecta, dirección mal escrita, sin internet). Si el
sitio no responde, el show de la sala sigue igual y vuelve a intentar solo.

**¿Por qué la página dice «La sala no está transmitiendo en este momento» si estoy transmitiendo?** Ese cartel no
mira OBS, el proyector ni el micrófono: aparece cuando **el programa de la sala** (`server.py`) no le mandó nada a la
página en los últimos 15 s. Casi siempre es una de estas:

1. Al `.env` de la PC de la sala le faltan `DIFUSION_URL` y `DIFUSION_CLAVE` (o tienen un espacio o una letra de más).
2. La PC de la sala tiene una versión vieja del programa (sin la difusión): actualizarla.
3. Se agregaron las líneas pero no se reinició el programa (el `.env` se lee al arrancar).
4. La sala no tiene internet o el sitio rechaza la clave (si se corrió `npm run web:claves -- --nueva`, hay que
   publicar el `config.php` nuevo).

Dónde mirarlo en la sala: panel C → **«Web en vivo (página)»** (o panel D → «web en vivo»): `publicando ✓` cuando
la página recibe; si no, dice por qué (`apagada (sin DIFUSION_URL…)`, `sin conexión con la página: …`). Si no
publica, el título de la ventana también lo avisa. Y `diagnostico_windows.bat` / `diagnostico_mac.command` prueban la
conexión con la página («✓ Web en vivo: la página acepta lo que manda esta compu»).

La página de control **no** captura audio: el micrófono y el envío a OpenAI pasan siempre en la compu que corre el
programa (la de la sala o una Mac con `start_mac.command`). La página de control sólo elige escenas y ajustes.

Pasarle a quien va a mirar la dirección `https://elzorroazul.studio/charlas-sys/` y la contraseña. Se pide una vez
por pestaña y dura 12 horas.

### Cambiar la contraseña de quien mira o la de control

`npm run web:claves` otra vez (la clave de la sala se conserva), y publicar de nuevo **sólo** `config.php`. Quien ya
había entrado sigue adentro hasta que venza su pase (12 horas). Para cambiar también la de la sala: `-- --nueva`.

Sin preguntar: `npm run web:claves -- --ver "CONTRASEÑA"` cambia sólo la de quien mira y
`npm run web:claves -- --control "OTRA"` sólo la de control; la que no se nombra queda como estaba.

### Si no se puede usar GitHub

Formas C y D de la guía (SFTP desde la Mac del proyecto, o el administrador de archivos de cPanel): la carpeta va en
`public_html/charlas-sys/`. Es la única situación en la que `config.php` podría escribirse a mano con las claves tal
cual (ver `config.ejemplo.php`); en ese caso **no** subirlo a GitHub.

## Lo que ve el espectador

- Abajo a la izquierda, **● EN VIVO** cuando la sala está transmitiendo, o «La sala no está transmitiendo en este
  momento» (y queda en el loop hasta que vuelva, salvo que la página de control elija otra escena). Los dos avisos y
  el botón de vista se pueden ocultar desde la página de control.
- Abajo a la derecha, el botón de **vista** (aparece al mover el mouse):
  - **Sala completa:** el mismo formato que la sala. Con las tres paredes (8400 × 690) es una tira muy ancha y
    baja: sirve para ver el conjunto.
  - **Mi pantalla:** lo mismo, acomodado a la ventana de quien mira. Es la que conviene para leer.
- Lo que se repite es el contenido (qué palabra, qué imagen, qué escena y cuándo). El lugar exacto de cada letra
  tiene azar propio en cada computadora, igual que en la re-proyección: no es un video de la pared.
- Quien entra con el show empezado ve la escena actual; las palabras dichas antes de entrar no aparecen.

## La página de control

`https://elzorroazul.studio/charlas-sys/control/` pide **su propia contraseña** (la de quien mira no sirve
ahí). Adentro está el mismo panel C de la sala, sin lo que es sólo de
la PC de la sala (clave de OpenAI, micrófono, formato de las paredes, franjas):

- **Atajos › Escena:** botones para loop (L), placa de cada disertante o actividad (1…9 y las de nombre propio), tecla
  0, flechas del loop y cierre (Z).
- **Todos los ajustes del show:** disertantes, loop, presentación, estética del loop (fondo, tarjeta, grilla,
  bloques, tamaño y **color de las partículas**, con la paleta del manual de marca), logos ocultos, etc.
- **Página web:** qué ve quien mira. Se puede **ocultar «La sala no está transmitiendo en este momento»**, el
  «● EN VIVO» y el botón de vista.

Arriba dice cómo está la sala:

- **● Sala transmitiendo · lo que elegís lo hace la sala.** Cada botón llega al programa de la sala (en alrededor de
  un segundo), la pared lo hace y la web lo copia. Los ajustes se guardan en la sala como si se hubieran tocado ahí.
- **○ Sala sin transmitir · la página web muestra lo que elegís acá.** Sin sala, la página de control maneja
  directamente lo que ve la web (loop, placa, cierre). Quien entra después ve lo mismo. Cuando la sala vuelve, manda
  la sala.

Para que la sala obedezca hace falta que la PC de la sala tenga **esta versión del programa** y las líneas
`DIFUSION_URL` y `DIFUSION_CLAVE` en su `.env`. La sala sólo acepta teclas del show y ajustes; nunca la clave de
OpenAI, el micrófono ni el formato. Para que la sala **no** acepte nada de la página de control: arrancar con
`--sin-control-remoto` o poner `CONTROL_REMOTO=0` en el `.env` (la web la sigue mirando igual).

En el celular el panel ocupa toda la pantalla.

## Logos

La página usa los de su carpeta `logos/<grupo>/` en el hosting (los mismos que trae el programa, más el de FLAT).
Para sumar uno alcanza con agregar el archivo ahí y publicar. Para sacar uno ya publicado hay que borrarlo en el
hosting (la publicación por GitHub nunca borra): pedírselo a Julián.

Si en la sala cambiaste logos en `Documentos/Ciclo FLAT/logos`, la página no se entera sola. Para llevarlos:

```
npm run web -- --logos "C:\Users\TU-USUARIO\Documents\Ciclo FLAT\logos"
```

y volver a publicar la carpeta `charlas-sys/logos/`.

## Actualizar la página

Cuando cambie el programa: `npm run web` (vuelve a armar `web/charlas-sys/`; no toca `config.php` ni `datos/`),
copiar la carpeta de nuevo a `FLAT - Desarrollos/web/elzorroazul.studio/charlas-sys/` y publicar con
`git add` + `git commit` + `git push`. GitHub sube sólo lo que cambió, guarda copia de lo que reemplaza y **nunca
borra**: los archivos viejos de `assets/` quedan en el servidor sin molestar. Si después de publicar se ve la versión
anterior, es la caché: abrir con `?v=2` al final o recargar con Ctrl+F5.

## Probarlo sin el hosting

`npm run e2e:web` levanta una sala simulada, un relé con el PHP local y un espectador, y comprueba todo el recorrido
(contraseña, ajustes, loop, placa, palabras, vista, corte de transmisión) y la página de control (su contraseña,
placas y ajustes que llegan a la sala, la web sin sala). Necesita PHP en la línea de comandos.

Para mirar a mano desde la misma red sin subir nada: en la carpeta `web/`, `php -S 0.0.0.0:8088`, poner
`DIFUSION_URL=http://127.0.0.1:8088/charlas-sys` en el `.env` y abrir `http://IP-DE-LA-PC:8088/charlas-sys/`.

## Seguridad y privacidad

- La página muestra en internet lo que dicen los disertantes. Compartir la contraseña sólo con quien corresponda y
  cambiarla (`npm run web:claves` y publicar `config.php`) después de cada función si hace falta.
- Los datos que guarda el relé (los últimos eventos del show) están en `datos/`. Nadie los puede leer desde la web:
  cada archivo lleva una traba propia y la carpeta, un `.htaccess`. Se recortan solos: quedan los últimos 400 eventos.
- La clave de la sala permite publicar en la página. Vive sólo en el `.env` de la PC de la sala; en GitHub y en el
  servidor está su huella, que no sirve para publicar. Si se filtra: `npm run web:claves -- --nueva` y publicar
  `config.php`.
- La huella de la contraseña de quien mira queda en el repositorio privado. Quien tenga acceso a ese repositorio
  podría probar contraseñas contra la huella sin pasar por la página: elegir una que no sea obvia.
- Para dejar de transmitir sin tocar el sitio: borrar `DIFUSION_URL` del `.env`, o arrancar con `--no-difusion`.
- La contraseña de control maneja el show de la sala y lo que ve la web: compartirla sólo con quien opera. En el
  repositorio queda su huella (igual que la de quien mira).

## Estado

**Publicada el 3/12/2026** en `https://elzorroazul.studio/charlas-sys/` (proyecto «FLAT - Desarrollos»,
`web/elzorroazul.studio/charlas-sys/`, publicada por «Publicar en Namecheap»). Comprobado en el hosting real: la
página abre, el relé escribe en `datos/`, ni `datos/` ni `config.php` se pueden leer desde la web, una clave
equivocada no publica ni entra, y una sala de prueba transmitió y un espectador la vio «● EN VIVO» siguiendo el loop.

**Página de control publicada el 3/12/2026** en `https://elzorroazul.studio/charlas-sys/control/` (contraseña de
control entregada aparte; en `config.php` sólo su huella).

3/12/2026, 22:30: el relé y la clave de la sala funcionan (una publicación de prueba con esa clave puso la página
«EN VIVO»), pero la sala no estaba publicando.

Falta: poner `DIFUSION_URL` y `DIFUSION_CLAVE` en el `.env` de la PC de la sala (las dos líneas se entregaron
aparte, no están en ningún repositorio) y probar una función real con la sala transmitiendo. Para que la sala obedezca a la página de control, la PC de la
sala tiene que tener esta versión del programa.
