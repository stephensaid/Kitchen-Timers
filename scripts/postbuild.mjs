// Lists the built files in the service worker so the app works offline.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
const files = walk('dist').filter((f) => !/(\.htaccess|sw\.js)$/.test(f)).sort();
const source = readFileSync('dist/sw.js', 'utf8');
const hash = createHash('sha256').update(source);
files.forEach((f) => hash.update(f).update(readFileSync(f)));
const urls = files.map((f) => f.replace(/\\/g, '/').replace(/^dist/, '.'));
writeFileSync(
  'dist/sw.js',
  source.replace(/= __FILES__/, () => `= ${JSON.stringify(urls)}`).replace(/timers-__VERSION__/, `timers-${hash.digest('hex').slice(0, 10)}`),
);
console.log(`Service worker: ${urls.length} files cached for offline use`);
