// Bundles the landing page and the Mini App.
//   src/site/main.js -> assets/site.js
//   src/app/main.ts  -> app/app.js
// Then stamps each script and style link with a short content hash (?v=...),
// so browsers never pair a new page with an old cached file.
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const common = { bundle: true, minify: true, format: 'iife', target: 'es2020', legalComments: 'none' };
await build({ ...common, entryPoints: ['src/site/main.js'], outfile: 'assets/site.js' });
await build({ ...common, entryPoints: ['src/app/main.ts'], outfile: 'app/app.js', define: { global: 'globalThis' }, inject: ['src/app/buffer-shim.ts'] });

const hash = (f) => createHash('sha256').update(readFileSync(f)).digest('hex').slice(0, 10);
function stamp(page, files) {
  let html = readFileSync(page, 'utf8');
  for (const [ref, file] of files) {
    const esc = ref.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    html = html.replace(new RegExp(`(["'])${esc}(\\?v=[0-9a-f]+)?\\1`, 'g'), `$1${ref}?v=${hash(file)}$1`);
  }
  writeFileSync(page, html);
}
stamp('index.html', [['assets/site.css', 'assets/site.css'], ['assets/site.js', 'assets/site.js']]);
stamp('litepaper.html', [['assets/litepaper.css', 'assets/litepaper.css']]);
stamp('app/index.html', [['app.css', 'app/app.css'], ['app.js', 'app/app.js']]);
console.log('built assets/site.js and app/app.js, stamped index.html and app/index.html');
