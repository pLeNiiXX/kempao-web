// Genera los mapas de la web a partir de los datos del IGN (es-atlas, MIT) y Natural Earth (world-atlas, ISC).
// Uso: npm run mapas  →  src/data/mapa-espana.json y src/data/mapa-bizkaia.json
//
// El mapa de España es una retícula de puntos. Cada fila se guarda como tramos horizontales («M x y H x2») que la web
// pinta con stroke-dasharray «0 paso» y remate redondo: miles de puntos en un par de kilobytes y tres <path>.
import { readFileSync, writeFileSync } from 'node:fs';
import { feature, merge } from 'topojson-client';
import { geoMercator, geoPath, geoContains } from 'd3-geo';

const leer = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url)));
const es = leer('../node_modules/es-atlas/es/provinces.json');
const mundo = leer('../node_modules/world-atlas/countries-50m.json');
const provincias = feature(es, es.objects.provinces).features;
const paises = feature(mundo, mundo.objects.countries).features;

const BIZKAIA = '48';
// Bizkaia linda con Cantabria, Burgos, Araba/Álava y Gipuzkoa
const LIMITROFES = ['39', '09', '01', '20'];
// Solo la península: Baleares, Canarias, Ceuta y Melilla no van por carretera
const FUERA = ['07', '35', '38', '51', '52', '54'];
const peninsula = provincias.filter((p) => !FUERA.includes(p.id));

// Bilbao y destinos de referencia (capitales). No son rutas regulares: son puntos del mapa a los que se puede llegar.
const BILBAO = [-2.9349, 43.263];
const DESTINOS = [
  ['Vitoria-Gasteiz', -2.6727, 42.8467],
  ['Donostia', -1.9812, 43.3183],
  ['Santander', -3.8044, 43.4623],
  ['Burgos', -3.6969, 42.3439],
  ['Pamplona', -1.6432, 42.8125],
  ['Logroño', -2.4456, 42.4627],
  ['Oviedo', -5.8448, 43.3614],
  ['León', -5.5671, 42.5987],
  ['Valladolid', -4.7245, 41.6523],
  ['Zaragoza', -0.8891, 41.6488],
  ['Madrid', -3.7038, 40.4168],
  ['Barcelona', 2.1734, 41.3851],
  ['Valencia', -0.3763, 39.4699],
  ['A Coruña', -8.4115, 43.3623],
  ['Salamanca', -5.6635, 40.9701],
  ['Sevilla', -5.9845, 37.3891],
  ['Málaga', -4.4214, 36.7213],
  ['Murcia', -1.1307, 37.9922],
];

const r1 = (v) => Math.round(v * 10) / 10;

// ───────────────────────── España en puntos
{
  const W = 1000;
  const coleccion = { type: 'FeatureCollection', features: peninsula };
  const proy = geoMercator().fitWidth(W, coleccion);
  const camino = geoPath(proy);
  const [[, y0], [, y1]] = camino.bounds(coleccion);
  const H = Math.ceil(y1 - y0 + 8);
  proy.translate([proy.translate()[0], proy.translate()[1] - y0 + 4]);

  const PASO = 11;
  const grupo = (lonlat) => {
    for (const p of peninsula) {
      if (geoContains(p, lonlat)) return p.id === BIZKAIA ? 'bizkaia' : LIMITROFES.includes(p.id) ? 'limitrofes' : 'resto';
    }
    return null;
  };
  const tramos = { resto: [], limitrofes: [], bizkaia: [] };
  let puntos = 0;
  for (let y = PASO / 2; y < H; y += PASO) {
    let actual = null;
    let inicio = 0;
    let ultimo = 0;
    const cerrar = () => {
      if (actual) tramos[actual].push(`M${r1(inicio)} ${r1(y)}H${r1(ultimo + 0.01)}`);
    };
    for (let x = PASO / 2; x < W; x += PASO) {
      const g = grupo(proy.invert([x, y]));
      if (g) puntos++;
      if (g !== actual) {
        cerrar();
        actual = g;
        inicio = x;
      }
      ultimo = x;
    }
    cerrar();
  }

  const xy = (lonlat) => proy(lonlat).map(r1);
  const bilbao = xy(BILBAO);
  const destinos = DESTINOS.map(([nombre, lon, lat]) => {
    const [x, y] = xy([lon, lat]);
    // arco suave: punto de control desplazado en perpendicular, siempre hacia el mismo lado
    const dx = x - bilbao[0];
    const dy = y - bilbao[1];
    const largo = Math.hypot(dx, dy);
    const curva = Math.min(80, largo * 0.18);
    const cx = r1(bilbao[0] + dx / 2 + (dy / largo) * curva);
    const cy = r1(bilbao[1] + dy / 2 - (dx / largo) * curva);
    return { nombre, x, y, d: `M${bilbao[0]} ${bilbao[1]}Q${cx} ${cy} ${x} ${y}`, largo: Math.round(largo) };
  });

  // Portugal y Francia como contexto, solo el contorno
  const vecinos = paises
    .filter((p) => ['Portugal', 'France'].includes(p.properties.name))
    .map((p) => camino(p))
    .join('');
  // contorno exterior de la península española (provincias fundidas), redondeado al píxel
  const contorno = camino(merge(es, es.objects.provinces.geometries.filter((g) => !FUERA.includes(g.id))));
  const entero = (d) => d.replace(/-?\d+\.\d+/g, (n) => String(Math.round(Number(n))));

  writeFileSync(
    new URL('../src/data/mapa-espana.json', import.meta.url),
    JSON.stringify({ w: W, h: H, paso: PASO, puntos, tramos: Object.fromEntries(Object.entries(tramos).map(([k, v]) => [k, v.join('')])), bilbao, destinos, vecinos: entero(vecinos), contorno: entero(contorno) }),
  );
  console.log(`mapa-espana: ${puntos} puntos, ${W}×${H}`);
}

// ───────────────────────── Bizkaia y sus limítrofes (líneas)
{
  const zona = provincias.filter((p) => p.id === BIZKAIA || LIMITROFES.includes(p.id));
  const W = 800;
  const coleccion = { type: 'FeatureCollection', features: zona };
  const proy = geoMercator().fitWidth(W - 40, coleccion);
  const camino = geoPath(proy);
  const [[x0, y0], [, y1]] = camino.bounds(coleccion);
  proy.translate([proy.translate()[0] - x0 + 20, proy.translate()[1] - y0 + 20]);
  const H = Math.ceil(y1 - y0 + 40);
  const xy = (lonlat) => proy(lonlat).map(r1);
  const trazado = (f) => camino(f).replace(/(\d+\.\d)\d+/g, '$1');
  const capitales = {
    '48': ['Bilbao', ...BILBAO],
    '01': ['Vitoria-Gasteiz', -2.6727, 42.8467],
    '20': ['Donostia', -1.9812, 43.3183],
    '39': ['Santander', -3.8044, 43.4623],
    '09': ['Burgos', -3.6969, 42.3439],
  };
  const bilbao = xy(BILBAO);
  writeFileSync(
    new URL('../src/data/mapa-bizkaia.json', import.meta.url),
    JSON.stringify({
      w: W,
      h: H,
      provincias: zona.map((p) => ({ id: p.id, nombre: p.properties.name, d: trazado(p), bizkaia: p.id === BIZKAIA })),
      capitales: Object.entries(capitales).map(([id, [nombre, lon, lat]]) => {
        const [x, y] = xy([lon, lat]);
        return { id, nombre, x, y, d: id === BIZKAIA ? '' : `M${bilbao[0]} ${bilbao[1]}L${x} ${y}` };
      }),
    }),
  );
  console.log(`mapa-bizkaia: ${W}×${H}`);
}
