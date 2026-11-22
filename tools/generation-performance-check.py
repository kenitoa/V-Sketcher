"""Measure five cold development-worker requests on the installed local GPU."""

import argparse
import base64
import hashlib
import json
import math
import os
from pathlib import Path
import queue
import subprocess
import threading
import time

import psutil

ROOT = Path(__file__).resolve().parents[1]


def sample_gpu(readings, stop):
    meter = subprocess.Popen(
        [
            "nvidia-smi",
            "--query-gpu=index,memory.used,power.draw",
            "--format=csv,noheader,nounits",
            "-lms",
            "500",
        ],
        stdout=subprocess.PIPE,
        stderr=subprocess.DEVNULL,
        text=True,
        creationflags=subprocess.CREATE_NO_WINDOW,
    )

    def collect():
        try:
            for line in meter.stdout:
                try:
                    index, memory, power = map(float, line.split(","))
                    if index == 0:
                        readings.put((time.monotonic(), memory, power))
                except ValueError:
                    continue
        finally:
            meter.stdout.close()

    thread = threading.Thread(target=collect)
    thread.start()
    try:
        stop.wait()
    finally:
        meter.terminate()
        meter.wait(5)
        thread.join(5)


def measure(python, condition):
    start = time.monotonic()
    worker = subprocess.Popen(
        [python, "-I", "-u", ROOT / "worker/generation.py"],
        stdin=subprocess.PIPE,
        stdout=subprocess.PIPE,
        stderr=subprocess.DEVNULL,
        creationflags=subprocess.CREATE_NO_WINDOW,
    )
    process = psutil.Process(worker.pid)
    stop = threading.Event()
    peak = 0

    def sample_rss():
        nonlocal peak
        while not stop.is_set():
            try:
                tree = [process, *process.children(recursive=True)]
                peak = max(peak, sum(p.memory_info().rss for p in tree))
            except psutil.Error:
                pass
            stop.wait(0.2)

    thread = threading.Thread(target=sample_rss)
    thread.start()
    request = dict(
        model="sd14-portrait-r4-v1",
        ownerPid=os.getpid(),
        seeds=[38011, 38012],
        conditioning=condition,
    )
    worker.stdin.write(json.dumps(request).encode() + b"\n")
    worker.stdin.close()

    # The standalone probe enforces the same five-minute limit as the desktop controller.
    def terminate_tree():
        if worker.poll() is None:
            subprocess.run(
                ["taskkill", "/PID", str(worker.pid), "/T", "/F"], capture_output=True
            )

    timer = threading.Timer(300, terminate_tree)
    timer.start()
    arrivals = []
    try:
        for line in worker.stdout:
            message = json.loads(line)
            if message["phase"] == "image":
                arrivals.append(
                    dict(
                        seconds=round(time.monotonic() - start, 2),
                        pngSha=hashlib.sha256(
                            base64.b64decode(message["png"])
                        ).hexdigest(),
                    )
                )
            elif message["phase"] == "error":
                raise RuntimeError(message["code"])
        if worker.wait() or len(arrivals) != 2:
            raise RuntimeError("E_INCOMPLETE_PAIR")
    finally:
        timer.cancel()
        terminate_tree()
        worker.stdout.close()
        stop.set()
        thread.join()
    return dict(candidates=arrivals, processTreePeakMiB=round(peak / 2**20, 1))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("receipt", type=Path)
    args = parser.parse_args()
    if args.receipt.exists():
        raise ValueError("E_RECEIPT_EXISTS")
    # Use the released parser for the same example as the app.
    condition = subprocess.check_output(
        [
            "node",
            "-e",
            "const g=require('./dist/electron/packages/generation');process.stdout.write(g.describe(g.EXAMPLE))",
        ],
        cwd=ROOT,
        text=True,
    )
    python = Path(os.environ["LOCALAPPDATA"]) / "2DSketcher/ml38/env/Scripts/python.exe"
    readings = queue.SimpleQueue()
    stop = threading.Event()
    gpu = threading.Thread(target=sample_gpu, args=(readings, stop))
    gpu.start()
    try:
        runs = [measure(python, condition) for _ in range(5)]
    finally:
        stop.set()
        gpu.join()
    samples = []
    while not readings.empty():
        samples.append(readings.get())
    if len(samples) < 2:
        raise RuntimeError("E_GPU_SENSOR")
    watt_hours = sum(
        (b[0] - a[0]) * (b[2] + a[2]) / 7200 for a, b in zip(samples, samples[1:])
    )

    def p95(index):
        return sorted(row["candidates"][index]["seconds"] for row in runs)[
            math.ceil(0.95 * len(runs)) - 1
        ]

    result = dict(
        model="sd14-portrait-r4-v1",
        seeds=[38011, 38012],
        runs=runs,
        coldFirstP95Seconds=p95(0),
        coldPairP95Seconds=p95(1),
        peakGpuTotalUsedMiB=max(s[1] for s in samples),
        peakProcessTreeMiB=max(r["processTreePeakMiB"] for r in runs),
        gpuPowerSamples=len(samples),
        gpuSensorWh=round(watt_hours, 3),
        externalServiceCostKRW=0,
        wallMeterKWh=None,
        tariffKRWPerKWh=None,
    )
    args.receipt.parent.mkdir(parents=True, exist_ok=True)
    with args.receipt.open("x", encoding="utf8") as file:
        json.dump(result, file, indent=2)
        file.write("\n")


if __name__ == "__main__":
    main()
