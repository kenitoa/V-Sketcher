import hashlib
import importlib.util
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

WORKER = Path(__file__).resolve().parents[2] / 'worker/generation.py'
spec = importlib.util.spec_from_file_location('research_inference', WORKER)
inference = importlib.util.module_from_spec(spec)
spec.loader.exec_module(inference)


class LocalModelTests(unittest.TestCase):
    def test_integrity_and_missing_weights_are_distinct(self):
        with tempfile.TemporaryDirectory() as folder:
            file = Path(folder) / 'weight'
            digest = hashlib.sha256(b'verified').hexdigest()
            with self.assertRaisesRegex(ValueError, 'E_GEN_FILES'):
                inference.verify(file, digest)
            file.write_bytes(b'verified')
            inference.verify(file, digest)
            file.write_bytes(b'changed')
            with self.assertRaisesRegex(ValueError, 'E_GEN_INTEGRITY'):
                inference.verify(file, digest)

    def test_version_and_uninstalled_model_are_safe_worker_errors(self):
        with tempfile.TemporaryDirectory() as folder:
            for model, expected in [('other', 'E_GEN_VERSION'), (inference.VERSION, 'E_GEN_FILES')]:
                request = dict(ownerPid=os.getpid(), model=model, conditioning='private input', seeds=[1, 2])
                result = subprocess.run([sys.executable, '-I', str(WORKER)], input=json.dumps(request),
                    env={**os.environ, 'LOCALAPPDATA': folder}, capture_output=True, text=True, timeout=12)
                self.assertNotEqual(result.returncode, 0)
                self.assertEqual(json.loads(result.stdout.splitlines()[-1]), {'phase':'error','code':expected})
                self.assertNotIn('private input', result.stdout + result.stderr)
                self.assertNotIn(folder, result.stdout + result.stderr)


class TrainingConsentTests(unittest.TestCase):
    def test_only_selected_asset_is_stored_and_withdrawal_removes_payload(self):
        spec = importlib.util.spec_from_file_location("generation_rights", WORKER.with_name("generation_rights.py"))
        rights = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(rights)
        original = WORKER.parents[1] / "experiments/phase37/v1/images/clip_01170.png"
        digest = hashlib.sha256(original.read_bytes()).hexdigest()
        with tempfile.TemporaryDirectory() as folder:
            store = Path(folder) / "rights"
            proof = Path(folder) / "proof.txt"
            proof.write_text("isolated test permission", encoding="utf8")
            form = dict(agree=False, proof=str(proof), source=str(original),
                        sha=digest, caption="isolated test", expires="2099-01-01")
            self.assertEqual(rights.handle(store, "list", {}), [])
            with self.assertRaisesRegex(ValueError, "E_OPT_IN"):
                rights.handle(store, "grant", form)
            self.assertFalse(store.exists())
            form["agree"] = True
            with self.assertRaisesRegex(ValueError, "E_ASSET"):
                rights.handle(store, "grant", {**form, "sha":"0"*64})
            receipt = rights.handle(store, "grant", form)
            self.assertEqual(rights.handle(store, "list", {})[0]["status"], "active")
            with rights.registry.transaction(store) as db:
                self.assertEqual(db.execute("SELECT count(*) FROM samples").fetchone(), (1,))
                self.assertEqual(db.execute("SELECT proof FROM rights.receipts").fetchone(),
                                 (hashlib.sha256(proof.read_bytes()).hexdigest(),))
            rights.handle(store, "withdraw", {"receipt":receipt})
            self.assertEqual(rights.handle(store, "list", {})[0]["status"], "withdrawn")
            with rights.registry.transaction(store) as db:
                self.assertEqual(db.execute("SELECT count(*) FROM samples").fetchone(), (0,))
            self.assertEqual(hashlib.sha256(original.read_bytes()).hexdigest(), digest)
