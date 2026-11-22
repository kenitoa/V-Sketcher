"""Open exported characters in an isolated Inochi Session and match visible model pixels."""
import argparse
import ctypes
from ctypes import wintypes
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import time

import cv2
import numpy as np
from PIL import ImageGrab

ROOT = Path(__file__).resolve().parents[1]
TARGET = ROOT / "experiments/phase04/tools/inochi-session"


def sha(path):
    with path.open("rb") as file:
        return hashlib.file_digest(file, "sha256").hexdigest()


def owned_window(pid):
    wins = []
    callback_type = ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)

    @callback_type
    def visit(hwnd, _):
        owner = wintypes.DWORD()
        ctypes.windll.user32.GetWindowThreadProcessId(hwnd, ctypes.byref(owner))
        if owner.value == pid and ctypes.windll.user32.IsWindowVisible(hwnd):
            rect = wintypes.RECT()
            ctypes.windll.user32.GetClientRect(hwnd, ctypes.byref(rect))
            wins.append((rect.right * rect.bottom, hwnd))
        return True

    ctypes.windll.user32.EnumWindows(visit, 0)
    return max(wins)[1] if wins else None


def inspect(exe, env, avatar, picture):
    features = cv2.SIFT_create(nfeatures=1000)
    with picture.open("rb") as file:
        reference = cv2.imdecode(np.frombuffer(file.read(), np.uint8), cv2.IMREAD_GRAYSCALE)
    points, desc = features.detectAndCompute(reference, None)
    best = {"matchedInliers": 0, "opened": False}
    child = subprocess.Popen([str(exe), str(avatar)], cwd=exe.parent, env=env,
                             stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        end = time.monotonic() + 14
        while child.poll() is None and time.monotonic() < end:
            time.sleep(.6)
            hwnd = owned_window(child.pid)
            if not hwnd:
                continue
            # Only the test process's window is captured. Never fall back to the desktop.
            with ImageGrab.grab(window=hwnd) as frame:
                if min(frame.size) < 50:
                    continue
                gray = np.asarray(frame.convert("L"))
            other, target = features.detectAndCompute(gray, None)
            if desc is None or target is None or len(other) < 3:
                continue
            matches = [m for m, n in cv2.BFMatcher().knnMatch(desc, target, k=2) if m.distance < .72*n.distance]
            if len(matches) < 6:
                continue
            a = np.float32([points[m.queryIdx].pt for m in matches])
            b = np.float32([other[m.trainIdx].pt for m in matches])
            transform, mask = cv2.estimateAffinePartial2D(a, b, method=cv2.RANSAC, ransacReprojThreshold=4)
            if transform is None:
                continue
            inliers = int(mask.sum())
            span = np.ptp(a[mask.ravel() > 0], axis=0)
            opened = inliers >= 10 and min(span) > 45
            if inliers > best["matchedInliers"] or opened:
                best = {"matchedInliers": inliers, "opened": bool(opened),
                        "windowPixelsSha": hashlib.sha256(gray).hexdigest()}
            if opened:
                break
    finally:
        if child.poll() is None:
            child.terminate()
        child.wait(timeout=10)
    return best


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    parser.add_argument("--one", action="store_true")
    args = parser.parse_args()
    folder = args.folder.resolve()
    report = folder / ("native-pilot.json" if args.one else "native-check.json")
    if report.exists():
        raise ValueError("E_REPORT_EXISTS")
    cv2.setNumThreads(1)
    rows = json.loads((folder / "rows.json").read_text(encoding="utf8"))
    projects = json.loads((folder / "project-check.json").read_text(encoding="utf8"))
    results = []
    with tempfile.TemporaryDirectory(prefix="2dsketcher-session-") as tmp:
        work = Path(tmp)
        for item in TARGET.iterdir():
            if item.suffix.lower() in (".dll", ".exe"):
                shutil.copyfile(item, work / item.name)
        exe = work / "inochi-session.exe"
        env = dict(os.environ)
        for key in ("APPDATA", "LOCALAPPDATA"):
            directory = work / key
            directory.mkdir()
            env[key] = str(directory)
        for trial in projects:
            if not trial.get("inp"):
                results.append({"id": trial["id"], "opened": False, "status": "no-export"})
                continue
            row = next(r for r in rows if r["id"] == trial["id"])
            pic = folder / row["file"]
            avatar = pic.with_suffix(".inp")
            if sha(avatar) != trial["inp"]["sha256"] or sha(pic) != row["pngSha"]:
                raise ValueError("E_HASH")
            record = inspect(exe, env, avatar, pic)
            results.append({"id": row["id"], **record})
            if args.one:
                break
        receipt = {"version": "0.8.7", "exeSha": sha(exe), "rows": results}
    with report.open("x", encoding="utf8") as file:
        json.dump(receipt, file, indent=2)


if __name__ == "__main__":
    main()

