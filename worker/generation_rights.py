"""Explicit per-image local consent, using the phase 37 ledger and expiry/withdrawal rules."""
import hashlib
import json
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
import generation_consent as registry


def handle(store, action, request):
    if action == "list" and not store.exists():
        return []
    if action == "grant" and request.get("agree") is not True:
        raise ValueError("E_OPT_IN")
    if action == "grant" and not store.exists():
        registry.open_store(store, initialize=True).close()
    if action == "grant":
        proof = Path(request["proof"])
        if not proof.is_file() or not 0 < proof.stat().st_size <= 16*1024**2:
            raise ValueError("E_PROOF")
        with proof.open("rb") as file:
            proof_sha = hashlib.file_digest(file, "sha256").hexdigest()
        form = dict(policy=registry.POLICY, purposes=["training"], caption=request["caption"],
                    expires=request["expires"], asset_sha256=request["sha"], proof_sha256=proof_sha)
        return registry.grant(store, request["source"], form, proof, agree=True)
    if action == "withdraw":
        registry.withdraw(store, request["receipt"])
        return None
    elif action != "list":
        raise ValueError("E_REQUEST")
    with registry.transaction(store) as db:
        registry.purge(db)
        return [dict(receipt=r[0], sha=r[1], expires=r[2], status=
                     "withdrawn" if r[3] else "expired" if r[2] < registry.today() else "active")
                for r in db.execute("SELECT receipt,asset,expires,withdrawn FROM rights.receipts ORDER BY rowid DESC LIMIT 26 OFFSET ?", (request.get("offset", 0),))]


if __name__ == "__main__":
    try:
        request = json.loads(sys.stdin.buffer.readline(3*1024**2))
        value = handle(Path(sys.argv[1]), sys.argv[2], request)
        print(json.dumps({"value":value}, separators=(",",":")))
    except Exception as exc:
        safe = str(exc)
        print(json.dumps({"error":safe if safe in {"E_OPT_IN","E_PROOF","E_EXPIRED","E_EXISTING_RECEIPT",
              "E_RECEIPT","E_ORIGINAL_RIGHTS_LEDGER_REQUIRED"} else "E_RIGHTS"}))
        sys.exit(1)

