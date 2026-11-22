"""Reconcile the product documents against the numbered work and local trial receipts."""

import argparse
import hashlib
import json
import re
from pathlib import Path


def rows(text, identifier):
    pairs = re.findall(rf"^\| ({identifier}) \| ([^|\n]+) \|", text, re.MULTILINE)
    if len(dict(pairs)) != len(pairs):
        raise ValueError("duplicate table entry: " + identifier)
    return dict(pairs)


def tasks(cell, states):
    result = set()
    for term in cell.split(", "):
        match = re.fullmatch(r"T-(\d{3})(?:~(\d{3}))?", term)
        if not match:
            raise ValueError("unknown task reference: " + term)
        first, last = match.groups()
        if int(last or first) < int(first):
            raise ValueError(term)
        for number in range(int(first), int(last or first) + 1):
            key = f"T-{number:03}"
            if key not in states:
                raise ValueError(key)
            result.add(key)
    return sorted(result)


def require(condition, message):
    if not condition:
        raise ValueError(message)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument(
        "trial", type=Path, help="directory with generated.json and compatibility.json"
    )
    cli.add_argument("output", type=Path)
    cli.add_argument("--package", type=Path, help="separate candidate retest receipt")
    cli.add_argument(
        "--gate", type=Path, help="required local check receipt for this candidate"
    )
    cli.add_argument(
        "--regression-failure",
        type=Path,
        help="native regression failure receipt for a held candidate",
    )
    args = cli.parse_args()
    prd, spec, todo = [
        Path(p).read_text("utf-8")
        for p in ("docs/PRD.md", "docs/Function.md", "docs/Todo")
    ]
    entries = re.findall(r"^- \[([ x])\] (T-\d{3}) ", todo, re.MULTILINE)
    state = {key: mark == "x" for mark, key in entries}
    require(
        sorted(state) == [f"T-{n:03}" for n in range(1, len(entries) + 1)],
        "duplicate or missing task ID",
    )
    done = sum(state.values())
    require(
        f"전체 {len(state)}개 중 완료 {done}개·미완료 {len(state) - done}개" in todo,
        "Todo totals",
    )
    feature_pattern = r"F-[A-Z0-9]+-\d{3}"
    feature = rows(todo, feature_pattern)
    require(
        set(re.findall(r"^### (" + feature_pattern + r")\.", spec, re.MULTILINE))
        == set(feature),
        "feature index",
    )
    functional = rows(spec, r"FR-[A-Z0-9]+-\d{2}")
    require(
        set(re.findall(r"^(?:### |- )(FR-[A-Z0-9]+-\d{2})[.:]", prd, re.MULTILINE))
        == set(functional),
        "FR index",
    )
    for cell in functional.values():
        linked = cell.split(", ")
        require(all(key in feature for key in linked), "unmapped FR " + cell)
    acceptance = rows(todo, r"AC-\d{2}")
    require(set(rows(prd, r"AC-\d{2}")) == set(acceptance), "AC index")
    nonfunctional = rows(spec, r"NFR-[A-Z]+-\d{2}")
    require(
        set(re.findall(r"NFR-[A-Z]+-\d{2}", prd)) == set(nonfunctional), "NFR index"
    )
    principles, scenarios = rows(prd, r"PD-\d{2}"), rows(spec, r"FT-\d{2}")
    # Product directions point to executable scenarios; keep changes to product scope explicit.
    principle_scenarios = {
        "PD-01": ["FT-21"],
        "PD-02": ["FT-01", "FT-06", "FT-11", "FT-15"],
        "PD-03": ["FT-01"],
        "PD-04": ["FT-02", "FT-03", "FT-04"],
        "PD-05": ["FT-05"],
        "PD-06": ["FT-23"],
        "PD-07": ["FT-23"],
        "PD-08": ["FT-01", "FT-02", "FT-05"],
        "PD-09": ["FT-22"],
        "PD-10": ["FT-11", "FT-12", "FT-19"],
        "PD-11": ["FT-13", "FT-14", "FT-20"],
        "PD-12": ["FT-11", "FT-13", "FT-21", "FT-22", "FT-23"],
    }
    require(set(principles) == set(principle_scenarios), "PD index")
    require(
        all(s in scenarios for group in principle_scenarios.values() for s in group),
        "PD scenario",
    )
    scenario_requirements = {}
    for line in spec.splitlines():
        cells = [cell.strip() for cell in line.strip("|").split("|")]
        if not cells or cells[0] not in scenarios:
            continue
        ref = cells[-1]
        prefix, expression = ref.rsplit("-", 1)
        ids = []
        for part in expression.split("/"):
            lo, _, hi = part.partition("~")
            ids.extend(f"{prefix}-{n:02}" for n in range(int(lo), int(hi or lo) + 1))
        require(ids and all(key in acceptance or key in functional for key in ids), ref)
        scenario_requirements[cells[0]] = ids
    require(set(scenario_requirements) == set(scenarios), "FT links")
    sources = {
        "previousCoverage": Path("evidence/phase27/run-1794981764746/coverage.json"),
        "threeRoutes": args.trial / "routes.json",
        "runtime": args.trial / "runtime/desktop.json",
        "derived": args.trial / "compatibility.json",
        "generation": args.trial / "generated.json",
    }
    if args.gate:
        sources["requiredLocalCheck"] = args.gate
    if args.package:
        sources["packageRetest"] = args.package
    if args.regression_failure:
        sources["nativeRegression"] = args.regression_failure
    reports = {
        key: json.loads(path.read_text("utf-8-sig")) for key, path in sources.items()
    }
    if args.gate:
        gate = reports["requiredLocalCheck"]
        require(
            gate["command"] == "tools/dev.cmd run check"
            and gate["passed"]
            and gate["testBuild"]
            and gate["generatedUndoRedoRecovery"],
            "required local check",
        )
        for name, digest in gate["sourceSha256"].items():
            path = Path(name)
            require(
                not path.is_absolute() and ".." not in path.parts, "gate source path"
            )
            with path.open("rb") as stream:
                require(
                    hashlib.file_digest(stream, "sha256").hexdigest() == digest,
                    "gate source changed",
                )
    previous = reports["previousCoverage"]
    require(
        {r["feature"] for r in previous["features"]} == set(feature),
        "coverage features",
    )
    routes = reports["threeRoutes"]
    independent = {(r["route"], r["version"]): r for r in routes["independentRuns"]}
    expected = {
        (route, version)
        for route in ("parts", "single-image", "split-image")
        for version in (1, 2)
    }
    require(
        routes["passed"]
        and set(independent) == expected
        and {(r["route"], r["version"]) for r in routes["rows"]} == expected,
        "2D routes",
    )
    for row in routes["rows"]:
        run = independent[row["route"], row["version"]]
        require(
            row["inpSha"] == run["sourceSha256"]
            and row["reopened"]
            and row["sourceAssetsUnchanged"]
            and len(row["obsFrames"]) == len(set(row["obsFrames"])) == 3
            and run["appExited"]
            and run["qualityPassed"],
            "2D route evidence",
        )

    require(
        reports["runtime"]["passed"] and reports["runtime"]["runtime"]["switch2D3D"],
        "3D/OBS trial",
    )
    derived = reports["derived"]
    require(
        derived["originalPreserved"]
        and derived["gpuHandoff"]["workerClosedBefore3D"]
        and derived["gpuHandoff"]["rejectedDuring3D"]
        and derived["firstExport"]["sha256"] != derived["secondExport"]["sha256"],
        "derived trial",
    )
    generation = reports["generation"]
    package = reports.get("packageRetest", generation["packaged"])
    require(
        package["savedProvenance"]["pngSha"] == generation["reopened"]["sourceSha"],
        "package source",
    )
    require(
        len(generation["native"]["rows"]) == 2
        and all(r["opened"] for r in generation["native"]["rows"]),
        "INP",
    )
    require(
        all(
            package[k]
            for k in (
                "priorProjectUpdate",
                "previousBinaryRollback",
                "freshProfile",
                "adoptedProjectPreserved",
                "generatedCopyReopened",
                "glbCheckedInBlender",
            )
        ),
        "portable trial",
    )
    full_checks = package.get("fullPackagedSelfChecks", [])
    regression_status = "NOT_RUN"
    if full_checks:
        require(
            [r["attempt"] for r in full_checks] == [1, 2]
            and all(
                r["passed"] and r["freshProfile"] and r["exitCode"] == 0
                for r in full_checks
            ),
            "incomplete native checks",
        )
        regression_status = "PASS"
    if args.regression_failure:
        require(
            not full_checks
            and args.package
            and args.regression_failure.parent.resolve()
            == args.package.parent.resolve()
            and any(
                r.get("passed") is False
                for r in reports["nativeRegression"]["failures"]
            ),
            "contradictory regression evidence",
        )
        regression_status = "FAIL"
    if state["T-407"]:
        require(
            regression_status == "PASS"
            and package["cleanWindows"]
            and package["generationAvailable"],
            "T-407 needs clean Windows and integrated generation",
        )
    for file, digest in package["noticeDigests"].items():
        location = Path(file)
        require(
            not location.is_absolute()
            and ".." not in location.parts
            and location.parts[0] in {"release", "notices"},
            "invalid notice path",
        )
        with (Path("dist") / location).open("rb") as stream:
            require(
                hashlib.file_digest(stream, "sha256").hexdigest() == digest,
                "packaged document differs: " + file,
            )
    support = json.loads(Path("dist/release/support.json").read_text("utf8"))
    require(
        support["app"] == package["candidateVersion"]
        and support["projects"]["generateInPortable"] == package["generationAvailable"]
        and support["projects"]["withGenerationHistory"]
        == package["adoptedProjectSchema"]
        and support["status"]["publicDistributionApproved"]
        == package["releaseApproved"],
        "support mismatch",
    )

    def coverage(table):
        return {
            key: {
                "tasks": cell,
                "open": [t for t in tasks(cell, state) if not state[t]],
            }
            for key, cell in table.items()
        }

    modules = {
        "PRJ": "project-session",
        "INP": "image-input",
        "PAR": "parts-library",
        "IMG": "single-image",
        "LYR": "split-image",
        "EDT": "detail-editor",
        "MOT": "motion",
        "TRK": "tracking",
        "RUN": "execution",
        "BRD": "broadcast",
        "EXP": "export-check",
        "SET": "settings",
        "3D": "derived-3d",
        "GEN": "generation",
    }
    feature_rows = coverage(feature)
    for name, row in feature_rows.items():
        module = Path("packages") / modules[name.split("-")[1]]
        require(module.is_dir(), "missing implementation " + name)
        row["module"] = module.as_posix()
    result = {
        "app": support["app"],
        "candidateAsarSha256": package["asarSha"],
        "candidateZipSha256": package["candidateZipSha"],
        "fullPackagedRegression": regression_status,
        "m0": support["status"]["m0"],
        "publicRelease": package["releaseApproved"],
        "totalTasks": len(state),
        "completed": done,
        "open": [key for key, complete in state.items() if not complete],
        "principles": principle_scenarios,
        "functions": functional,
        "features": feature_rows,
        "nonfunctional": nonfunctional,
        "otherCriteria": ["PRD 18.2", "PRD 18.4"],
        "acceptance": coverage(acceptance),
        "scenarios": scenario_requirements,
        "receipts": {},
    }
    for name, path in sources.items():
        with path.open("rb") as stream:
            digest = hashlib.file_digest(stream, "sha256").hexdigest()
        result["receipts"][name] = {
            "file": path.relative_to(Path.cwd()).as_posix()
            if path.is_absolute()
            else path.as_posix(),
            "sha256": digest,
        }
    args.output.parent.mkdir(parents=True, exist_ok=True)
    with args.output.open("x", encoding="utf8") as stream:
        json.dump(result, stream, ensure_ascii=False, indent=2)
        stream.write("\n")


if __name__ == "__main__":
    main()
