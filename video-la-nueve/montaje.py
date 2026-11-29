#!/usr/bin/env python3
"""Montajes de 10 s de La Nueve (vertical 1080x1920), cortados a la grilla rítmica.

Uso:
  python3 ritmo.py musica.mp3 --json ritmo.json
  python3 montaje.py --clips DIR --music musica.mp3 --ritmo ritmo.json --logo logo.png \
                     --edl edl_lugares3.json --out salida.mp4 [--music-at 137.5]

- La música entra en un primer tiempo de compás del medio del tema (cerca de --music-at),
  con fade-in y fade-out.
- Los cortes caen sobre la grilla: compases (2,047 s a 117 BPM), blancas y negras.
- Audio de los inserts al 50 %.
- En el primer tiempo del compás 5 aparece el logo; la última toma se funde al color puro.
"""
import argparse, json, os, subprocess
import numpy as np
from PIL import Image

W, H, FPS = 1080, 1920, 30
TOTAL = 10.0
INSERT_VOL = 0.5
BARS = 4  # compases de inserts antes del logo
TINT = "0x15372D"  # verde de la imagen de referencia
GRADE = ("colorbalance=rs=-0.08:gs=0.03:bs=0.01:rm=-0.06:gm=0.03:rh=-0.03:bh=-0.01,"
         "eq=saturation=0.85")
TINT_OPACITY = 0.5
COVER_TINT = 0.9  # intensidad del virado verde de la portada
COVER_LIGHT = (160, 192, 175)  # tono de las luces en el duotono
ENHANCE_FX = "hqdn3d=3:3:4:4,eq=contrast=1.28:brightness=0.03:gamma=1.08"
ENHANCE_LUMA = 75  # clips con luma media menor se consideran oscuros / pixelados

# La secuencia de cada video vive en un JSON (ver edl_*.json):
#   "edl": [[clip, segundo de entrada, corcheas, punch-in], ...]  (cada compás = 8 corcheas;
#           0.5 = semicorchea)
#   "music_at": segundo aproximado del tema donde entra la música (se ajusta al downbeat)
#   "enhance": clips a los que se sube el contraste (si falta, se detecta por luma)
#   "cover_at": segundo del video usado como portada
#   "cover_logo": [x, y, ancho relativo] del logo negro en la portada
#   "contrast", "saturation", "tint_opacity": tonalización opcional (más verde, menos contraste)
#   "duotone": true aplica a todo el video el virado verde de la portada
EDL, ENHANCE, COVER_AT, COVER_LOGO = [], set(), 6.0, (40, 420, 0.41)


DUOTONE = False  # aplicar al video el mismo virado verde que la portada


def duotone_filter():
    """Mismo duotono que la portada (sombras TINT, luces COVER_LIGHT, mezcla COVER_TINT), como
    matriz de color + desplazamiento: out = (1-k)*img + k*(dark + (light-dark)*luma)."""
    k, w = COVER_TINT, (0.299, 0.587, 0.114)
    dark = [int(TINT[i:i + 2], 16) for i in (2, 4, 6)]
    m, off = [], []
    for c, ch in enumerate("rgb"):
        span = (COVER_LIGHT[c] - dark[c]) / 255
        for j, src in enumerate("rgb"):
            m.append(f"{ch}{src}={(1 - k) * (c == j) + k * span * w[j]:.5f}")
        off.append(f"{ch}='clip(val+{k * dark[c]:.3f},0,255)'")
    return f"format=rgb24,colorchannelmixer={':'.join(m)},lutrgb={':'.join(off)}"


def load_edl(path, clips_dir):
    global EDL, ENHANCE, COVER_AT, COVER_LOGO
    cfg = json.load(open(path))
    EDL = [tuple(e) for e in cfg["edl"]]
    assert sum(e[2] for e in EDL) == BARS * 8, "el EDL debe sumar BARS compases"
    assert len({e[0] for e in EDL}) == len(EDL), "cada clip se usa una sola vez"
    COVER_AT = cfg.get("cover_at", COVER_AT)
    COVER_LOGO = tuple(cfg.get("cover_logo", COVER_LOGO))
    global GRADE, TINT_OPACITY
    # tonalización opcional por video: contraste final (<1 = más suave) y opacidad del verde
    if "contrast" in cfg or "saturation" in cfg:
        GRADE += f",eq=contrast={cfg.get('contrast', 1.0)}:saturation={cfg.get('saturation', 1.0)}"
    TINT_OPACITY = cfg.get("tint_opacity", TINT_OPACITY)
    global DUOTONE
    DUOTONE = bool(cfg.get("duotone", False))
    return cfg
    if "enhance" in cfg:
        ENHANCE = set(cfg["enhance"])
    else:
        ENHANCE = set()
        for name, start, _, _ in EDL:
            raw = subprocess.check_output(["ffmpeg", "-v", "error", "-ss", f"{start + 0.1:.2f}", "-i",
                                           os.path.join(clips_dir, name + ".mp4"), "-frames:v", "1",
                                           "-vf", "scale=270:480,format=gray", "-f", "rawvideo", "-"])
            if np.frombuffer(raw, np.uint8).mean() < ENHANCE_LUMA:
                ENHANCE.add(name)
    print("clips con más contraste:", " ".join(sorted(ENHANCE)) or "ninguno")


def downbeat_near(r, t):
    """Primer tiempo de compás más cercano a t (fase de compás con más ataques)."""
    beats, env, fps = r["beats"], r["onset"], r["fps"]
    at = lambda x: env[min(int(round(x * fps)), len(env) - 1)]
    phase = max(range(4), key=lambda k: sum(at(b) for b in beats[k::4]))
    downs = beats[phase::4]
    return min(downs, key=lambda d: abs(d - t))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--clips", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--music", required=True)
    ap.add_argument("--ritmo", required=True)
    ap.add_argument("--music-at", type=float, default=None)
    ap.add_argument("--logo")
    ap.add_argument("--edl", default=os.path.join(os.path.dirname(os.path.abspath(__file__)),
                                                  "edl_lugares3.json"))
    a = ap.parse_args()
    cfg = load_edl(a.edl, a.clips)
    if a.music_at is None:
        a.music_at = cfg.get("music_at", 137.5)

    r = json.load(open(a.ritmo))
    eighth = 30.0 / r["bpm"]
    m0 = downbeat_near(r, a.music_at)

    # tiempos de corte sobre la grilla -> frames (el redondeo no se acumula)
    cuts, acc = [0], 0
    for _, _, n, _ in EDL:
        acc += n
        cuts.append(round(acc * eighth * FPS))
    logo_f = cuts[-1]
    logo_t = logo_f / FPS

    inputs, filt, labels = [], [], []

    def graded(i, name, nf, punch=0):
        z = 1.18 if punch else 1.0
        sw, sh = int(W * z) // 2 * 2, int(H * z) // 2 * 2
        filt.append(f"[{i}:v:0]scale={sw}:{sh}:force_original_aspect_ratio=increase,crop={W}:{H},"
                    f"setsar=1,fps={FPS},trim=end_frame={nf},setpts=PTS-STARTPTS,"
                    f"{ENHANCE_FX + ',' if name in ENHANCE else ''}{GRADE},format=gbrp[g{i}]")
        filt.append(f"color={TINT}:s={W}x{H}:r={FPS},format=gbrp[c{i}]")
        duo = f",{duotone_filter()}" if DUOTONE else ""
        filt.append(f"[g{i}][c{i}]blend=all_mode=screen:all_opacity={TINT_OPACITY}:shortest=1{duo},"
                    f"format=gbrp[t{i}]")

    def insert_audio(i, d, fade_out=0.008):
        filt.append(f"[{i}:a:0]aresample=48000,aformat=channel_layouts=stereo,atrim=duration={d:.4f},"
                    f"asetpts=PTS-STARTPTS,afade=in:d=0.008,afade=out:st={d - fade_out:.4f}:d={fade_out},"
                    f"volume={INSERT_VOL}[a{i}]")

    for i, ((name, start, _, punch), f0, f1) in enumerate(zip(EDL, cuts, cuts[1:])):
        nf = f1 - f0; d = nf / FPS
        inputs += ["-ss", f"{start:.3f}", "-t", f"{d + 0.2:.3f}", "-i", os.path.join(a.clips, name + ".mp4")]
        graded(i, name, nf, punch)
        filt.append(f"[t{i}]format=yuv420p[v{i}]")
        insert_audio(i, d)
        labels.append(f"[v{i}][a{i}]")
    n = len(EDL)

    # placa final: la última toma sigue (cuadros nuevos, sin repetir) y se funde
    # progresivamente al color puro de referencia; el logo aparece encima.
    end_d = TOTAL - logo_t
    end_nf = round(end_d * FPS)
    last, lstart, ln, _ = EDL[-1]
    idx = n
    inputs += ["-ss", f"{lstart + ln * eighth:.3f}", "-t", f"{end_d + 0.2:.3f}",
               "-i", os.path.join(a.clips, last + ".mp4")]
    graded(idx, last, end_nf)
    ramp = end_d - 0.35  # al final quedan ~0,35 s de color puro
    filt.append(f"color={TINT}:s={W}x{H}:r={FPS},format=gbrp[pure]")
    filt.append(f"[t{idx}][pure]blend=all_expr='A*(1-min(T/{ramp:.3f},1))+B*min(T/{ramp:.3f},1)'"
                f":shortest=1[bg]")
    insert_audio(idx, end_d, fade_out=min(1.0, end_d))
    labels.append(f"[end][a{idx}]")
    idx += 1
    if a.logo:
        inputs += ["-loop", "1", "-t", f"{end_d:.4f}", "-i", a.logo]
        filt.append(f"[{idx}:v]format=rgba,scale={int(W * 0.75)}:-1,fade=in:st=0:d={2 * eighth:.3f}:alpha=1[lg]")
        filt.append("[bg][lg]overlay=(W-w)/2:(H-h)/2,format=yuv420p[end]")
        idx += 1
    else:
        filt.append("[bg]format=yuv420p[end]")
    filt.append("".join(labels) + f"concat=n={n + 1}:v=1:a=1[vc][ac]")
    filt.append(f"[vc]trim=duration={TOTAL}[vout]")
    filt.append(f"[ac]apad,atrim=duration={TOTAL}[ins]")

    # música: desde un downbeat del medio del tema, fade-in 1 s y fade-out durante el logo
    inputs += ["-ss", f"{m0:.4f}", "-t", f"{TOTAL}", "-i", a.music]
    filt.append(f"[{idx}:a]aresample=48000,aformat=channel_layouts=stereo,"
                f"afade=in:d=0.5,afade=out:st={logo_t + 0.2:.3f}:d={TOTAL - logo_t - 0.2:.3f}[mus]")
    filt.append("[mus][ins]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[aout]")

    cmd = ["ffmpeg", "-y", "-v", "error", *inputs, "-filter_complex", ";".join(filt),
           "-map", "[vout]", "-map", "[aout]", "-t", f"{TOTAL}",
           "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-pix_fmt", "yuv420p",
           "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", a.out]
    subprocess.run(cmd, check=True)
    # portada para Instagram (subir como "Portada" del Reel): cuadro del segundo COVER_AT,
    # virado fuerte al verde (duotono #15372D -> verde claro) y logo negro sobre la pared clara,
    # dentro del recorte 3:4 de la grilla de IG.
    cover = os.path.splitext(a.out)[0] + "_portada.jpg"
    raw = subprocess.check_output(["ffmpeg", "-v", "error", "-ss", f"{COVER_AT}", "-i", a.out,
                                   "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"])
    img = np.frombuffer(raw, np.uint8).reshape(H, W, 3).astype(float) / 255
    dark = np.array([int(TINT[2:4], 16), int(TINT[4:6], 16), int(TINT[6:8], 16)]) / 255
    light = np.array(COVER_LIGHT) / 255
    lum = (img @ [0.299, 0.587, 0.114])[..., None]
    k = 0.0 if DUOTONE else COVER_TINT  # si el video ya tiene el duotono, no se aplica dos veces
    img = img * (1 - k) + (dark + (light - dark) * lum) * k
    tinted = os.path.splitext(a.out)[0] + "_portada_base.png"
    Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)).save(tinted)
    cv = ["ffmpeg", "-y", "-v", "error", "-i", tinted]
    if a.logo:
        cv += ["-i", a.logo, "-filter_complex",
               f"[1:v]format=rgba,colorchannelmixer=rr=0:gg=0:bb=0,scale={int(W * COVER_LOGO[2])}:-1[lk];"
               f"[0:v][lk]overlay={COVER_LOGO[0]}:{COVER_LOGO[1]}"]
    subprocess.run(cv + ["-frames:v", "1", "-q:v", "2", cover], check=True)
    os.remove(tinted)
    print(f"BPM {r['bpm']:.2f} · corchea {eighth:.3f}s · música desde {m0:.2f}s · "
          f"{n} cortes · logo en {logo_t:.2f}s -> {a.out}")


if __name__ == "__main__":
    main()
