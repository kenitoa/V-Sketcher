"""Assemble a local blinded image review and tally three separately submitted ballots."""
import argparse
from collections import defaultdict
import hashlib
import json
import os
from pathlib import Path
import secrets
import shutil

from generation_base import sha


def write(path, value):
    with path.open("x", encoding="utf-8") as output:
        json.dump(value, output, indent=2, ensure_ascii=False)
        output.write("\n")


def comparison_pairs(mapping):
    groups = defaultdict(dict)
    for key, item in mapping.items():
        asset, variant = item["id"].removesuffix("-color"), item["id"].endswith("-color")
        groups[(item["model"], asset)][(variant, item["seed"])] = key
    pairs = []
    for members in groups.values():
        originals = sorted((seed, key) for (variant, seed), key in members.items() if not variant)
        if len(originals) < 2:
            continue
        seed, first = originals[0]
        pairs.append(("diversity", first, originals[1][1]))
        if (True, seed) in members:
            pairs.append(("change", first, members[(True, seed)]))
    secrets.SystemRandom().shuffle(pairs)
    return [{"key": secrets.token_hex(8), "kind": kind, "first": a, "second": b}
            for kind, a, b in pairs]


def prepare(folders, dest):
    if dest.exists() or len(folders) < 2 or len({p.name for p in folders}) != len(folders):
        raise ValueError("E_NEW_REVIEW")
    trials = []
    keys = None
    for folder in folders:
        metrics = json.loads((folder / "metrics.json").read_bytes())
        if sha(folder / "rows.json") != metrics["rowsSha"]:
            raise ValueError("E_RECORD_HASH")
        rows = json.loads((folder / "rows.json").read_bytes())
        for row in rows:
            row["request"] = row.get("request", row["text"].removeprefix(
                "Anime illustration, clean line art, plain background, "))
        conditions = {(row["id"], row["seed"], row["request"]) for row in rows}
        if len(conditions) != len(rows) or (keys is not None and keys != conditions):
            raise ValueError("E_UNMATCHED_TRIALS")
        keys = conditions
        trials.extend((folder, row) for row in rows)
    secrets.SystemRandom().shuffle(trials)
    dest.mkdir(parents=True)
    try:
        public = dest / "review"
        public.mkdir()
        mapping, requests = {}, []
        for folder, row in trials:
            key = secrets.token_hex(8)
            mapping[key] = {"model": folder.name, "id": row["id"], "seed": row["seed"],
                            "status": row["status"], "pngSha": row.get("pngSha")}
            if row["status"] == "generated":
                src = folder / row["file"]
                if sha(src) != row["pngSha"]:
                    raise ValueError("E_PNG_HASH")
                try:
                    os.link(src, public / (key + ".png"))
                except OSError:
                    shutil.copyfile(src, public / (key + ".png"))
            requests.append({"key": key, "caption": row["request"], "hasImage": row["status"] == "generated"})
        write(public / "requests.json", requests)
        write(dest / "private-key.json", mapping)
        pairs = comparison_pairs(mapping)
        write(public / "pairs.json", pairs)
        fields = {"change": ["requestedChange", "othersPreserved"], "diversity": ["distinctAndOnBrief"]}
        paired = {p["key"]: dict.fromkeys(fields[p["kind"]]) for p in pairs
                  if all(mapping[p[k]]["status"] == "generated" for k in ("first", "second"))}
        write(public / "ballot-template.json", {"rater": "", "pairScores": paired,
              "pairsSha": sha(public / "pairs.json"), "requestsSha": sha(public / "requests.json"),
              "scores": {r["key"]: {"attributes": [None] * 6, "style": [None] * 4} for r in requests if r["hasImage"]}})
        template = json.loads((public / "ballot-template.json").read_bytes())
        payload = json.dumps({"requests": requests, "pairs": pairs, "template": template}, ensure_ascii=False)
        page = Path(__file__).with_name("generation_review.html").read_text(encoding="utf-8")
        (public / "index.html").write_text(page.replace("__REVIEW_DATA__", payload.replace("<", r"\u003c")), encoding="utf-8")
    except BaseException:
        shutil.rmtree(dest)
        raise


def score(directory, ballots):
    keys = json.loads((directory / "private-key.json").read_bytes())
    requests_sha = sha(directory / "review/requests.json")
    good = {key for key, item in keys.items() if item["status"] == "generated"}
    reviewers, scores, pair_votes = set(), [], []
    pairs_file = directory / "review/pairs.json"
    pairs = json.loads(pairs_file.read_bytes()) if pairs_file.exists() else []
    paired = {p["key"]: p for p in pairs if p["first"] in good and p["second"] in good}
    for path in ballots:
        ballot = json.loads(path.read_bytes())
        who = ballot["rater"].strip()
        if not who or who in reviewers or ballot["requestsSha"] != requests_sha or set(ballot["scores"]) != good:
            raise ValueError("E_BALLOT")
        votes = ballot.get("pairScores", {})
        if pairs and (ballot.get("pairsSha") != sha(pairs_file) or set(votes) != set(paired)):
            raise ValueError("E_PAIR_BALLOT")
        for key, pair in paired.items():
            expected = {"requestedChange", "othersPreserved"} if pair["kind"] == "change" else {"distinctAndOnBrief"}
            if set(votes[key]) != expected or any(type(v) is not bool for v in votes[key].values()):
                raise ValueError("E_PAIR_BALLOT")
        pair_votes.append(votes)
        reviewers.add(who)
        for item in ballot["scores"].values():
            attrs = item["attributes"]
            style = item["style"]
            if (len(attrs) != 6 or any(type(a) is not bool for a in attrs) or
                    len(style) != 4 or any(type(n) is not int or not 1 <= n <= 5 for n in style)):
                raise ValueError("E_INCOMPLETE_SCORE")
        scores.append(ballot["scores"])
    if len(reviewers) != 3:
        raise ValueError("E_THREE_INDEPENDENT_BALLOTS")
    results = defaultdict(lambda: {"requests": 0, "failed": 0, "matches": [0]*6, "styleTotals": [0]*4})
    for key, source in keys.items():
        if source["id"].endswith("-color"):
            continue
        result = results[source["model"]]
        result["requests"] += 1
        if key not in good:
            result["failed"] += 1
            continue
        for n in range(6):
            result["matches"][n] += sum(b[key]["attributes"][n] for b in scores) >= 2
        for n in range(4):
            result["styleTotals"][n] += sum(b[key]["style"][n] for b in scores)
    for result in results.values():
        denom = result["requests"]
        result["attributeRates"] = [n/denom for n in result.pop("matches")]
        result["styleMeans"] = [n/(3*denom) for n in result.pop("styleTotals")]
        result["appearancePass"] = (min(result["attributeRates"]) >= .75 and
                                    sum(result["attributeRates"])/6 >= .85 and min(result["styleMeans"]) >= 4)
    for pair in pairs:
        model = results[keys[pair["first"]]["model"]]
        counts = model.setdefault("pairs", {"diversity": 0, "change": 0, "distinctAndOnBrief": 0,
                                          "requestedChange": 0, "othersPreserved": 0})
        counts[pair["kind"]] += 1
        if pair["key"] in paired:
            for field in pair_votes[0][pair["key"]]:
                counts[field] += sum(v[pair["key"]][field] for v in pair_votes) >= 2
    return {"ballotHashes": [hashlib.sha256(p.read_bytes()).hexdigest() for p in ballots], "models": results}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="action", required=True)
    create = commands.add_parser("prepare")
    create.add_argument("dest", type=Path)
    create.add_argument("folders", nargs="+", type=Path)
    tally = commands.add_parser("score")
    tally.add_argument("dest", type=Path)
    tally.add_argument("ballots", nargs=3, type=Path)
    args = parser.parse_args()
    if args.action == "prepare":
        prepare(args.folders, args.dest)
    else:
        print(json.dumps(score(args.dest, args.ballots), indent=2))

