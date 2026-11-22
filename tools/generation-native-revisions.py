"""Verify each INP against the PNG embedded in the saved project after Electron exits."""

import hashlib
import json
from pathlib import Path
import subprocess
import sys
import zipfile

from generation_native_check import sha


def main(folder):
    result = json.loads((folder / "studio.json").read_text(encoding="utf8"))
    source = result["pngSha"]
    rows, projects = [], []
    with zipfile.ZipFile(folder / "project.2dsketch") as bundle:
        entry = next(
            i
            for i in bundle.infolist()
            if source in i.filename and i.filename.endswith(".png")
        )
        if entry.file_size > 8 * 1024**2:
            raise ValueError("E_SOURCE_SIZE")
        original = bundle.read(entry)
    for index, item in enumerate(result["exports"], 1):
        name = f"revision-{index}"
        png = folder / (name + ".png")
        if index == 1:
            png.write_bytes(original)
        else:
            png.hardlink_to(folder / "revision-1.png")
        if sha(png) != source or sha(png.with_suffix(".inp")) != item["sha256"]:
            raise ValueError("E_EXPORT_HASH")
        rows.append({"id": name, "file": png.name, "pngSha": source})
        projects.append({"id": name, "inp": {"sha256": item["sha256"]}})
    for name, values in [("rows", rows), ("project-check", projects)]:
        (folder / (name + ".json")).write_text(json.dumps(values), encoding="utf8")
    subprocess.run(
        [
            sys.executable,
            Path(__file__).with_name("generation_native_check.py"),
            folder,
        ],
        check=True,
    )


def saved_source(file):
    with zipfile.ZipFile(file) as archive:
        project = json.loads(archive.read("project.json"))
        source = next(
            a for a in project["assets"] if a["id"] == project["inputAssetIds"][0]
        )
        with archive.open(source["storage"]["path"]) as png:
            actual = hashlib.file_digest(png, "sha256").hexdigest()
        if (
            actual != source["generation"]["pngSha"]
            or actual != source["fingerprint"]["sha256"]
        ):
            raise ValueError("E_SAVED_PNG")
        return project, source["generation"]


def compare_saves(original, edited, receipt):
    before, first = saved_source(original)
    after, second = saved_source(edited)
    if (
        before["projectId"] != after["projectId"]
        or after["revision"] <= before["revision"]
    ):
        raise ValueError("E_SAVED_PROJECT")
    first_edits, second_edits = first.pop("edits"), second.pop("edits")
    if (
        first != second
        or second_edits[: len(first_edits)] != first_edits
        or len(second_edits) <= len(first_edits)
    ):
        raise ValueError("E_SAVED_PROVENANCE")
    with receipt.open("x", encoding="utf8") as output:
        json.dump(
            dict(
                model=first["model"],
                pngSha=first["pngSha"],
                initialRevision=before["revision"],
                savedRevision=after["revision"],
                previousEdits=len(first_edits),
                savedEdits=len(second_edits),
            ),
            output,
        )


if __name__ == "__main__":
    if sys.argv[1] == "--compare-saves":
        compare_saves(*map(Path, sys.argv[2:]))
    else:
        main(Path(sys.argv[1]))
