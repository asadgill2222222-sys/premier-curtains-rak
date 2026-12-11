import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const input = process.argv[2];
if (process.argv.length !== 3 || !/^https?:\/\/[^/?#@\\\s]+\/?$/i.test(input)) {
  throw new Error('Usage: node scripts/set-site-url.mjs https://real-domain');
}
const next = new URL(input).origin;
const homePath = path.join(root, 'index.html');
const home = await readFile(homePath, 'utf8');
const previous = new URL(home.match(/<link rel="canonical" href="([^"]+)"/)[1]).origin;

async function update(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (file === homePath) continue;
    if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') {
      await update(file);
    } else if (entry.isFile() && /(?:\.html$|^(?:sitemap\.xml|robots\.txt)$)/i.test(entry.name)) {
      const original = await readFile(file, 'utf8');
      const updated = original.replaceAll(previous + '/', next + '/');
      if (original !== updated) await writeFile(file, updated);
    }
  }
}
await update(root);
// Write the source of the current origin last so an interrupted run can be retried.
if (previous !== next) await writeFile(homePath, home.replaceAll(previous + '/', next + '/'));
console.log('Site origin: ' + next);
