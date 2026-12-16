// Genera favicon, iconos, el logo para el schema y la imagen para compartir (1200×630).
// La imagen de compartir es un fotograma real del shader de la cabecera con KEMPAO encima.
// Uso: node scripts/og.mjs  (necesita Chrome instalado)
import sharp from 'sharp';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const L = JSON.parse(fs.readFileSync('src/data/logo.json', 'utf8'));
const ASFALTO = '#0b0b0c', SENAL = '#d9ff3d', BLANCO = '#f8f8f7';
fs.mkdirSync('public/og', { recursive: true });
fs.mkdirSync('public/marca', { recursive: true });

// favicon e iconos: el símbolo en amarillo de chaleco sobre asfalto
const S = L.simbolo;
const lado = Math.max(S.w, S.h) * 1.3;
const icono = (fondo = true) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${(S.w - lado) / 2} ${(S.h - lado) / 2} ${lado} ${lado}">${fondo ? `<rect x="${(S.w - lado) / 2}" y="${(S.h - lado) / 2}" width="${lado}" height="${lado}" rx="${lado * 0.18}" fill="${ASFALTO}"/>` : ''}<path fill="${SENAL}" fill-rule="evenodd" d="${S.d}"/></svg>`;
fs.writeFileSync('public/favicon.svg', icono());
await sharp(Buffer.from(icono())).resize(32, 32).png().toFile('public/favicon.png');
const cuadrado = icono().replace(/rx="[^"]+"/, '');
await sharp(Buffer.from(cuadrado)).resize(180, 180).png().toFile('public/apple-touch-icon.png');
for (const s of [192, 512]) await sharp(Buffer.from(cuadrado)).resize(s, s).png().toFile(`public/icon-${s}.png`);

// logo para el schema: logotipo en asfalto sobre blanco
const logoSvg = (color, ancho) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${ancho}" height="${Math.round((ancho * L.logo.h) / L.logo.w)}" viewBox="0 0 ${L.logo.w} ${L.logo.h}"><path fill="${color}" fill-rule="evenodd" d="${L.logo.d}"/></svg>`;
await sharp({ create: { width: 1200, height: 600, channels: 4, background: BLANCO } })
  .composite([{ input: Buffer.from(logoSvg(ASFALTO, 900)), gravity: 'center' }])
  .png()
  .toFile('public/marca/kempao-logo.png');

// imagen para compartir: se empaqueta el shader, se monta una página de 1200×630 (con el script en línea: Chrome
// no ejecuta módulos desde file://) y se fotografía
const tmp = mkdtempSync(join(tmpdir(), 'kmp-og-'));
execFileSync('node_modules/.bin/esbuild', ['scripts/og/entrada.ts', '--bundle', '--format=esm', `--outfile=${join(tmp, 'og.js')}`]);
const P = L.letras;
const fuente = fs.readFileSync('node_modules/@fontsource-variable/mona-sans/files/mona-sans-latin-standard-italic.woff2').toString('base64');
fs.writeFileSync(
  join(tmp, 'og.html'),
  `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:M;src:url(data:font/woff2;base64,${fuente}) format('woff2');font-weight:200 900;font-stretch:75% 125%;font-style:italic}
  html,body{margin:0;width:1200px;height:630px;background:#050506;overflow:hidden}
  canvas{position:absolute;inset:0;width:1200px;height:630px}
  .velo{position:absolute;inset:0;background:linear-gradient(to top,rgba(5,5,6,.6),transparent 40%)}
  .palabra{position:absolute;left:56px;right:56px;top:120px}
  .palabra svg{width:100%;height:auto;fill:${BLANCO}}
  .lema{position:absolute;right:56px;top:450px;font:italic 520 40px M;letter-spacing:-.02em;color:${SENAL}}
  .simbolo{position:absolute;left:56px;top:52px;width:40px}
  .simbolo svg{fill:${SENAL}}
  </style></head><body><canvas></canvas><div class="velo"></div>
  <div class="simbolo"><svg viewBox="0 0 ${S.w} ${S.h}"><path d="${S.d}"/></svg></div>
  <div class="palabra"><svg viewBox="0 0 ${P.w} ${P.h}">${P.letras.map((l) => `<path d="${l.d}"/>`).join('')}</svg></div>
  <div class="lema">Hora que damos, hora que cumplimos.</div>
  <script type="module">${fs.readFileSync(join(tmp, 'og.js'), 'utf8')}</script></body></html>`,
);
const png = join(tmp, 'og.png');
execFileSync('node', ['scripts/capturas.mjs', `file://${join(tmp, 'og.html')}`, png, '1200', '630', '--wait=1500']);
await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile('public/og/kempao.jpg');
console.log('og listo');
