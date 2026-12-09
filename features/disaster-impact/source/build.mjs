// Builds dist/index.html: joins the files listed in ORDER (shared scope, in this order), compiles JSX, inlines CSS.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { transformSync } from 'esbuild';
const order = readFileSync('ORDER', 'utf8').trim().split('\n');
const code = order.map((f) => `// ---- ${f}\n` + readFileSync(f, 'utf8')).join('\n');
const banner = 'const __F = Symbol.for("react.fragment"); function __h(t, p, ...c) { const props = p ? { ...p } : {}; if (c.length) props.children = c.length === 1 ? c[0] : c; return Z.jsx(t, props); }\n';
const { code: js } = transformSync(banner + code, { loader: 'jsx', jsx: 'transform', jsxFactory: '__h', jsxFragment: '__F', format: 'esm', minify: true, logLevel: 'warning' });
const css = readFileSync('src/styles.css', 'utf8') + '\n' + readFileSync('src/extra.css', 'utf8');
const html = readFileSync('shell.html', 'utf8').replace('/*CSS*/', () => css).replace('/*JS*/', () => js.replace(/<\/script/g, '<\\/script'));
mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', html);
console.log('dist/index.html', (html.length / 1024).toFixed(0), 'KB');
