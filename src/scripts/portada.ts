/**
 * Movimiento propio de la portada:
 * 1) Cabecera: la carretera en WebGL (arranca tras la carga), KEMPAO letra a letra y su salida con el scroll.
 * 2) «Lo que cambia»: el titular se desplaza en horizontal.
 * 3) Mapa: capítulo fijado; primero Bizkaia y sus vecinas, después las rutas a toda la península.
 * 4) «En ruta»: la retícula de imágenes se abre hasta que la central llena la pantalla.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { calma, pausado } from './site';
import { carretera } from './carretera';

gsap.registerPlugin(ScrollTrigger);

const movil = window.matchMedia('(max-width: 720px)');

function hero() {
  const sec = document.querySelector<HTMLElement>('.hero');
  const palabra = document.querySelector<SVGSVGElement>('[data-palabra]');
  const canvas = document.querySelector<HTMLCanvasElement>('[data-carretera]');
  if (!sec || !palabra) return;
  requestAnimationFrame(() => sec.classList.add('entra'));

  let cine: ReturnType<typeof carretera> = null;
  if (canvas) {
    const arrancar = () => {
      try {
        // el horizonte queda justo bajo la palabra: KEMPAO se apoya en él y la carretera viene hacia ti
        // en móvil la frase va debajo de la palabra y el horizonte baja con ella, para que se lea sobre el cielo
        const marca = sec.querySelector<HTMLElement>('.hero__marca') ?? palabra;
        const horizonte = () => (movil.matches ? marca : palabra).getBoundingClientRect().bottom - canvas.getBoundingClientRect().top + 6;
        cine = carretera(canvas, { quieta: calma, horizonte });
        cine?.pausar(pausado());
      } catch (e) {
        console.error(e);
      }
    };
    // el shader arranca cuando la página ya ha cargado y el hilo está libre: no compite con el primer pintado
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback;
    const luego = () => (idle ? idle(arrancar, { timeout: 1200 }) : setTimeout(arrancar, 200));
    if (document.readyState === 'complete') luego();
    else window.addEventListener('load', luego, { once: true });
    window.addEventListener('kmp:pausa', (e) => cine?.pausar((e as CustomEvent<boolean>).detail || calma));
  }

  if (calma) return;
  const letras = Array.from(palabra.querySelectorAll<SVGPathElement>('.hero__letra'));
  ScrollTrigger.create({
    trigger: sec,
    start: 'top top',
    end: 'bottom top',
    onUpdate: (st) => cine?.scroll(st.progress),
  });
  // al bajar, las letras se separan a distinta velocidad (la palabra «arranca»)
  const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom top', scrub: 0.5 } });
  letras.forEach((l, i) => tl.to(l, { yPercent: -18 - ((i * 37) % 5) * 9, ease: 'none' }, 0));
  tl.to('[data-lema]', { xPercent: -6, opacity: 0.4, ease: 'none' }, 0);
}

function horizontal() {
  document.querySelectorAll<HTMLElement>('[data-horizontal]').forEach((el) => {
    if (calma) return;
    gsap.fromTo(
      el,
      { xPercent: 6 },
      { xPercent: () => -100 * (1 - (el.parentElement!.clientWidth / el.scrollWidth)) - 6, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.4, invalidateOnRefresh: true } },
    );
  });
}

function mapa() {
  const sec = document.querySelector<HTMLElement>('[data-mapa]');
  if (!sec) return;
  const pasos = Array.from(sec.querySelectorAll<HTMLElement>('[data-paso]'));
  const poner = (k: number) => {
    sec.dataset.fase = String(k);
    pasos.forEach((p, i) => p.classList.toggle('activo', i === k));
  };
  if (calma) return poner(1);
  poner(0);
  const rutas = Array.from(sec.querySelectorAll<SVGPathElement>('[data-ruta]'));
  rutas.forEach((r) => (r.style.strokeDashoffset = '1'));
  ScrollTrigger.create({
    trigger: sec,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (st) => {
      const p = st.progress;
      poner(p < 0.42 ? 0 : 1);
      // las rutas salen de Bilbao en orden de distancia, cada una con su tramo de scroll
      const q = gsap.utils.clamp(0, 1, (p - 0.42) / 0.5);
      rutas.forEach((r, i) => {
        const a = (i / rutas.length) * 0.7;
        const local = gsap.utils.clamp(0, 1, (q - a) / 0.3);
        r.style.strokeDashoffset = String(1 - local);
      });
    },
  });
}

function enRuta() {
  const sec = document.querySelector<HTMLElement>('[data-en-ruta]');
  if (!sec) return;
  // la carretera del centro: el mismo shader, que solo arranca cuando el capítulo se acerca
  const canvas = sec.querySelector<HTMLCanvasElement>('[data-carretera-2]');
  if (canvas) {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        try {
          const cine = carretera(canvas, { quieta: calma, horizonte: () => canvas.clientHeight * 0.5 });
          cine?.scroll(0.6);
          cine?.pausar(pausado());
          window.addEventListener('kmp:pausa', (ev) => cine?.pausar((ev as CustomEvent<boolean>).detail || calma));
        } catch (err) {
          console.error(err);
        }
      },
      { rootMargin: '400px 0px' },
    );
    io.observe(canvas);
  }
  if (calma) return;
  const centro = sec.querySelector<HTMLElement>('[data-centro]');
  const resto = sec.querySelectorAll<HTMLElement>('[data-tesela]');
  const frase = sec.querySelector<HTMLElement>('[data-frase]');
  if (!centro) return;
  const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true } });
  tl.fromTo(centro, { '--abre': 0 }, { '--abre': 1, ease: 'power2.inOut', duration: 1 }, 0);
  // cada tesela sale hacia fuera desde su posición: se recalcula al redimensionar o girar el móvil
  resto.forEach((t) => {
    const dx = () => {
      const r = t.getBoundingClientRect();
      const c = sec.getBoundingClientRect();
      return (r.left + r.width / 2 - (c.left + c.width / 2)) * 0.9;
    };
    tl.to(t, { x: dx, scale: 1.25, opacity: 0, ease: 'power2.in', duration: 0.8 }, 0);
  });
  if (frase) tl.fromTo(frase, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3 }, 0.62);
}

for (const f of [hero, horizontal, mapa, enRuta]) {
  try {
    f();
  } catch (e) {
    console.error(e);
  }
}
movil.addEventListener('change', () => ScrollTrigger.refresh());
