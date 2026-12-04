"""Pruebas de las partes puras del backend (sin micrófono, sin red). Corren en un segundo:

    python tests/test_server.py        (o:  pytest tests/)
"""
import datetime as dt
import os
import sys
import tempfile

os.environ.setdefault("FLAT_DIR", tempfile.mkdtemp(prefix="flat-test-"))  # no tocar Documentos/Ciclo FLAT
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S  # noqa: E402

LUNA = """
                   .:-==-:.
                .-+*#%%%%#*+-.
              .=*#%@@@@@@@%#*=.
             -+#%@@@@@@@@@@%#*+-
            :*#%@@@@%%%@@@@%%#*+:
            =#%@@@%*+=+*%@@%%#*+=
            :*#%@@@@%%%@%%%#**+=.
              .=*##%%%%##**++-.
                   .::--::.
"""


def test_ascii_conserva_los_tonos():
    rows, why = S.ascii_tones(LUNA)
    assert rows and not why
    assert len(rows) == S.GRID_H and all(len(r) == S.GRID_W for r in rows)
    assert len(set("".join(rows))) >= 8, "se perdieron los tonos intermedios"
    assert rows[0].strip("0") == "" and rows[-1].strip("0") == "", "la figura no quedó centrada con margen"


def test_ascii_acepta_lista_y_fondo_de_puntos():
    rows, why = S.ascii_tones(["." * 20, "....########........", "...##########.......", "....########........", "." * 20])
    assert rows, why
    assert "".join(rows).count("0") > 0.4 * S.GRID_W * S.GRID_H, "los puntos del fondo se tomaron como figura"


def test_ascii_rechaza_lo_que_no_sirve():
    assert S.ascii_tones([])[0] is None
    assert S.ascii_tones(["   ", "   "])[0] is None
    assert S.ascii_tones("@" * 48 + ("\n" + "@" * 48) * 25)[0] is None  # todo lleno: sin figura
    assert S.ascii_tones(None)[1]


def test_ascii_signos_fuera_de_la_rampa():
    rows, _ = S.ascii_tones(["  /\\  ", " /MM\\ ", "/MMMM\\", "|MMMM|", "+----+"] * 2)
    assert rows and "8" in "".join(rows)


def test_origen_del_websocket():
    ok = S.FrontendHub.origin_allowed
    assert ok(None) and ok("http://127.0.0.1:5173") and ok("http://localhost:5173") and ok("http://[::1]:5173")
    assert not ok("https://ejemplo.com") and not ok("http://127.0.0.1.ejemplo.com") and not ok("null") and not ok("file://")
    os.environ["WS_ORIGINS"] = "http://192.168.1.20:5173"
    try:
        assert ok("http://192.168.1.20:5173")
    finally:
        del os.environ["WS_ORIGINS"]


CRONO = """Título,,,,,,,,,,,,,
ID,Fecha,Inicio,Fin,Tipo,Actividad,Descripción (web),Artistas / participantes,Sede / sala,Estado (Agenda),Ciclo (web),Recorrido,Inscripción,Publicar en la web
EV-1,11/11/2026,18:30,20:00,Lectura,Ciclo Umbral,,"Ana Suárez, Leandro Recabarren · desmontaje: Lia Vinci",MMAMM - Sala inmersiva,,Ciclo Umbral,,,Sí
EV-2,11/11/2026,15:00,18:00,Capacitación,Taller de negociación,,Guillermo Núñez (Xowen Studio),MMAMM - Espacio de taller,,Talleres y Charlas,,,Sí
EV-3,22/10/2026,18:00,18:20,Charla,Charla: Plataformas,,"Gabriela Bazán, Iván Vidal",MMAMM - Sala inmersiva,,Talleres y Charlas,,,Sí
EV-4,22/10/2026,20:00,20:30,Charla,Charla: Oculta,,Ezequiel Gatto,MMAMM - Sala inmersiva,,Talleres y Charlas,,,No
"""


def test_cronograma_umbral():
    ev = S.parse_cronograma(CRONO)
    assert len(ev) == 3, "lo no publicado no se lee"
    p = S.propose_placas(ev, dt.date(2026, 11, 11))
    assert [x["nombre"] for x in p["umbral"]] == ["Ana Suárez", "Leandro Recabarren", "Lia Vinci"]
    assert p["umbral"][-1]["detalle"].endswith("desmontaje")
    assert not p["charlas"] and not any("Núñez" in o for o in p["otras"])  # charlas y talleres: fuera del show
    assert p["sugerida"] == "umbral"


def test_cronograma_charlas():
    p = S.propose_placas(S.parse_cronograma(CRONO), dt.date(2026, 10, 22))
    assert not p["charlas"] and not p["umbral"] and p["sugerida"] == ""  # las charlas ya no se proponen


def test_cronograma_dia_sin_actividades():
    p = S.propose_placas(S.parse_cronograma(CRONO), dt.date(2026, 12, 25))
    assert not p["umbral"] and not p["charlas"] and p["sugerida"] == ""


def test_dibujos_con_palabras_apagados():
    """Sin «dibujos» en los ajustes (de fábrica) lo dicho no pide ninguna figura; prendidos, sí."""
    import types
    hub = types.SimpleNamespace(session={"mode": "muro"}, emit=lambda *a, **k: None)
    for dibujos, pide in ((None, False), (False, False), (True, True)):
        d = S.ArtDirector.__new__(S.ArtDirector)
        d.hub, d.settings = hub, ({} if dibujos is None else {"dibujos": dibujos})
        d.stanza, d.last_image_t, d.last_verse_t = ["el agua sostiene la casa"], 0.0, 0.0
        assert bool(d._ready()) is pide, dibujos
        assert bool(d.stanza) is pide  # apagados: la estrofa se descarta


def test_placas_del_dia_en_imagen():
    p = S.placas_del_dia(dt.date(2026, 12, 4))  # las diapositivas de Conexión Sonora (public/placas/2026-12-04)
    assert len(p["placas"]) == 8, p
    assert all(x["imagen"].startswith("placas/2026-12-04/") and x["usar"] for x in p["placas"])
    assert S.placas_del_dia(dt.date(2026, 12, 25))["placas"] == []


def test_ajustes_guardan_lo_nuevo():
    store = S.SettingsStore(os.path.join(tempfile.mkdtemp(), "ajustes.json"))
    nuevos = {"dibujo_letras": "rampa", "ascii_v13": True, "loop_viejo_v13": True, "cero": {"palabras": 20}, "brillo": {"fondo": 0.5},
              "grabar": False, "carpeta_grabaciones": "x", "presentacion": "charlas", "titulo_solido_v12": True,
              "loop_estilo": {"fondo": "telon"}, "estetica_v15": True, "titulo_flat_v16": True,
              "logos_ocultos": ["x"], "logos_ocultos_v17": True, "web_vista": {"aviso": False}}
    store.update({**nuevos, "no_existe": 1})
    assert all(store.data.get(k) == v for k, v in nuevos.items()), "un ajuste nuevo no está en SettingsStore.KEYS"
    assert "no_existe" not in store.data


def test_carpeta_de_grabaciones():
    d = tempfile.mkdtemp()
    assert S.resolve_recordings_dir(d) == os.path.realpath(d)
    assert S.check_writable(d) is None
    assert S.check_writable(os.path.join(os.sep, "proc", "no_se_puede")) is not None or os.name == "nt"


def test_difusion_publica_solo_lo_que_hace_falta():
    store = S.SettingsStore(os.path.join(tempfile.mkdtemp(), "ajustes.json"))
    store.update({"artists": [{"name": "Ada"}], "device": "Micrófono de la sala", "canal": 3, "carpeta_grabaciones": "C:\\privado",
                  "presentacion": "charlas"})
    d = S.Difusion("https://ejemplo.org/charlas-sys", "clave", store)
    assert d.url == "https://ejemplo.org/charlas-sys/api.php"
    assert S.Difusion("https://ejemplo.org/x/api.php", "c", store).url == "https://ejemplo.org/x/api.php"
    for tipo in ("word_delta", "verse_completed", "art_direction", "speech", "estado"):
        d.tomar(tipo, {"x": 1})
    d.tomar("cronograma", {"dia": "2026-12-03"})  # para la página de control (el relé no se lo da a los espectadores)
    for tipo in ("status", "devices", "inputs", "key_status", "grabacion", "logos", "hello", "settings", "mando"):
        d.tomar(tipo, {"clave": "no debe salir"})
    assert [m["type"] for m in d.cola] == ["word_delta", "verse_completed", "art_direction", "speech", "estado", "cronograma"]
    pub = d.ajustes_publicos()
    assert pub["artists"] == [{"name": "Ada"}] and pub["presentacion"] == "charlas"
    assert not {"device", "canal", "carpeta_grabaciones"} & set(pub), "salieron ajustes que son sólo de la sala"


def test_difusion_limita_el_nivel_de_voz():
    d = S.Difusion("https://ejemplo.org/a", "c", S.SettingsStore(os.path.join(tempfile.mkdtemp(), "a.json")))
    for _ in range(50):
        d.tomar("audio_reactive", {"rms": 0.5, "freq": 180, "level": 0.4, "db": -12, "bands": [1, 2, 3]})
    assert len(d.cola) == 1, "el nivel de voz tiene que salir a lo sumo 5 veces por segundo"
    assert set(d.cola[0]) == {"type", "rms", "freq", "level"}


class _HubFalso:
    def __init__(self):
        self.emitidos = []

    def emit(self, type_, **payload):
        self.emitidos.append((type_, payload))


def test_control_remoto_teclas_y_ajustes():
    store = S.SettingsStore(os.path.join(tempfile.mkdtemp(), "ajustes.json"))
    store.update({"device": "Mic de la sala", "formato": "8400x690/3175,1775,3450", "presentacion": "flat"})
    hub = _HubFalso()
    d = S.Difusion("https://ejemplo.org/c", "clave", store, hub)
    d.atender({"ctl_n": 7, "ctl": [{"i": 6, "type": "mando", "key": "1", "action": ""},
                                   {"i": 7, "type": "mando", "key": "rm -rf", "action": "borrar"},
                                   {"i": 8, "type": "mando", "key": "", "action": "grabar"}],
               "ajustes_ctl_n": 3, "ajustes_ctl": {"presentacion": "charlas", "device": "otro", "formato": "1920x690",
                                                   "web_vista": {"aviso": False}, "no_existe": 1}})
    assert d.ctl_n == 7 and d.ajustes_ctl_n == 3
    mandos = [p for t, p in hub.emitidos if t == "mando"]
    assert mandos == [{"key": "1", "action": ""}, {"key": "", "action": "grabar"}], mandos
    assert store.data["presentacion"] == "charlas" and store.data["web_vista"] == {"aviso": False}
    assert store.data["device"] == "Mic de la sala" and store.data["formato"] == "8400x690/3175,1775,3450", "el control remoto cambió algo de la sala"
    assert "no_existe" not in store.data
    assert any(t == "settings" for t, _ in hub.emitidos)


def test_control_remoto_apagado():
    store = S.SettingsStore(os.path.join(tempfile.mkdtemp(), "ajustes.json"))
    hub = _HubFalso()
    d = S.Difusion("https://ejemplo.org/c", "clave", store, hub, control=False)
    d.atender({"ctl_n": 2, "ctl": [{"i": 2, "type": "mando", "key": "z", "action": ""}], "ajustes_ctl_n": 1, "ajustes_ctl": {"presentacion": "charlas"}})
    assert not hub.emitidos and store.data.get("presentacion") != "charlas"
    assert d.ctl_n == 2, "aunque no haga caso, avanza: si no, al prenderlo haría todo lo viejo junto"


if __name__ == "__main__":
    fallas = 0
    for nombre, fn in sorted(globals().items()):
        if nombre.startswith("test_") and callable(fn):
            try:
                fn()
                print(f"  ✓ {nombre}")
            except Exception as exc:  # noqa: BLE001
                fallas += 1
                print(f"  ✗ {nombre}: {exc!r}")
    print("Todo bien." if not fallas else f"{fallas} prueba(s) fallaron.")
    sys.exit(1 if fallas else 0)
