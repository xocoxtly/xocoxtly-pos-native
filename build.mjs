// build.mjs — Xocoxtly POS build script
// Toma `app.jsx` (fuente editable) + `index.template.html` (estructura),
// precompila el JSX con esbuild y emite `index.html` listo para Netlify.
//
// Uso:
//   npm run build         # build único
//   npm run watch         # rebuild automático al cambiar app.jsx
//
// Por qué este flujo:
//   - El método anterior (<script type="text/babel">) cargaba @babel/standalone
//     en el navegador (~2 MB) y transpilaba ~860 KB de JSX en cada apertura,
//     tomando 1–3 s en dispositivos modestos como el Doogee. Eso disparaba el
//     warning "code generator has deoptimised the styling… exceeds 500KB".
//   - Precompilando con esbuild (≈90 ms) servimos JS plano y el cold start cae
//     a ~200–400 ms.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { build, context } from 'esbuild';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = __dirname;

const SRC_JSX = resolve(root, 'app.jsx');
const TEMPLATE = resolve(root, 'index.template.html');
const OUT_HTML = resolve(root, 'index.html');

// Identificador de compilación: el aviso de "nueva versión" compara este valor con /version.json.
import { createHash } from 'node:crypto';
function stamp(js, html){
  const id = createHash('sha256').update(js).digest('hex').slice(0, 12);
  writeFileSync(resolve(root, 'version.json'), JSON.stringify({ build: id, builtAt: new Date().toISOString() }) + '\n');
  return html.replace('<!--BUILD_ID-->', () => `<script>window.__BUILD__=${JSON.stringify(id)};</script>`);
}


const ESBUILD_OPTS = {
  entryPoints: [SRC_JSX],
  bundle: false,
  loader: { '.jsx': 'jsx' },
  jsx: 'transform',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  target: 'es2020',
  minify: true,
  legalComments: 'none',
  write: false,
};

async function compile() {
  const result = await build(ESBUILD_OPTS);
  return result.outputFiles[0].text;
}

function assemble(compiledJs) {
  if (!existsSync(TEMPLATE)) {
    throw new Error(
      `Falta ${TEMPLATE}. Crea index.template.html (HTML con un placeholder ` +
      `<!--APP_BUNDLE--> donde quieres que se inyecte el JS compilado).`
    );
  }
  const tpl = readFileSync(TEMPLATE, 'utf8');
  if (!tpl.includes('<!--APP_BUNDLE-->')) {
    throw new Error('index.template.html debe contener <!--APP_BUNDLE--> como marcador de inyección.');
  }
  const banner = '/* Xocoxtly POS — bundle precompilado por esbuild. NO editar a mano; editar app.jsx y correr `npm run build`. */';
  const replacement = `<script>\n${banner}\n${compiledJs}\n</script>`;
  // CRITICAL: use a function replacement so `$$`, `$&`, etc. inside `compiledJs`
  // are NOT interpreted as String.prototype.replace special tokens. Without this,
  // any `$$` in the bundle (e.g. literal `$` before a template-literal `${...}`)
  // collapses to a single `$` and the JS becomes syntactically broken.
  return tpl.replace('<!--APP_BUNDLE-->', () => replacement);
}

async function buildOnce() {
  const t0 = Date.now();
  const js = await compile();
  const html = stamp(js, assemble(js));
  writeFileSync(OUT_HTML, html);
  const ms = Date.now() - t0;
  const kb = (Buffer.byteLength(js) / 1024).toFixed(1);
  console.log(`✔ build: ${kb} KB JS · ${ms} ms · ${OUT_HTML}`);
}

const watchMode = process.argv.includes('--watch');

if (watchMode) {
  const ctx = await context(ESBUILD_OPTS);
  await ctx.watch();
  console.log('👁  watch mode: editando app.jsx se reconstruirá automáticamente.');
  // esbuild watch only emits the JS; we also need to reassemble HTML on changes.
  // Wrap with a manual interval that rebuilds whenever the file mtime changes.
  const fs = await import('node:fs');
  let lastMtime = 0;
  setInterval(async () => {
    try {
      const stat = fs.statSync(SRC_JSX);
      if (stat.mtimeMs !== lastMtime) {
        lastMtime = stat.mtimeMs;
        await buildOnce();
      }
    } catch (e) { /* ignore */ }
  }, 500);
} else {
  await buildOnce();
}
