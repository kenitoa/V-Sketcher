"""Install or verify only the pinned, FP16 safetensors components of SD v1.4."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import tempfile
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
SPEC = ROOT / "experiments/phase38"


def sha(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def model_files(folder, *, install=False):
    manifest = json.loads((SPEC / "base.json").read_bytes())
    if sha(SPEC / "BASE-LICENSE.txt") != manifest["licenseSha256"]:
        raise ValueError("E_BASE_LICENSE")
    for name, spec in manifest["files"].items():
        path = folder / name
        if path.is_file() and path.stat().st_size == spec["bytes"] and sha(path) == spec["sha256"]:
            continue
        if not install:
            raise ValueError("E_BASE_INTEGRITY")
        path.parent.mkdir(exist_ok=True, parents=True)
        url = f"https://huggingface.co/{manifest['repo']}/resolve/{manifest['revision']}/{name}"
        with tempfile.NamedTemporaryFile(dir=path.parent, suffix=".partial", delete=False) as tmp:
            partial = Path(tmp.name)
        try:
            digest = hashlib.sha256()
            with urllib.request.urlopen(url, timeout=90) as response, partial.open("wb") as output:
                while block := response.read(1024**2):
                    output.write(block)
                    digest.update(block)
                    if output.tell() > spec["bytes"]:
                        raise ValueError("E_BASE_SIZE")
            if partial.stat().st_size != spec["bytes"] or digest.hexdigest() != spec["sha256"]:
                raise ValueError("E_BASE_HASH")
            os.replace(partial, path)
        finally:
            partial.unlink(missing_ok=True)
    return manifest["revision"]


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    parser.add_argument("--install", action="store_true")
    args = parser.parse_args()
    print(model_files(args.folder, install=args.install))

