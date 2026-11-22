import hashlib
import shutil
import sys
import tempfile
import unittest
from datetime import date, timedelta
from pathlib import Path
from unittest import mock

from PIL import Image
from PIL.PngImagePlugin import PngInfo

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "tools"))
import generation_consent as consent
import generation_dataset as dataset


class FrozenCorpusTests(unittest.TestCase):
    def test_release_and_training_entry_point(self):
        self.assertEqual(dataset.verify(), 120)
        train = {row["id"] for row in dataset.samples()}
        validation = {row["id"] for row in dataset.samples("validation")}
        final = {row["id"] for row in dataset.samples("final", final_evaluation=True)}
        self.assertEqual((len(train), len(validation), len(final)), (60, 20, 40))
        self.assertEqual(len(train | validation | final), 120)
        with self.assertRaisesRegex(ValueError, "E_SPLIT"):
            list(dataset.samples("final"))

    def test_damaged_input_is_rejected_before_use(self):
        asset = next(dataset.records())
        with tempfile.TemporaryDirectory() as directory:
            damaged = Path(directory) / "test.png"
            with dataset.image_path(asset).open("rb") as original:
                damaged.write_bytes(original.read(128))
            with mock.patch.object(dataset, "image_path", return_value=damaged):
                with self.assertRaisesRegex(ValueError, "E_PNG_HASH"):
                    dataset.verify_image(asset)


class IndividualConsentTests(unittest.TestCase):
    def setUp(self):
        workspace = tempfile.TemporaryDirectory()
        self.addCleanup(workspace.cleanup)
        self.root = Path(workspace.name)
        self.store = self.root / "private"
        consent.open_store(self.store, initialize=True).close()
        self.png = dataset.image_path(next(dataset.records()))
        self.proof = dataset.DATA / "NOTICE.md"
        self.form = {"policy": consent.POLICY, "asset_sha256": dataset.digest(self.png),
                     "caption": "consent test", "purposes": sorted(consent.PURPOSES),
                     "proof_sha256": dataset.digest(self.proof),
                     "expires": (date.today() + timedelta(days=1)).isoformat()}

    def grant(self, agree=True):
        return consent.grant(self.store, self.png, self.form, self.proof, agree=agree)

    def test_refusal_and_scope(self):
        with self.assertRaisesRegex(ValueError, "E_OPT_IN"):
            self.grant(agree=False)
        with self.assertRaisesRegex(ValueError, "E_NO_ACTIVE_PERMISSION"):
            consent.read_for(self.store, "unknown", ["training"], "d1", "c1", "none")
        self.form["asset_sha256"] = "0" * 64
        with self.assertRaisesRegex(ValueError, "E_ASSET"):
            self.grant()
        self.form["asset_sha256"] = dataset.digest(self.png)
        self.form["purposes"] = ["evaluation"]
        receipt = self.grant()
        with self.assertRaisesRegex(ValueError, "E_NO_ACTIVE_PERMISSION"):
            consent.read_for(self.store, receipt, ["training"], "d1", "c1", "none")
        with self.assertRaisesRegex(ValueError, "E_RELEASE_SCOPE"):
            consent.read_for(self.store, receipt, ["evaluation"], "d1", "c1", "r1")

    def test_withdrawal_survives_restored_payload(self):
        receipt = self.grant()
        self.assertEqual(receipt, self.grant())
        asset, png, caption = consent.read_for(self.store, receipt, consent.PURPOSES - {"evaluation"},
                                               "set1", "ckpt1", "r1")
        self.assertEqual(asset, self.form["asset_sha256"])
        self.assertTrue(png.startswith(b"\x89PNG"))
        self.assertEqual(caption, self.form["caption"])
        self.assertTrue(consent.version_available(self.store, "ckpt1"))
        with self.assertRaisesRegex(ValueError, "E_PARTITION_REUSE"):
            consent.read_for(self.store, receipt, ["evaluation"], "set2", "ckpt2", "none")
        backup = self.root / "training-backup.sqlite"
        payload = self.store / "training.sqlite"
        shutil.copyfile(payload, backup)
        expected = [("set1", "ckpt1", "r1")]
        self.assertEqual(consent.withdraw(self.store, receipt), expected)
        self.assertEqual(consent.withdraw(self.store, receipt), expected)
        self.assertFalse(consent.version_available(self.store, "r1"))
        with self.assertRaisesRegex(ValueError, "E_EXISTING_RECEIPT"):
            self.grant()
        rewritten = self.root / "metadata-only-change.png"
        metadata = PngInfo()
        metadata.add_text("test", "changed ancillary metadata")
        with Image.open(self.png) as original:
            original.save(rewritten, pnginfo=metadata)
        other_form = dict(self.form, asset_sha256=dataset.digest(rewritten))
        with self.assertRaisesRegex(ValueError, "E_EXISTING_RECEIPT"):
            consent.grant(self.store, rewritten, other_form, self.proof, agree=True)
        shutil.copyfile(backup, payload)
        with self.assertRaisesRegex(ValueError, "E_NO_ACTIVE_PERMISSION"):
            consent.read_for(self.store, receipt, ["training"], "set2", "ckpt2", "none")
        with consent.transaction(self.store) as db:
            self.assertEqual(db.execute("SELECT count(*) FROM samples").fetchone()[0], 0)
        self.assertEqual(dataset.digest(self.png), self.form["asset_sha256"])

    def test_expiry_and_wrong_evidence(self):
        correct_hash = self.form["proof_sha256"]
        self.form["proof_sha256"] = hashlib.sha256(b"other proof").hexdigest()
        with self.assertRaisesRegex(ValueError, "E_PROOF_HASH"):
            self.grant()
        self.form["proof_sha256"] = correct_hash
        receipt = self.grant()
        consent.read_for(self.store, receipt, ["training"], "d1", "c1", "none")
        with mock.patch.object(consent, "today", return_value="9999-01-01"):
            self.assertFalse(consent.version_available(self.store, "c1"))
            with self.assertRaisesRegex(ValueError, "E_NO_ACTIVE_PERMISSION"):
                consent.read_for(self.store, receipt, ["training"], "d1", "c1", "none")

