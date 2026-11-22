"""Private, local-only opt-in registry for individually selected PNGs. No project scanning."""
import argparse
from contextlib import contextmanager
from datetime import date, datetime, timezone
import hashlib
import io
import json
from pathlib import Path
import re
import sqlite3
import uuid

from PIL import Image

PURPOSES = {"training", "evaluation", "modification", "weights", "output"}
POLICY = "generation-consent-v1"
MAX_PNG = 8 * 1024 * 1024


def require(value, code):
    if not value:
        raise ValueError(code)


def today():
    return datetime.now(timezone.utc).date().isoformat()


def open_store(folder, initialize=False):
    folder = Path(folder).resolve()
    if initialize:
        folder.mkdir(mode=0o700, parents=True, exist_ok=True)
    payload, ledger = folder / "training.sqlite", folder / "rights.sqlite"
    if initialize:
        require(not payload.exists() and not ledger.exists(), "E_STORE_EXISTS")
    else:
        require(payload.is_file() and ledger.is_file(), "E_ORIGINAL_RIGHTS_LEDGER_REQUIRED")
    db = sqlite3.connect(payload.as_uri() + ("?mode=rwc" if initialize else "?mode=rw"), uri=True)
    try:
        db.execute("ATTACH DATABASE ? AS rights", (ledger.as_uri() + ("?mode=rwc" if initialize else "?mode=rw"),))
        db.execute("PRAGMA secure_delete=ON")
        if initialize:
            key = uuid.uuid4().hex
            with db:
                db.execute("BEGIN IMMEDIATE")
                for schema in ("main", "rights"):
                    db.execute(f"CREATE TABLE {schema}.identity (id TEXT PRIMARY KEY)")
                    db.execute(f"INSERT INTO {schema}.identity VALUES (?)", (key,))
                db.execute("CREATE TABLE samples (asset TEXT PRIMARY KEY, png BLOB, caption TEXT)")
                db.execute("""CREATE TABLE rights.receipts (asset TEXT PRIMARY KEY, receipt TEXT UNIQUE,
                           policy TEXT, scope TEXT, expires TEXT, granted TEXT, withdrawn TEXT,
                           proof TEXT, grant_hash TEXT, visual TEXT UNIQUE)""")
                db.execute("""CREATE TABLE rights.uses (asset TEXT, partition TEXT, dataset TEXT, checkpoint TEXT,
                           release TEXT, PRIMARY KEY(asset,dataset,checkpoint,release))""")
        require(db.execute("SELECT id FROM identity").fetchone() ==
                db.execute("SELECT id FROM rights.identity").fetchone(), "E_WRONG_LEDGER")
        return db
    except BaseException:
        db.close()
        raise


@contextmanager
def transaction(folder):
    db = open_store(Path(folder).resolve())
    try:
        with db:
            db.execute("BEGIN IMMEDIATE")
            yield db
    finally:
        db.close()


def purge(db):
    # A restored training backup can contain retired bytes. Apply live rights before reading.
    db.execute("""DELETE FROM samples WHERE NOT EXISTS
        (SELECT 1 FROM rights.receipts r WHERE r.asset=samples.asset
         AND r.withdrawn IS NULL AND r.expires>=?)""", (today(),))


def grant(folder, png, form, proof, *, agree=False):
    require(agree and form.get("policy") == POLICY, "E_OPT_IN")
    scopes = form.get("purposes")
    require(isinstance(scopes, list) and scopes and set(scopes) <= PURPOSES and
            len(scopes) == len(set(scopes)), "E_SCOPE")
    expires = date.fromisoformat(form["expires"]).isoformat()
    require(expires >= today(), "E_EXPIRED")
    caption = form.get("caption")
    require(isinstance(caption, str) and 0 < len(caption.strip()) <= 200, "E_CAPTION")
    with Path(proof).open("rb") as evidence:
        require(evidence.read(1), "E_EMPTY_PROOF")
        evidence.seek(0)
        proof_hash = hashlib.file_digest(evidence, "sha256").hexdigest()
    require(proof_hash == form.get("proof_sha256"), "E_PROOF_HASH")
    with Path(png).open("rb") as source:
        data = source.read(MAX_PNG + 1)
    asset = hashlib.sha256(data).hexdigest()
    require(asset == form.get("asset_sha256") and len(data) <= MAX_PNG, "E_ASSET")
    with Image.open(io.BytesIO(data)) as image:
        require(image.format == "PNG" and max(image.size) <= 2048 and
                getattr(image, "n_frames", 1) == 1, "E_IMAGE")
        mode = "RGBA" if "A" in image.getbands() or "transparency" in image.info else "RGB"
        pixels = image.convert(mode)
        pixels.info.clear()
        with io.BytesIO() as clean:
            pixels.save(clean, format="PNG")
            require(clean.tell() <= MAX_PNG, "E_IMAGE")
            data = clean.getvalue()
    grant_hash = hashlib.sha256(json.dumps(form, sort_keys=True, ensure_ascii=False).encode()).hexdigest()
    visual = hashlib.sha256(data).hexdigest()
    with transaction(folder) as db:
        existing = db.execute("SELECT receipt,withdrawn,grant_hash FROM rights.receipts WHERE asset=? OR visual=?",
                              (asset, visual)).fetchone()
        if existing:
            require(existing[1] is None and existing[2] == grant_hash, "E_EXISTING_RECEIPT")
            return existing[0]
        receipt = uuid.uuid4().hex
        db.execute("INSERT INTO rights.receipts VALUES (?,?,?,?,?,?,NULL,?,?,?)",
                   (asset, receipt, POLICY, json.dumps(sorted(scopes)), expires, today(), proof_hash, grant_hash, visual))
        db.execute("INSERT INTO samples VALUES (?,?,?)", (asset, data, caption))
    return receipt


def read_for(folder, receipt, purposes, dataset, checkpoint, release):
    """Record affected versions before returning bytes. All intended uses must be authorized."""
    require(all(re.fullmatch(r"[a-zA-Z0-9._-]{1,64}", value) for value in
                (dataset, checkpoint, release)), "E_VERSION")
    requested = set(purposes)
    partitions = requested & {"training", "evaluation"}
    require(requested <= PURPOSES and len(partitions) == 1, "E_SCOPE")
    partition = partitions.pop()
    if release != "none":
        require({"weights", "output"} <= requested, "E_RELEASE_SCOPE")
    with transaction(folder) as db:
        purge(db)
        row = db.execute("""SELECT r.asset,r.scope,s.png,s.caption FROM rights.receipts r JOIN samples s
                    ON s.asset=r.asset WHERE r.receipt=? AND r.withdrawn IS NULL AND r.expires>=?""",
                         (receipt, today())).fetchone()
        if row and requested <= set(json.loads(row[1])):
            other = db.execute("SELECT 1 FROM rights.uses WHERE asset=? AND partition<>? LIMIT 1",
                               (row[0], partition)).fetchone()
            require(other is None, "E_PARTITION_REUSE")
            db.execute("INSERT OR IGNORE INTO rights.uses VALUES (?,?,?,?,?)",
                       (row[0], partition, dataset, checkpoint, release))
            return row[0], row[2], row[3]
    raise ValueError("E_NO_ACTIVE_PERMISSION")


def withdraw(folder, receipt):
    with transaction(folder) as db:
        affected = db.execute("UPDATE rights.receipts SET withdrawn=COALESCE(withdrawn,?) WHERE receipt=?",
                              (today(), receipt)).rowcount
        require(affected, "E_RECEIPT")
        purge(db)
        return db.execute("""SELECT dataset,checkpoint,release FROM rights.uses JOIN rights.receipts
                   USING(asset) WHERE receipt=? ORDER BY dataset,checkpoint,release""", (receipt,)).fetchall()


def version_available(folder, version):
    with transaction(folder) as db:
        purge(db)
        total, denied = db.execute("""SELECT count(*),sum(withdrawn IS NOT NULL OR expires<?)
            FROM rights.uses JOIN rights.receipts USING(asset)
            WHERE dataset=? OR checkpoint=? OR release=?""", (today(), version, version, version)).fetchone()
        return bool(total and not denied and version != "none")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--store", required=True, type=Path)
    commands = parser.add_subparsers(dest="action", required=True)
    commands.add_parser("init")
    commands.add_parser("purge")
    consent = commands.add_parser("grant")
    for option in ("image", "form", "proof"):
        consent.add_argument("--" + option, required=True, type=Path)
    consent.add_argument("--agree", required=True, action="store_true")
    commands.add_parser("withdraw").add_argument("receipt")
    commands.add_parser("version").add_argument("identifier")
    args = parser.parse_args()
    folder = args.store.resolve()
    if args.action == "init":
        open_store(folder, True).close()
    elif args.action == "grant":
        print(grant(folder, args.image, json.loads(args.form.read_bytes()), args.proof, agree=args.agree))
    elif args.action == "withdraw":
        print(json.dumps(withdraw(folder, args.receipt)))
    elif args.action == "version":
        print(json.dumps(version_available(folder, args.identifier)))
    else:
        with transaction(folder) as db:
            purge(db)


if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, sqlite3.Error, KeyError, TypeError) as error:
        code = str(error)
        raise SystemExit(code if re.fullmatch(r"E_[A-Z_]+", code) else "E_PRIVATE_REGISTRY") from None

