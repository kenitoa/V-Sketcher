"""Verify the frozen notices, datasets, installed research adapters and consent regressions."""

import argparse
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]


def digest(path):
    with path.open("rb") as source:
        return hashlib.file_digest(source, "sha256").hexdigest()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("receipt", type=Path)
    dest = parser.parse_args().receipt
    if dest.exists():
        raise ValueError("E_RECEIPT_EXISTS")
    corpus = ROOT / "experiments/phase37/v1"
    model = ROOT / "experiments/phase38"
    dataset = json.loads((corpus / "release.json").read_bytes())
    review = json.loads((ROOT / "evidence/phase37/run-01/review.json").read_bytes())
    if review["releaseSha256"] != digest(corpus / "release.json"):
        raise ValueError("E_DATASET_RELEASE")
    for name, expected in dataset["files"].items():
        if digest(corpus / name) != expected:
            raise ValueError("E_DATASET_FILE")
    base = json.loads((model / "base.json").read_bytes())
    license_hash = digest(model / "BASE-LICENSE.txt")
    if license_hash != base["licenseSha256"]:
        raise ValueError("E_BASE_NOTICE")
    training = json.loads((ROOT / "evidence/phase38/run-01/training.json").read_bytes())
    base_manifest = digest(model / "base.json")
    for key in ("r4", "r8"):
        settings = training["training"][key]["settings"]
        if (
            settings["baseManifest"] != base_manifest
            or settings["dataset"] != review["releaseSha256"]
            or settings["revision"] != base["revision"]
        ):
            raise ValueError("E_TRAINING_PROVENANCE")
    variants = [
        model / "rank4",
        Path(os.environ["LOCALAPPDATA"]) / "2DSketcher/ml38/r8",
    ]
    adapters = [
        digest(folder / "step-00180/adapter.safetensors") for folder in variants
    ]
    expected = [
        training["training"][key]["result"]["adapterSha"] for key in ("r4", "r8")
    ]
    if adapters != expected:
        raise ValueError("E_CHECKPOINT")
    for suite in ["test_generation_dataset.py", "test_generation_inference.py"]:
        check = subprocess.run(
            [
                sys.executable,
                "-m",
                "unittest",
                "discover",
                "-s",
                "tests/worker",
                "-p",
                suite,
            ],
            cwd=ROOT,
            capture_output=True,
            timeout=60,
        )
        if check.returncode:
            raise ValueError("E_CONSENT_REGRESSION")
    result = dict(
        datasetRevision=dataset["sourceRevision"],
        datasetReleaseSha=review["releaseSha256"],
        verifiedManifestFiles=len(dataset["files"]),
        rights=dataset["rights"],
        baseRevision=base["revision"],
        baseManifestSha256=base_manifest,
        baseLicenseSha256=license_hash,
        adapterSha256=adapters,
        verifiedConsentSuites=["test_generation_dataset", "test_generation_inference"],
        scope="offline development, individually consented training only; public distribution on hold",
    )
    dest.parent.mkdir(parents=True, exist_ok=True)
    with dest.open("x", encoding="utf8") as file:
        json.dump(result, file, indent=2)
        file.write("\n")


if __name__ == "__main__":
    main()
