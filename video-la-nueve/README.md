# La Nueve – Lugares 3 · montaje de 10 s

Video vertical 1080×1920, 30 fps, **10 s**. Tono general: verde #15372D (imagen de referencia). Música: Nils Frahm – *Familiar*.

## Ritmo (`ritmo.py`)
- Tempo: **117,2 BPM** → negra 0,512 s · corchea 0,256 s · semicorchea 0,128 s · compás 4/4 2,047 s.
- La música entra en el **primer tiempo de compás a los 2:17,3** (zona media del tema, la de más energía),
  con fade-in de 0,5 s y fade-out durante la placa del logo.

## Edición (`montaje.py`)
11 cortes sobre la grilla, en 4 compases, con ritmo **lento: solo negras (0,51 s) y blancas (1,02 s)**.
Cada clip se usa una sola vez y se quitaron tomas que se parecían entre sí (08≈07, 18≈17, 20≈10).

| Compás | Figuras | Clips |
|---|---|---|
| 1 | 2 blancas | 06 · 07 (mirando la pantalla) |
| 2 | negra, negra, blanca | 05 · 13 · 09 |
| 3 | negra, negra, blanca | 16 · 11 · 15 |
| 4 | negra, negra, blanca | 17 · 01 · 21 |
| 5 (8,20 s) | — | aparece el logo; la toma 21 sigue y se funde progresivamente al #15372D puro (último ~0,35 s, color puro) |

- Clips oscuros o pixelados (luma < 75): reducción de ruido suave y contraste +28 %.
- Color: corrección hacia verde/cian + capa #15372D en modo *screen* al 50 % y saturación al 85 %.
  La placa final termina en ese verde puro, sin fundido a negro.
- Audio de los inserts al **50 %**.
- El logo (PNG con transparencia) no se usa en el montaje, solo en la placa final.

## Render (Lugares 3: `edl_lugares3.json`, valor por defecto de `--edl`)
```bash
python3 ritmo.py musica.mp3 --json ritmo.json
python3 montaje.py --clips <carpeta_clips> --music musica.mp3 --ritmo ritmo.json --logo logo_la_nueve.png --out la_nueve_10s.mp4
```
`--music-at N` elige otro punto del tema (se ajusta al downbeat más cercano).

## Portada para Instagram
`montaje.py` exporta `<salida>_portada.jpg`: el cuadro del **segundo 6** (toma 15, público con la pared clara)
virado fuerte al verde (duotono #15372D → #A0C0AF al 90 %) y con el **logo de La Nueve en negro** sobre la pared, dentro del recorte 3:4 de la grilla.
Subirla como **Portada** del Reel (Editar portada → Agregar desde el carrete).
El video además abre con la toma 06 (mirando la pantalla), así ningún preview queda negro.

---

# Efimerart 27/11 · montaje vertiginoso de 10 s

Misma estética que Lugares 3 (tono #15372D, logo fundiendo al verde puro, portada verde con logo negro),
pero con edición **vertiginosa**: **38 tomas distintas en 8,2 s**, en corcheas (0,26 s) y semicorcheas (0,13 s).

- Música: *Familiar* desde **1:32,3**, el tramo con más movimiento rítmico (4,2 ataques/s, pulso marcado),
  con fade-in y fade-out. (El 4:09 tenía mucha energía pero acordes sostenidos: 2,2 ataques/s.)
- Tonalización igual a la portada: contraste 0,84, saturación 0,85, capa verde al 62 % y **duotono verde
  de la portada en todo el video** (#15372D → #A0C0AF al 90 %; `"duotone": true`).
- Cada clip se usa una sola vez; se descartan los casi iguales (41≈05, 43≈05, 13≈43, 12≈37, 19≈44, 33≈11).

| Compás | Figuras | Clips |
|---|---|---|
| 1 | 8 corcheas | 05 · 38 · 25 · 40 · 22 · 35 · 15 · 01 (la muestra) |
| 2 | 5 corcheas + 6 semicorcheas | 10 · 37 · 34 · 44 · 21 · 39 · 26 · 29 · 02 · 11 · 17 (DJ y gente) |
| 3 | 8 corcheas | 03 · 04 · 07 · 08 · 09 · 14 · 16 · 18 |
| 4 | 8 semicorcheas + 2 corcheas + negra | 20 · 23 · 24 · 27 · 28 · 30 · 31 · 36 · 42 · 32 · 06 (sigue bajo el logo) |

- Contraste automático en clips con luma < 75.
- Portada: primer cuadro (05) con duotono verde y logo negro sobre la pared clara.

```bash
python3 montaje.py --edl edl_efimerart.json --clips <clips_efimerart> --music musica.mp3 --ritmo ritmo.json --logo logo_la_nueve.png --out efimerart_10s.mp4
```
