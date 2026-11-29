"""Stage the pinned Windows inference binaries and bundled chat model."""
import hashlib
import os
from pathlib import Path
import shutil
import urllib.request
import zipfile

ROOT = Path(__file__).resolve().parents[1]
DOWNLOADS = ROOT / ".local/ai-downloads"
BUILD = ROOT / ".local/build"
LLAMA = "https://github.com/ggml-org/llama.cpp/releases/download/b8200/llama-b8200-bin-win-cpu-x64.zip"
DIFFUSION = ("https://github.com/leejet/stable-diffusion.cpp/releases/download/"
             "master-1154-3d0df00/sd-master-3d0df00-bin-win-vulkan-x64.zip")
QWEN = ("https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/"
        "9217f5db79a29953eb74d5343926648285ec7e67/")
CHAT_WEIGHTS = "qwen2.5-0.5b-instruct-q4_k_m.gguf"


def sha(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def fetch(url, target, digest):
    if target.is_file() and sha(target) == digest:
        return
    partial = target.with_suffix(target.suffix + ".partial")
    try:
        with urllib.request.urlopen(url, timeout=60) as response, partial.open("wb") as output:
            shutil.copyfileobj(response, output, 1024 * 1024)
        if sha(partial) != digest:
            raise ValueError("E_AI_DOWNLOAD_INTEGRITY")
        os.replace(partial, target)
    finally:
        partial.unlink(missing_ok=True)


def stage(url, archive, digest, target, executable):
    fetch(url, archive, digest)
    target.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(archive) as package:
        for entry in package.infolist():
            path = Path(entry.filename)
            if path.name != entry.filename or entry.is_dir():
                raise ValueError("E_AI_ARCHIVE_PATH")
            if path.suffix.lower() not in (".dll", ".txt") and path.name != executable:
                continue
            with package.open(entry) as source, (target / path.name).open("wb") as output:
                shutil.copyfileobj(source, output)
    if not (target / executable).is_file():
        raise ValueError("E_AI_EXECUTABLE")


def main():
    DOWNLOADS.mkdir(parents=True, exist_ok=True)
    chat = BUILD / "character-ai"
    art = BUILD / "artwork-ai"
    stage(LLAMA, DOWNLOADS / "llama-b8200-win-cpu-x64.zip",
          "b7b46feff95bb5bcf7756299f908264d63133d8d3f5781c25f9c7a4073724ff1",
          chat, "llama-server.exe")
    stage(DIFFUSION, DOWNLOADS / "sd-3d0df00-win-vulkan-x64.zip",
          "13a4b64326c9019aab4292ade1304aef61175f9d9bcf95ff7ea7cda98e9af942",
          art, "sd-cli.exe")
    weights_sha = "74a4da8c9fdbcd15bd1f6d01d621410d31c6fc00986f5eb687824e7b93d7a9db"
    cached_weights = DOWNLOADS / CHAT_WEIGHTS
    weights = chat / CHAT_WEIGHTS
    if cached_weights.is_file() and sha(cached_weights) == weights_sha:
        if not weights.is_file() or sha(weights) != weights_sha:
            weights.unlink(missing_ok=True)
            os.link(cached_weights, weights)
    else:
        fetch(QWEN + CHAT_WEIGHTS, weights, weights_sha)
    fetch(QWEN + "LICENSE", chat / "Qwen-LICENSE.txt",
          "832dd9e00a68dd83b3c3fb9f5588dad7dcf337a0db50f7d9483f310cd292e92e")
    fetch("https://raw.githubusercontent.com/ggml-org/llama.cpp/b8200/LICENSE",
          chat / "llama.cpp-LICENSE.txt",
          "94f29bbed6a22c35b992c5c6ebf0e7c92f13b836b90f36f461c9cf2f0f1d010d")
    print("Verified and staged Windows character and artwork runtimes.")


if __name__ == "__main__":
    main()
