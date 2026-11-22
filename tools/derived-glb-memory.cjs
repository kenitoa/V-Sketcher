const { createHash } = require('node:crypto');
const { join } = require('node:path');
const { DerivedStore } = require('../dist/electron/packages/derived-3d/storage.js');
const { glbChunks } = require('../dist/electron/packages/derived-3d/glb.js');
async function main() {
  const [profile, id, mode] = process.argv.slice(2);
  const { project, png } = await new DerivedStore(join(profile, 'derived-3d')).load(id);
  const chunks = glbChunks(project, png),
    hash = createHash('sha256');
  if (mode === 'joined') hash.update(Buffer.concat(chunks));
  else for (const part of chunks) hash.update(part);
  console.log(
    JSON.stringify({ sha256: hash.digest('hex'), maxRssKiB: process.resourceUsage().maxRSS }),
  );
}
main().catch(() => {
  console.error('E_GLB_MEMORY_CHECK');
  process.exitCode = 1;
});
