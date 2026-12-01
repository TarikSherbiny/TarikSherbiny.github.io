import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import vm from 'node:vm';

const root = resolve(import.meta.dirname, '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
const cssPath = 'src/css/style.css';
const css = readFileSync(join(root, cssPath), 'utf8');
const work = readFileSync(join(root, 'src/js/work.js'), 'utf8');
const failures = [];
const references = new Set();
const check = (path, source) => {
  const clean = decodeURIComponent(path.split('?')[0].split('#')[0]);
  if (!clean || /^(?:https?:|tel:|mailto:|data:|\/\/)/.test(clean)) return;
  const filename = resolve(root, clean);
  if (!filename.startsWith(root + '/')) failures.push(`${source}: unsafe path ${path}`);
  else if (!existsSync(filename) || !statSync(filename).isFile() || !statSync(filename).size) failures.push(`${source}: missing or empty ${path}`);
  else references.add(clean);
};
for (const [, value] of html.matchAll(/\b(?:href|src|poster|data-src)="([^"]+)"/g)) check(value, 'index.html');
for (const [, value] of css.matchAll(/url\((?:['"]?)([^)'"\s]+)(?:['"]?)\)/g)) check(join(dirname(cssPath), value), cssPath);
const { projects, photographs } = vm.runInNewContext(`${work}\n({projects,photographs})`);
for (const project of projects) check(`assets/images/behance-${project.slug}.webp`, 'project ' + project.slug);
for (const photo of photographs) {
  check(`assets/images/${photo.slug}.webp`, 'photo ' + photo.slug);
  check(`assets/images/${photo.slug}-thumb.webp`, 'thumbnail ' + photo.slug);
}
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
for (const [, id] of html.matchAll(/\bhref="#([^"]+)"/g)) if (!ids.has(id)) failures.push(`Broken anchor #${id}`);
for (const asset of readdirSync(join(root, 'assets/images'))) {
  if (!references.has(`assets/images/${asset}`)) failures.push(`Unreferenced image: ${asset}`);
}
if (!/href="assets\/docs\/Tarek-Sherbiny-CV\.pdf"[^>]*\bdownload=/.test(html)) failures.push('CV download link missing');
if (failures.length) { console.error(failures.join('\n')); process.exitCode = 1; }
else console.log(`Asset check passed: ${references.size} local files, ${projects.length} project covers, ${photographs.length} photographs and their thumbnails.`);
