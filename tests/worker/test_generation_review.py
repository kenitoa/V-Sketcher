import hashlib
import json
from pathlib import Path
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "tools"))
import generation_blind_review as review


class BlindReviewTests(unittest.TestCase):
    def test_three_ballots_and_failed_denominator(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            paths = []
            for name in ("control", "adapter"):
                run = root / name
                run.mkdir()
                source = next((Path(__file__).resolve().parents[2] / "experiments/phase37/v1/images").glob("*.png"))
                (run / "one.png").write_bytes(source.read_bytes())
                rows = [{"id": "one", "seed": 1, "text": "a", "status": "generated",
                         "file": "one.png", "pngSha": review.sha(run / "one.png")},
                        {"id": "two", "seed": 1, "text": "b", "status": "safety-filtered"}]
                rows.extend([{**rows[0], "seed": 2}, {**rows[0], "id": "one-color", "text": "changed"}])
                review.write(run / "rows.json", rows)
                review.write(run / "metrics.json", {"rowsSha": review.sha(run / "rows.json")})
                paths.append(run)
            dest = root / "blind"
            review.prepare(paths, dest)
            requests = json.loads((dest / "review/requests.json").read_bytes())
            self.assertEqual(len(requests), 8)
            self.assertFalse(any("model" in r or "seed" in r for r in requests))
            ballots = []
            for index in range(3):
                ballot = json.loads((dest / "review/ballot-template.json").read_bytes())
                ballot["rater"] = f"test-{index}"
                ballot["scores"] = {r["key"]: {"attributes": [True]*6, "style": [5]*4}
                                    for r in requests if r["hasImage"]}
                for pair in ballot["pairScores"].values():
                    for key in pair:
                        pair[key] = index != 2
                path = root / f"ballot-{index}.json"
                review.write(path, ballot)
                ballots.append(path)
            result = review.score(dest, ballots)
            self.assertEqual(result["models"]["adapter"]["attributeRates"], [2/3]*6)
            self.assertFalse(result["models"]["adapter"]["appearancePass"])
            self.assertEqual(result["models"]["adapter"]["pairs"],
                             {"diversity": 1, "change": 1, "distinctAndOnBrief": 1,
                              "requestedChange": 1, "othersPreserved": 1})
            self.assertNotIn("__REVIEW_DATA__", (dest / "review/index.html").read_text(encoding="utf-8"))
            with self.assertRaisesRegex(ValueError, "E_BALLOT"):
                review.score(dest, [ballots[0]]*3)
            self.assertEqual(result["ballotHashes"][0], hashlib.sha256(ballots[0].read_bytes()).hexdigest())

