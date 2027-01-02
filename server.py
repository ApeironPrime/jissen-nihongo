#!/usr/bin/env python3
"""Local HTTP server for JISSEN multi-day Japanese training archive."""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
import urllib.parse
import zipfile
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

HOST = "127.0.0.1"
PORT = 8765

BASE_DIR = Path(__file__).resolve().parent
PUBLIC_DIR = BASE_DIR / "docs"
DAYS_DIR = PUBLIC_DIR / "days"
DAYS_MANIFEST_FILE = DAYS_DIR / "manifest.json"
ASSETS_DIR = PUBLIC_DIR / "assets"
AUDIO_DIR = PUBLIC_DIR / "audio"
PROGRESS_DIR = BASE_DIR / "progress"
GLOBAL_PREFS_FILE = PROGRESS_DIR / "global_prefs.json"
LEGACY_STATE_FILE = BASE_DIR / "user_progress.json"

ZIP_A1 = Path(
    r"d:\Student\Languages\Japanese\Thu_vien_Kaiwa_Giao_tiep_Nhat\04_Am_thanh\Am_thanh_Irodori_Nhap_mon_A1.zip"
)
ZIP_SC1 = Path(
    r"d:\Student\Languages\Japanese\Thu_vien_Kaiwa_Giao_tiep_Nhat\04_Am_thanh\Am_thanh_Irodori_So_cap_1.zip"
)
ZIP_SC2 = Path(
    r"d:\Student\Languages\Japanese\Thu_vien_Kaiwa_Giao_tiep_Nhat\04_Am_thanh\Am_thanh_Irodori_So_cap_2.zip"
)

AUDIO_MANIFEST: list[tuple[Path, list[str]]] = [
    (
        ZIP_A1,
        [
            "X_[04-10]_katachi2_number1.mp3",
            "X_[04-11]_katachi2_age1.mp3",
            "X_[04-12]_katachi2_number2.mp3",
            "X_[09-01]_kotoba1.mp3",
        ],
    ),
    (
        ZIP_SC1,
        [
            "Y_[01-01]_kaiwa1.mp3",
            "Y_[01-02]_kaiwa2.mp3",
            "Y_[01-03]_kaiwa3.mp3",
            "Y_[01-06]_kiku1.mp3",
            "Y_[01-07]_kiku2.mp3",
            "Y_[01-08]_kiku3.mp3",
            "Y_[01-09]_kiku4.mp3",
            "Y_[01-11]_katachi2-1.mp3",
            "Y_[01-12]_katachi2-2.mp3",
            "Y_[01-13]_katachi2-3.mp3",
            "Y_[01-16]_kotoba1.mp3",
            "Y_[01-18]_kiku1.mp3",
            "Y_[01-19]_kiku2.mp3",
            "Y_[01-20]_kiku3.mp3",
            "Y_[01-21]_kiku4.mp3",
            "Y_[01-22]_kiku5.mp3",
            "Y_[01-23]_kiku6.mp3",
            "Y_[02-01]_kotoba1.mp3",
            "Y_[02-03]_kiku1.mp3",
            "Y_[02-04]_kiku2.mp3",
            "Y_[02-05]_kiku3.mp3",
            "Y_[02-07]_kiku5.mp3",
            "Y_[02-13]_kaiwa.mp3",
            "Y_[03-01]_kotoba1.mp3",
            "Y_[03-03]_kiku.mp3",
            "Y_[03-05]_kiku1.mp3",
            "Y_[03-06]_kiku2.mp3",
            "Y_[03-07]_kiku3.mp3",
            "Y_[03-08]_kiku4.mp3",
            "Y_[03-12]_kaiwa.mp3",
            "Y_[03-14]_hanasu.mp3",
            "Y_[04-01]_kotoba1.mp3",
            "Y_[04-03]_kiku1.mp3",
            "Y_[04-04]_kiku2.mp3",
            "Y_[04-05]_kiku3.mp3",
            "Y_[04-06]_kiku4.mp3",
            "Y_[04-11]_kiku.mp3",
            "Y_[05-01]_kotoba1.mp3",
            "Y_[05-03]_kiku1.mp3",
            "Y_[05-04]_kiku2.mp3",
            "Y_[05-06]_kiku4.mp3",
            "Y_[05-10]_kiku1.mp3",
            "Y_[05-12]_kiku3.mp3",
            "Y_[05-13]_kiku4.mp3",
            "Y_[06-01]_kotoba1-1.mp3",
            "Y_[06-03]_kotoba2-1.mp3",
            "Y_[06-05]_kiku1.mp3",
            "Y_[06-06]_kiku2.mp3",
            "Y_[06-07]_kiku3.mp3",
            "Y_[06-08]_kiku4.mp3",
            "Y_[06-10]_kotoba1.mp3",
            "Y_[06-12]_kiku.mp3",
            "Y_[06-13]_kaiwa.mp3",
            "Y_[07-01]_kiku1.mp3",
            "Y_[07-02]_kiku2.mp3",
            "Y_[07-04]_kiku4.mp3",
            "Y_[07-05]_kaiwa.mp3",
            "Y_[07-06]_katachi.mp3",
            "Y_[08-01]_kiku1.mp3",
            "Y_[08-02]_kiku2.mp3",
            "Y_[08-04]_kiku4.mp3",
            "Y_[08-06]_kiku6.mp3",
            "Y_[08-12]_kaiwa.mp3",
            "Y_[08-16]_kiku1.mp3",
            "Y_[08-17]_kiku2.mp3",
            "Y_[08-19]_kiku4.mp3",
            # Day 09 · Irodori Elementary 1, lessons 17–18
            "Y_[17-01]_kaiwa.mp3",
            "Y_[17-07]_kiku1.mp3",
            "Y_[17-08]_kiku2.mp3",
            "Y_[17-11]_katachi.mp3",
            "Y_[17-13]_kiku1.mp3",
            "Y_[17-15]_kiku3.mp3",
            "Y_[17-16]_kiku4.mp3",
            "Y_[17-17]_katachi1.mp3",
            "Y_[18-01]_kiku1.mp3",
            "Y_[18-02]_kiku2.mp3",
            "Y_[18-03]_kiku3.mp3",
            "Y_[18-04]_kiku4.mp3",
            "Y_[18-05]_katachi.mp3",
            "Y_[18-10]_kaiwa.mp3",
            "Y_[18-11]_katachi.mp3",
            "Y_[18-13]_kaiwa.mp3",
        ],
    ),
    (
        ZIP_SC2,
        [
            # Day 10 · Irodori Elementary 2, lessons 1–2
            "Z_[01-01]_kiku1.mp3",
            "Z_[01-04]_kiku4.mp3",
            "Z_[01-05]_kaiwa.mp3",
            "Z_[01-06]_katachi.mp3",
            "Z_[01-11]_kiku2.mp3",
            "Z_[01-12]_kiku3.mp3",
            "Z_[01-13]_kiku4.mp3",
            "Z_[01-14]_katachi1.mp3",
            "Z_[01-15]_katachi2.mp3",
            "Z_[02-04]_kiku2.mp3",
            "Z_[02-06]_kiku4.mp3",
            "Z_[02-07]_katachi1.mp3",
            "Z_[02-08]_katachi2.mp3",
            "Z_[02-11]_kiku1.mp3",
            "Z_[02-13]_kiku3.mp3",
            "Z_[02-14]_kiku4.mp3",
            "Z_[02-15]_katachi.mp3",
            "Z_[02-18]_kaiwa.mp3",
            "Z_[02-19]_katachi.mp3",
        ],
    ),
]

STATIC_FILES: dict[str, tuple[str, str]] = {
    "/": ("index.html", "text/html; charset=utf-8"),
    "/index.html": ("index.html", "text/html; charset=utf-8"),
    "/styles.css": ("styles.css", "text/css; charset=utf-8"),
    "/app.js": ("app.js", "application/javascript; charset=utf-8"),
    "/days/manifest.json": ("days/manifest.json", "application/json; charset=utf-8"),
}

DAY_FILE_ROUTE_RE = re.compile(r"^/days/(day_(\d{3})\.js)$")
DAY_FILENAME_RE = re.compile(r"^day_(\d{3})\.js$")
DAY_TITLE_RE = re.compile(r'dayTitle\s*:\s*"([^"]+)"')
RANGE_RE = re.compile(r"^bytes=(\d*)-(\d*)$")


def ensure_audio_extracted() -> list[Path]:
    """Extract required Irodori MP3 files into audio/ if missing or empty."""
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    extracted: list[Path] = []
    for zip_path, members in AUDIO_MANIFEST:
        missing = [
            name
            for name in members
            if not (AUDIO_DIR / name).is_file() or (AUDIO_DIR / name).stat().st_size == 0
        ]
        if not missing:
            for name in members:
                extracted.append(AUDIO_DIR / name)
            continue

        if not zip_path.is_file():
            raise FileNotFoundError(f"Missing source audio archive: {zip_path}")

        with zipfile.ZipFile(zip_path, "r") as zf:
            available = set(zf.namelist())
            for name in members:
                if name not in available:
                    raise KeyError(f"Missing '{name}' inside '{zip_path}'")
                target = AUDIO_DIR / name
                if not target.is_file() or target.stat().st_size == 0:
                    target.write_bytes(zf.read(name))
                extracted.append(target)
    return extracted


def _read_json_dict(path: Path) -> dict:
    if not path.is_file():
        return {}
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else {}
    except (OSError, json.JSONDecodeError):
        return {}


def _write_json_atomic(path: Path, payload: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp_file = path.with_suffix(".json.tmp")
    tmp_file.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    os.replace(tmp_file, path)


def parse_day_param(query: str) -> int:
    """Parse ?day=N query param safely, defaulting to 1."""
    params = urllib.parse.parse_qs(query)
    raw = params.get("day", ["1"])[0]
    try:
        val = int(raw)
        return val if val >= 1 else 1
    except ValueError:
        return 1


def day_state_path(day_num: int) -> Path:
    return PROGRESS_DIR / f"day_{day_num:03d}.json"


def read_day_state(day_num: int) -> dict:
    """Read saved user progress for a specific day."""
    target = day_state_path(day_num)
    if target.is_file():
        return _read_json_dict(target)
    if day_num == 1 and LEGACY_STATE_FILE.is_file():
        legacy = _read_json_dict(LEGACY_STATE_FILE)
        if legacy.get("vocab"):
            return legacy
    return {}


def read_global_prefs() -> dict:
    prefs = _read_json_dict(GLOBAL_PREFS_FILE)
    return {
        "theme": prefs.get("theme", "light"),
        "showFurigana": prefs.get("showFurigana", True),
        "showSakura": prefs.get("showSakura", True),
        "starterPokemon": prefs.get("starterPokemon", "electric"),
        "lastActiveDay": prefs.get("lastActiveDay", 1),
    }


def write_day_state(day_num: int, payload: dict) -> None:
    """Atomically persist progress for a specific day and update global prefs."""
    _write_json_atomic(day_state_path(day_num), payload)
    prefs = read_global_prefs()
    if "theme" in payload:
        prefs["theme"] = payload["theme"]
    if "showFurigana" in payload:
        prefs["showFurigana"] = bool(payload["showFurigana"])
    if "showSakura" in payload:
        prefs["showSakura"] = bool(payload["showSakura"])
    if "starterPokemon" in payload and isinstance(payload["starterPokemon"], str):
        prefs["starterPokemon"] = payload["starterPokemon"]
    prefs["lastActiveDay"] = day_num
    _write_json_atomic(GLOBAL_PREFS_FILE, prefs)


def list_available_days() -> dict:
    """Scan public/days/day_NNN.js and pair each day with saved progress summary."""
    DAYS_DIR.mkdir(parents=True, exist_ok=True)
    PROGRESS_DIR.mkdir(parents=True, exist_ok=True)
    items: list[tuple[int, dict]] = []
    for path in DAYS_DIR.glob("day_*.js"):
        m = DAY_FILENAME_RE.match(path.name)
        if not m:
            continue
        day_num = int(m.group(1))
        try:
            head = path.read_text(encoding="utf-8")[:1500]
        except OSError:
            head = ""
        title_match = DAY_TITLE_RE.search(head)
        title = title_match.group(1) if title_match else f"Ngày {day_num:02d}"
        saved = read_day_state(day_num)
        summary = saved.get("_summary") if isinstance(saved.get("_summary"), dict) else None
        items.append(
            (
                day_num,
                {
                    "day": day_num,
                    "file": path.name,
                    "title": title,
                    "summary": summary or {"done": 0, "total": 0, "pct": 0},
                },
            )
        )
    items.sort(key=lambda pair: pair[0])
    manifest_days = [
        {"day": entry["day"], "file": entry["file"], "title": entry["title"]}
        for _, entry in items
    ]
    existing_manifest = _read_json_dict(DAYS_MANIFEST_FILE)
    manifest_out = {"days": manifest_days}
    if "appVersion" in existing_manifest:
        manifest_out["appVersion"] = existing_manifest["appVersion"]
    _write_json_atomic(DAYS_MANIFEST_FILE, manifest_out)
    return {"days": [entry for _, entry in items], "prefs": read_global_prefs()}


class JissenHandler(BaseHTTPRequestHandler):
    """HTTP request handler serving UI assets, multi-day scripts, MP3s, and state API."""

    protocol_version = "HTTP/1.1"

    def log_message(self, fmt: str, *args) -> None:
        sys.stderr.write(f"[jissen] {self.address_string()} - {fmt % args}\n")

    def _send_json(self, status: int, obj: dict) -> None:
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _serve_file(self, target: Path, base_dir: Path, content_type: str) -> None:
        resolved = target.resolve()
        if not resolved.is_file() or base_dir.resolve() not in resolved.parents:
            self.send_error(HTTPStatus.NOT_FOUND, "File not found")
            return
        body = resolved.read_bytes()
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _serve_audio(self, req_path: str) -> None:
        raw_rel = urllib.parse.unquote(req_path[len("/audio/") :]).lstrip("/\\")
        if not raw_rel or "/" in raw_rel or "\\" in raw_rel or ".." in raw_rel:
            self.send_error(HTTPStatus.BAD_REQUEST, "Invalid audio path")
            return
        target = (AUDIO_DIR / raw_rel).resolve()
        if AUDIO_DIR.resolve() not in target.parents or not target.is_file():
            self.send_error(HTTPStatus.NOT_FOUND, "Audio not found")
            return

        file_size = target.stat().st_size
        range_header = self.headers.get("Range")
        if not range_header:
            data = target.read_bytes()
            self.send_response(HTTPStatus.OK)
            self.send_header("Content-Type", "audio/mpeg")
            self.send_header("Accept-Ranges", "bytes")
            self.send_header("Content-Length", str(file_size))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(data)
            return

        match = RANGE_RE.match(range_header.strip())
        if not match:
            self.send_response(HTTPStatus.REQUESTED_RANGE_NOT_SATISFIABLE)
            self.send_header("Content-Range", f"bytes */{file_size}")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return

        start_s, end_s = match.groups()
        if start_s == "" and end_s == "":
            self.send_response(HTTPStatus.REQUESTED_RANGE_NOT_SATISFIABLE)
            self.send_header("Content-Range", f"bytes */{file_size}")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return

        if start_s == "":
            suffix_len = int(end_s)
            start = max(0, file_size - suffix_len)
            end = file_size - 1
        else:
            start = int(start_s)
            end = int(end_s) if end_s else file_size - 1

        if start >= file_size or end < start:
            self.send_response(HTTPStatus.REQUESTED_RANGE_NOT_SATISFIABLE)
            self.send_header("Content-Range", f"bytes */{file_size}")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return

        end = min(end, file_size - 1)
        length = end - start + 1

        with target.open("rb") as fp:
            fp.seek(start)
            chunk = fp.read(length)

        self.send_response(HTTPStatus.PARTIAL_CONTENT)
        self.send_header("Content-Type", "audio/mpeg")
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Range", f"bytes {start}-{end}/{file_size}")
        self.send_header("Content-Length", str(len(chunk)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(chunk)

    def do_GET(self) -> None:  # noqa: N802
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        if path == "/api/days":
            self._send_json(HTTPStatus.OK, list_available_days())
            return

        if path == "/api/state":
            day_num = parse_day_param(parsed.query)
            self._send_json(HTTPStatus.OK, read_day_state(day_num))
            return

        day_match = DAY_FILE_ROUTE_RE.match(path)
        if day_match:
            filename = day_match.group(1)
            self._serve_file(
                DAYS_DIR / filename, DAYS_DIR, "application/javascript; charset=utf-8"
            )
            return

        if path.startswith("/audio/"):
            self._serve_audio(path)
            return

        if path.startswith("/assets/"):
            rel_asset = urllib.parse.unquote(path[len("/assets/") :]).lstrip("/\\")
            ext = Path(rel_asset).suffix.lower()
            asset_types = {
                ".webp": "image/webp",
                ".svg": "image/svg+xml",
                ".png": "image/png",
                ".jpg": "image/jpeg",
            }
            if rel_asset and ".." not in rel_asset and ext in asset_types:
                self._serve_file(ASSETS_DIR / rel_asset, ASSETS_DIR, asset_types[ext])
                return

        if path in STATIC_FILES:
            rel_name, ctype = STATIC_FILES[path]
            self._serve_file(PUBLIC_DIR / rel_name, PUBLIC_DIR, ctype)
            return

        self.send_error(HTTPStatus.NOT_FOUND, "Not found")

    def do_POST(self) -> None:  # noqa: N802
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path != "/api/state":
            self.send_error(HTTPStatus.NOT_FOUND, "Not found")
            return

        day_num = parse_day_param(parsed.query)

        try:
            content_len = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "Bad Content-Length"})
            return

        raw_body = self.rfile.read(content_len)
        try:
            payload = json.loads(raw_body.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "Invalid JSON"})
            return

        if not isinstance(payload, dict):
            self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "JSON must be an object"})
            return

        write_day_state(day_num, payload)
        self._send_json(HTTPStatus.OK, {"ok": True, "day": day_num})


def main() -> int:
    parser = argparse.ArgumentParser(description="JISSEN multi-day training server")
    parser.add_argument(
        "--extract-only",
        action="store_true",
        help="Extract required MP3 files and exit without starting HTTP server.",
    )
    args = parser.parse_args()

    extracted = ensure_audio_extracted()
    PROGRESS_DIR.mkdir(parents=True, exist_ok=True)
    DAYS_DIR.mkdir(parents=True, exist_ok=True)
    list_available_days()
    print(f"[jissen] Verified {len(extracted)} studio MP3 files in {AUDIO_DIR}")
    if args.extract_only:
        return 0

    server = ThreadingHTTPServer((HOST, PORT), JissenHandler)
    print(f"[jissen] Serving JISSEN multi-day archive at http://{HOST}:{PORT}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n[jissen] Shutting down.")
    finally:
        server.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
