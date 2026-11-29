import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export function packageReceipts() {
  const receipts = new Map();
  const include = (file) => {
    if (!existsSync(file)) return;
    const p = JSON.parse(readFileSync(file, 'utf8'));
    if (!p.passed || !p.appVersion || !/^[a-f0-9]{64}$/.test(p.zip?.sha256)) return;
    const known = receipts.get(p.appVersion);
    if (known && known !== p.zip.sha256) throw Error('E_COMPLETION_PACKAGE_CONFLICT');
    receipts.set(p.appVersion, p.zip.sha256);
  };
  include('evidence/remediation26-31/package-02/package.json');
  for (const entry of readdirSync('evidence/candidates'))
    include(join('evidence/candidates', entry, 'package.json'));
  for (const entry of readdirSync('evidence/phase42', { withFileTypes: true }))
    if (entry.isDirectory()) include(join('evidence/phase42', entry.name, 'character.json'));
  return receipts;
}
