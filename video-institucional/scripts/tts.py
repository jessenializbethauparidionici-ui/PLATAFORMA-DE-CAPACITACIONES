#!/usr/bin/env python3
"""
Genera narración en español (voz femenina) para cada escena del video,
usando el motor de síntesis de voz de Google Translate (endpoint clásico
`translate_tts`, accesible en este entorno vía translate.googleapis.com).

El endpoint tiene un límite duro de ~200 caracteres por solicitud, así que
cada guion se parte en oraciones y se agrupan en bloques <= 200 caracteres;
cada bloque se descarga como mp3 y luego se concatenan con ffmpeg.

Uso:
    python3 scripts/tts.py
"""

import json
import re
import subprocess
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "audio"
FFMPEG = (
    ROOT
    / "node_modules"
    / "@remotion"
    / "compositor-linux-x64-gnu"
    / "ffmpeg"
)

TTS_URL = "https://translate.googleapis.com/translate_tts"
HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/120.0 Safari/537.36"
    ),
    "Referer": "https://translate.google.com/",
}
MAX_CHARS = 190

SCRIPT = {
    "intro": (
        "Buenas tardes. Le presento la Plataforma Digital de Control de "
        "Capacitaciones y Autorizaciones, desarrollada para Ecocentury con "
        "el objetivo de mejorar la gestión de Seguridad y Salud en el "
        "Trabajo."
    ),
    "objective": (
        "El objetivo es centralizar y automatizar el control de cursos, "
        "autorizaciones y salud ocupacional del personal, todo en un solo "
        "lugar, con alertas automáticas y visibilidad inmediata para "
        "gerencia."
    ),
    "f1": (
        "La primera capacidad es el control de cursos y autorizaciones. "
        "Usted puede visualizar en un solo lugar el estado de cada "
        "trabajador, con un semáforo de vencimientos en tiempo real."
    ),
    "f2": (
        "En segundo lugar, la plataforma envía alertas automáticas al "
        "correo antes de que un curso o autorización esté por vencer, para "
        "que ningún plazo se pase por alto."
    ),
    "f3": (
        "También genera alertas de los Exámenes Médicos Ocupacionales, con "
        "seguimiento y aviso oportuno para cada colaborador."
    ),
    "f4": (
        "Permite además el seguimiento al Programa Anual de "
        "Capacitaciones, controlando el avance real frente a lo "
        "planificado, módulo por módulo."
    ),
    "f5": (
        "La plataforma genera el fotocheck de cursos del trabajador, con "
        "su estado de cursos y autorizaciones, listo para imprimir."
    ),
    "f6": (
        "Registra también el control de charlas de seguridad, con la "
        "asistencia y el cumplimiento de cada trabajador, de forma "
        "ordenada y trazable."
    ),
    "f7": (
        "Lleva el control de las historias de SafeStart y de Evalúa tu "
        "Estado, con el avance visible de cada trabajador, módulo a "
        "módulo."
    ),
    "f8": (
        "El ingreso es con usuario y contraseña, tanto para "
        "administradores como para lectores, preservando la "
        "confidencialidad de la información del personal."
    ),
    "f9": (
        "Y finalmente, permite generar reportes gerenciales al instante, "
        "en P D F, Excel, WhatsApp y correo, listos para presentar a "
        "gerencia."
    ),
    "screens": (
        "Así se ve la plataforma en el uso diario. Programación de "
        "cursos, historial de SafeStart, evaluación de estado del "
        "trabajador, el Programa Anual de Capacitaciones y las alertas "
        "de vencimiento, todo actualizado en tiempo real."
    ),
    "closing": (
        "En resumen, esta es una sola plataforma para gestionar personas, "
        "cursos y cumplimiento, con menos riesgo operativo y más "
        "visibilidad para gerencia. Gracias por su atención. Plataforma "
        "desarrollada por Jessenia Ñaupari Dionicio, Supervisor Senior "
        "HSE, para Ecocentury."
    ),
}


def split_sentences(text: str):
    parts = re.split(r"(?<=[.!?])\s+", text.strip())
    return [p for p in parts if p]


def chunk_text(text: str, max_chars: int = MAX_CHARS):
    sentences = split_sentences(text)
    chunks = []
    current = ""
    for sentence in sentences:
        candidate = f"{current} {sentence}".strip() if current else sentence
        if len(candidate) <= max_chars:
            current = candidate
        else:
            if current:
                chunks.append(current)
            current = sentence
    if current:
        chunks.append(current)
    return chunks


def fetch_chunk(text: str, out_path: Path, retries: int = 3):
    q = urllib.parse.quote(text)
    url = (
        f"{TTS_URL}?ie=UTF-8&q={q}&tl=es&client=tw-ob"
        f"&idx=0&total=1&textlen={len(text)}&prev=input"
    )
    last_err = None
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=20) as resp:
                data = resp.read()
            out_path.write_bytes(data)
            return
        except Exception as e:  # noqa: BLE001
            last_err = e
            time.sleep(1.5 * (attempt + 1))
    raise RuntimeError(f"Fallo al descargar TTS para: {text[:40]}... ({last_err})")


def synthesize_scene(scene_id: str, text: str):
    chunks = chunk_text(text)
    tmp_dir = OUT_DIR / "_chunks" / scene_id
    tmp_dir.mkdir(parents=True, exist_ok=True)

    chunk_paths = []
    for i, chunk in enumerate(chunks):
        cp = tmp_dir / f"{i:02d}.mp3"
        fetch_chunk(chunk, cp)
        chunk_paths.append(cp)
        time.sleep(0.4)  # ser amable con el endpoint

    out_path = OUT_DIR / f"{scene_id}.mp3"
    if len(chunk_paths) == 1:
        out_path.write_bytes(chunk_paths[0].read_bytes())
    else:
        concat_list = tmp_dir / "concat.txt"
        concat_list.write_text(
            "\n".join(f"file '{p.resolve()}'" for p in chunk_paths)
        )
        subprocess.run(
            [
                str(FFMPEG),
                "-y",
                "-f",
                "concat",
                "-safe",
                "0",
                "-i",
                str(concat_list),
                "-c",
                "copy",
                str(out_path),
            ],
            check=True,
            capture_output=True,
        )

    duration = subprocess.run(
        [
            str(FFMPEG).replace("ffmpeg", "ffprobe"),
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(out_path),
        ],
        capture_output=True,
        text=True,
        check=True,
    ).stdout.strip()

    return float(duration)


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    # Argumentos opcionales: lista de scene_id a (re)generar. Sin argumentos,
    # regenera todo el guion.
    only = set(sys.argv[1:]) or None

    durations_path = OUT_DIR / "durations.json"
    durations = json.loads(durations_path.read_text()) if durations_path.exists() else {}

    for scene_id, text in SCRIPT.items():
        if only and scene_id not in only:
            continue
        print(f"-> {scene_id} ({len(text)} chars, {len(chunk_text(text))} chunk(s))")
        duration = synthesize_scene(scene_id, text)
        durations[scene_id] = duration
        print(f"   listo: {duration:.2f}s")

    durations_path.write_text(json.dumps(durations, indent=2))
    print("\nDuraciones (s):")
    for k, v in durations.items():
        print(f"  {k}: {v:.2f}")
    print(f"\nTotal narración: {sum(durations.values()):.2f}s")


if __name__ == "__main__":
    sys.exit(main())
