// Builds the website into docs/, which GitHub Pages publishes: npm run build
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { marked } from 'marked';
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
const { home, textPage, footer } = await import('./node_modules/.cache/prerender.mjs');

// A new address each time a file changes, so nobody is left with an old copy.
const stamp = (html) => html.replace(/(css|js)\/site\.(css|js)/g, (f) => `${f}?v=${createHash('sha256').update(readFileSync(`docs/${f}`)).digest('hex').slice(0, 8)}`);
const read = (file) => readFileSync(`src/${file}`, 'utf8');
const write = (file, html) => writeFileSync(`docs/${file}`, stamp(html));

write('index.html', read('index.html').replace('<!-- page -->', home));
write('404.html', read('404.html').replace('<!-- footer -->', footer));

const PAGES = {
  support: ['Help and support', 'Answers to common questions about Halfsun, and how to contact us.'],
  privacy: ['Privacy policy', 'What Halfsun collects, why, who else handles it, and how to see or delete it.'],
  terms: ['Terms and conditions', 'The terms for using the Halfsun app and website.'],
};
for (const [name, [title, description]] of Object.entries(PAGES)) {
  mkdirSync(`docs/${name}`);
  const html = textPage(marked.parse(read(`pages/${name}.md`)));
  write(`${name}/index.html`, read('text.html').replace('<!-- title -->', title).replace('<!-- description -->', description).replace('<!-- name -->', name).replace('<!-- page -->', () => html));
}
