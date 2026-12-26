// Builds the website into docs/, which GitHub Pages publishes: npm run build
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const jsx = { jsx: 'automatic', jsxImportSource: 'preact', bundle: true, alias: { react: 'preact/compat' } };
rmSync('docs', { recursive: true, force: true });
mkdirSync('docs/css', { recursive: true });
cpSync('public', 'docs', { recursive: true });

await build({ ...jsx, entryPoints: ['src/main.jsx'], outfile: 'docs/js/site.js', minify: true, target: 'es2020', legalComments: 'none' });
await build({ entryPoints: ['src/all.css'], outfile: 'docs/css/site.css', bundle: true, minify: true, external: ['*.woff2'] });

// The page is written out as HTML here, so it shows before any script runs.
globalThis.window = globalThis;
await build({ ...jsx, entryPoints: ['src/prerender.jsx'], outfile: 'node_modules/.cache/prerender.mjs', platform: 'node', format: 'esm' });
const { default: page } = await import('./node_modules/.cache/prerender.mjs');

// A new address each time a file changes, so nobody is left with an old copy.
const stamp = (html) => html.replace(/(css|js)\/site\.(css|js)/g, (f) => `${f}?v=${createHash('sha256').update(readFileSync(`docs/${f}`)).digest('hex').slice(0, 8)}`);
writeFileSync('docs/index.html', stamp(readFileSync('src/index.html', 'utf8').replace('<!-- page -->', () => page())));
writeFileSync('docs/404.html', stamp(readFileSync('src/404.html', 'utf8')));
