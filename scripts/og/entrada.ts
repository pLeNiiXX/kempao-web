// Fotograma fijo de la carretera para la imagen de compartir (scripts/og.mjs lo empaqueta y lo fotografía).
import { carretera } from '../../src/scripts/carretera';
const canvas = document.querySelector<HTMLCanvasElement>('canvas')!;
const palabra = document.querySelector<HTMLElement>('.palabra')!;
const c = carretera(canvas, { quieta: true, horizonte: () => palabra.getBoundingClientRect().bottom + 4 });
c?.scroll(0.35);
(window as Window & { listo?: boolean }).listo = true;
