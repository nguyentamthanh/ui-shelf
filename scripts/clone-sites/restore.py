"""Restore verified Drive archives before building the production gallery."""
import hashlib
import json
import shutil
import tempfile
import time
import urllib.request
import zipfile
from pathlib import Path


def restore(slug, archive):
    prefix = f"public/clone-sites/{slug}/"
    url = "https://drive.usercontent.google.com/download?export=download&confirm=t&id=" + archive["id"]
    with tempfile.TemporaryFile() as tmp:
        for attempt in range(3):
            try:
                tmp.seek(0)
                tmp.truncate()
                with urllib.request.urlopen(url, timeout=90) as response:
                    shutil.copyfileobj(response, tmp, 1024 * 1024)
                tmp.seek(0)
                digest = hashlib.sha256()
                for block in iter(lambda: tmp.read(1024 * 1024), b""):
                    digest.update(block)
                if digest.hexdigest() != archive["sha256"]:
                    raise ValueError(f"Incorrect archive for {slug}")
                break
            except (OSError, ValueError):
                if attempt == 2:
                    raise
                time.sleep(2 ** attempt)
        with zipfile.ZipFile(tmp) as files:
            files.getinfo(prefix + "index.html")
            for member in files.infolist():
                if member.filename.startswith(prefix):
                    files.extract(member)
    print("Restored", slug, flush=True)


archives = json.loads(Path("apps/clone-sites/drive.json").read_text())
catalog = json.loads(Path("apps/clone-sites/catalog.json").read_text())
if set(archives) != {row[0] for row in catalog}:
    raise ValueError("Drive archives must match the catalog")
for slug, archive in archives.items():
    restore(slug, archive)
