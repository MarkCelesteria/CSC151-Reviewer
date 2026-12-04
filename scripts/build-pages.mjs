import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

execSync('npx vite build', { stdio: 'inherit' });

const distDir = path.resolve('dist');
const docsDir = path.resolve('docs');

fs.rmSync(docsDir, { recursive: true, force: true });
fs.cpSync(distDir, docsDir, { recursive: true });
fs.rmSync(path.join(docsDir, 'assets', 'aistudio'), { recursive: true, force: true });
fs.writeFileSync(path.join(docsDir, '.nojekyll'), '');

const builtHtml = fs.readFileSync(path.join(docsDir, 'index.html'), 'utf8');
const cssMatch = builtHtml.match(/href="\.\/(assets\/[^"]+\.css)"/);
const jsMatch = builtHtml.match(/src="\.\/(assets\/[^"]+\.js)"/);

if (!jsMatch) {
  throw new Error('Could not find built JS entry in docs/index.html');
}

const cssPath = cssMatch ? cssMatch[1] : '';
const jsPath = jsMatch[1];

const bootScript = `(function () {
  var base = './docs/';
  var css = ${JSON.stringify(cssPath)};
  var js = ${JSON.stringify(jsPath)};
  if (css) {
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = base + css;
    document.head.appendChild(link);
  }
  var mod = document.createElement('script');
  mod.type = 'module';
  mod.src = base + js;
  document.body.appendChild(mod);
})();
`;

fs.writeFileSync(path.join(docsDir, 'boot.js'), bootScript);
console.log('Generated docs/boot.js for', { cssPath, jsPath });
