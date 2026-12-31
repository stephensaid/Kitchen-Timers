// Turns the preview build into one self-contained page.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const js = readFileSync('dist-preview/assets/' + readdirSync('dist-preview/assets').find((f) => f.endsWith('.js')), 'utf8');
let html = readFileSync('dist-preview/index.html', 'utf8')
  .replace(/\s*<link [^>]*>/g, '')
  .replace(/\s*<script type="module"[^>]*><\/script>/, '')
  .replace('<title>Timers</title>', '<title>Timers preview</title>\n    <meta name="claude:search" content="A working kitchen timer app for a phone. Start saved or custom timers, run several side by side, and stop or extend them when the alarm rings. Material Design look with a blue bar, colour-striped cards, saved timers, settings and dark mode.">');
html = html.replace('</body>', () => `<script type="module">${js.replace(/<\/script/gi, '<\\/script')}</script>\n  </body>`);
writeFileSync('dist-preview/preview.html', html);
