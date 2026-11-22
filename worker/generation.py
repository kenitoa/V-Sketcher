"""Offline, one-request inference process for the frozen local research adapter."""
import base64
import hashlib
import io
import json
import os
import sys
import threading
from importlib.metadata import version
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SPEC = ROOT / "experiments/phase38"
REVISION = "133a221b8aa7292a167afc5127cb63fb5005638b"
ADAPTER = "d1b3253c419b929890c10fa656d7ee521cfe60e2d2cc37730e1d5e5ad22f2a25"
VERSION = "sd14-portrait-r4-v1"


def emit(**message):
    print(json.dumps(message, separators=(",", ":")), flush=True)


def verify(path, expected):
    if not path.is_file():
        raise ValueError("E_GEN_FILES")
    with path.open("rb") as stream:
        if hashlib.file_digest(stream, "sha256").hexdigest() != expected:
            raise ValueError("E_GEN_INTEGRITY")


def run():
    spec = json.loads(sys.stdin.buffer.readline(8193))
    if os.name == "nt":
        import ctypes
        from ctypes import wintypes
        kernel = ctypes.WinDLL("kernel32", use_last_error=True)
        kernel.OpenProcess.argtypes = (wintypes.DWORD, wintypes.BOOL, wintypes.DWORD)
        kernel.OpenProcess.restype = wintypes.HANDLE
        kernel.WaitForSingleObject.argtypes = (wintypes.HANDLE, wintypes.DWORD)
        owner = kernel.OpenProcess(0x00100000, False, spec["ownerPid"])
        if not owner:
            raise ValueError("E_GEN_REQUEST")
        def watch_owner():
            if kernel.WaitForSingleObject(owner, 0xffffffff) == 0:
                os._exit(0)
        threading.Thread(target=watch_owner, daemon=True).start()
    if spec["model"] not in (VERSION, "sd14-portrait-r8-v1"):
        raise ValueError("E_GEN_VERSION")
    prompt = spec["conditioning"]
    seeds = spec["seeds"]
    if not isinstance(prompt, str) or not 1 <= len(prompt) <= 600 or not prompt.isascii():
        raise ValueError("E_GEN_PROMPT")
    if len(seeds) != 2 or len(set(seeds)) != 2 or any(type(n) is not int or not 0 <= n <= 0xffffffff for n in seeds):
        raise ValueError("E_GEN_REQUEST")
    base = Path(os.environ["LOCALAPPDATA"]) / "2DSketcher/ml38/base"
    adapter = SPEC / "rank4"
    adapter_sha = ADAPTER
    config_sha = "758ce564f50b4f5b16314ab38691ef3141585434ced3801cbe102d7ee54d7bbb"
    if spec["model"] == "sd14-portrait-r8-v1":
        adapter = base.parent / "r8"
        adapter_sha = "9974292a83fdfa3ba0df7c56fe67c512e62af071a69c7ee72e83100de0b14e4e"
        config_sha = "b434b46e664750b0015c7a6fff7cf1aef0b599fe6564f0cc37c6f8c827199348"
    emit(phase="verify")
    verify(SPEC / "base.json", "f87060eecc0aa68346b22273d005b4a5c7646e41c2127b8361eb353d062dfeef")
    manifest = json.loads((SPEC / "base.json").read_bytes())
    if manifest["revision"] != REVISION:
        raise ValueError("E_GEN_VERSION")
    verify(SPEC / "BASE-LICENSE.txt", manifest["licenseSha256"])
    for name, info in manifest["files"].items():
        verify(base / name, info["sha256"])
    weights = adapter / "step-00180/adapter.safetensors"
    verify(weights, adapter_sha)
    verify(adapter / "adapter_config.json", config_sha)
    emit(phase="load")
    for library, expected in (("torch", "2.7.1+cu128"), ("diffusers", "0.35.2"), ("peft", "0.17.1"),
                              ("transformers", "4.55.4")):
        if version(library) != expected:
            raise ValueError("E_GEN_ENV")
    import torch
    from diffusers import DDIMScheduler, StableDiffusionPipeline
    from peft import LoraConfig, get_peft_model_state_dict, set_peft_model_state_dict
    from safetensors.torch import load_file

    if not torch.cuda.is_available() or not torch.cuda.is_bf16_supported():
        raise ValueError("E_GEN_DEVICE")
    torch.use_deterministic_algorithms(True)
    torch.backends.cuda.matmul.allow_tf32 = False
    torch.backends.cudnn.benchmark = False
    pipe = StableDiffusionPipeline.from_pretrained(base, torch_dtype=torch.float16, variant="fp16",
                                                  use_safetensors=True, local_files_only=True)
    if pipe.safety_checker is None:
        raise ValueError("E_GEN_INTEGRITY")
    pipe.scheduler = DDIMScheduler.from_config(pipe.scheduler.config)
    pipe.unet.add_adapter(LoraConfig.from_pretrained(adapter))
    state = load_file(weights)
    if set(state) != set(get_peft_model_state_dict(pipe.unet)):
        raise ValueError("E_GEN_INTEGRITY")
    set_peft_model_state_dict(pipe.unet, state)
    del state
    pipe.to("cuda")
    pipe.set_progress_bar_config(disable=True)
    for index, seed in enumerate(seeds):
        def progress(_pipe, step, _time, data):
            emit(phase="render", index=index, step=step+1)
            return data

        result = pipe(prompt, num_inference_steps=20, guidance_scale=7.5, width=512, height=512,
                      generator=torch.Generator(device="cpu").manual_seed(seed), callback_on_step_end=progress)
        if result.nsfw_content_detected[0]:
            emit(phase="filtered", index=index)
        else:
            buffer = io.BytesIO()
            result.images[0].convert("RGB").save(buffer, format="PNG")
            emit(phase="image", index=index, png=base64.b64encode(buffer.getbuffer()).decode("ascii"))


if __name__ == "__main__":
    os.environ.update(HF_HUB_OFFLINE="1", TRANSFORMERS_OFFLINE="1", HF_HUB_DISABLE_TELEMETRY="1",
                      CUBLAS_WORKSPACE_CONFIG=":4096:8")
    try:
        run()
    except Exception as exc:
        code = str(exc)
        if isinstance(exc, ImportError):
            code = "E_GEN_ENV"
        elif "out of memory" in code.lower():
            code = "E_GEN_MEMORY"
        emit(phase="error", code=code if code in {
            "E_GEN_ENV","E_GEN_FILES","E_GEN_INTEGRITY","E_GEN_VERSION","E_GEN_DEVICE","E_GEN_MEMORY",
            "E_GEN_PROMPT","E_GEN_REQUEST"} else "E_GEN_FAILED")
        sys.exit(1)

