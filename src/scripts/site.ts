/**
 * Comportamiento común de todas las páginas de Kempao.
 * 1) Desplazamiento suave (Lenis) sincronizado con GSAP ScrollTrigger.
 * 2) Cabecera que se esconde al bajar (queda el botón del menú) y el menú en tarjeta, con el fondo inerte.
 * 3) La hora real de Bilbao en la cabecera (la promesa de la marca) y el cronómetro de «¿Línea parada?».
 * 4) Titulares que entran palabra a palabra, bloques que aparecen y texto que se enciende con el scroll.
 * 5) El símbolo del logo que se dibuja (es una ruta) y la luz que baja por el carril central.
 * 6) Botones magnéticos, botón fijo y «pausar el movimiento».
 * 7) Las ilustraciones que se animan al verse y el acordeón de fases.
 * Todo lo que se mueve solo o va atado al scroll se apaga con «reducir movimiento».
 */
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const calma = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finoPuntero = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const raiz = document.documentElement;

export const lenis = calma ? null : new Lenis({ lerp: 0.1, anchors: { offset: -80 }, stopInertiaOnNavigate: true });
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/** ¿Está el movimiento pausado por el usuario? (botón del pie, se recuerda entre páginas) */
export const pausado = () => calma || raiz.classList.contains('pausa');

function cabecera() {
  const el = document.querySelector<HTMLElement>('[data-cabecera]');
  const boton = document.querySelector<HTMLElement>('[data-menu-boton]');
  if (!el) return;
  // al bajar, la barra se esconde y el botón del menú se queda solo, como un cuadrado negro (igual que en la referencia)
  const esconder = (si: boolean) => {
    el.classList.toggle('oculta', si);
    boton?.classList.toggle('suelto', si);
  };
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (st) => {
      if (el.contains(document.activeElement) || raiz.classList.contains('menu-abierto')) return;
      const y = st.scroll();
      if (y < 200) esconder(false);
      else if (st.direction === 1) esconder(true);
      else esconder(false);
    },
  });
  el.addEventListener('focusin', () => esconder(false));
}

/** El menú: tarjeta sobre la página desenfocada. Fondo inerte, Escape y clic fuera cierran, el foco vuelve al botón. */
function menu() {
  const m = document.querySelector<HTMLElement>('[data-menu]');
  const boton = document.querySelector<HTMLButtonElement>('[data-menu-boton]');
  if (!m || !boton) return;
  const fondo = ['[data-cabecera]', '#contenido', 'footer.pie', '[data-fijo]']
    .map((sel) => document.querySelector<HTMLElement>(sel))
    .filter(Boolean) as HTMLElement[];
  const abierto = () => raiz.classList.contains('menu-abierto');
  const cerrar = (devolverFoco = true) => {
    if (!abierto()) return;
    raiz.classList.remove('menu-abierto');
    boton.setAttribute('aria-expanded', 'false');
    boton.setAttribute('aria-label', 'Abrir el menú');
    m.inert = true;
    fondo.forEach((f) => (f.inert = false));
    lenis?.start();
    if (devolverFoco) boton.focus({ preventScroll: true });
  };
  const abrir = () => {
    raiz.classList.add('menu-abierto');
    boton.setAttribute('aria-expanded', 'true');
    boton.setAttribute('aria-label', 'Cerrar el menú');
    m.inert = false;
    fondo.forEach((f) => (f.inert = true));
    lenis?.stop();
    m.querySelector<HTMLElement>('.menu__lista a')?.focus({ preventScroll: true });
  };
  boton.addEventListener('click', () => (abierto() ? cerrar() : abrir()));
  m.querySelectorAll('[data-menu-cerrar]').forEach((c) => c.addEventListener('click', () => cerrar()));
  document.addEventListener('keydown', (e) => {
    if (!abierto()) return;
    if (e.key === 'Escape') return cerrar();
    // el foco no sale del menú: del último elemento salta al botón y del botón al primero
    if (e.key === 'Tab') {
      const focos = [boton, ...Array.from(m.querySelectorAll<HTMLElement>('a, button'))].filter((x) => x.offsetParent !== null);
      const i = focos.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        focos[focos.length - 1].focus();
      } else if (!e.shiftKey && i === focos.length - 1) {
        e.preventDefault();
        focos[0].focus();
      }
    }
  });
  // un enlace a otra sección de la misma página (Servicios) cierra el menú antes de bajar
  m.querySelectorAll<HTMLAnchorElement>('a[href*="#"]').forEach((a) => a.addEventListener('click', () => cerrar(false)));
  window.addEventListener('pagehide', () => cerrar(false));
}

/** La hora de Bilbao, siempre la de Europe/Madrid aunque quien mira esté en otra zona horaria. */
function hora() {
  const relojes = document.querySelectorAll<HTMLTimeElement>('[data-hora]');
  if (!relojes.length) return;
  const fmt = new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', hour12: false });
  const iso = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit' });
  const pintar = () => {
    const ahora = new Date();
    relojes.forEach((r) => {
      r.textContent = fmt.format(ahora);
      r.dateTime = iso.format(ahora);
    });
  };
  pintar();
  // se repinta justo al cambiar de minuto
  setTimeout(
    () => {
      pintar();
      setInterval(pintar, 60_000);
    },
    60_000 - (Date.now() % 60_000) + 50,
  );
}

/** Cronómetro de «¿Línea parada?»: el tiempo real que llevas en la página. */
function cronometro() {
  const els = document.querySelectorAll<HTMLElement>('[data-cronometro]');
  if (!els.length) return;
  const inicio = performance.now();
  const dos = (n: number) => String(n).padStart(2, '0');
  // WCAG 2.2.2: lo que se actualiza solo se puede parar; con «pausar el movimiento» el cronómetro se congela
  const pintar = () => {
    if (raiz.classList.contains('pausa')) return;
    const s = Math.floor((performance.now() - inicio) / 1000);
    const txt = `${dos(Math.floor(s / 60))}:${dos(s % 60)}`;
    els.forEach((e) => (e.textContent = txt));
  };
  pintar();
  setInterval(pintar, 1000);
}

/** Parte un titular en palabras con máscara, conservando <em> y <br>. Los lectores de pantalla leen una copia entera. */
export function partir(el: HTMLElement, clase = 'p') {
  const copia = document.createElement('span');
  copia.className = 'sr-only';
  copia.textContent = (el.textContent ?? '').replace(/\s+/g, ' ').trim();
  const visual = document.createElement('span');
  visual.setAttribute('aria-hidden', 'true');
  while (el.firstChild) visual.appendChild(el.firstChild);
  el.append(copia, visual);
  let i = 0;
  const envolver = (nodo: Node) => {
    for (const h of Array.from(nodo.childNodes)) {
      if (h.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        for (const t of (h.textContent ?? '').split(/(\s+)/)) {
          if (!t) continue;
          if (/^\s+$/.test(t)) {
            frag.appendChild(document.createTextNode(' '));
            continue;
          }
          const p = document.createElement('span');
          p.className = clase;
          p.style.setProperty('--i', String(i++));
          p.textContent = t;
          if (clase === 'p') {
            const m = document.createElement('span');
            m.className = 'pm';
            m.appendChild(p);
            frag.appendChild(m);
          } else frag.appendChild(p);
        }
        h.replaceWith(frag);
      } else if (h.nodeType === Node.ELEMENT_NODE && (h as Element).tagName !== 'BR') envolver(h);
    }
  };
  envolver(visual);
  return visual;
}

function apariciones() {
  const titulares = document.querySelectorAll<HTMLElement>('[data-palabras]');
  const bloques = document.querySelectorAll<HTMLElement>('[data-revela]');
  if (calma) return;
  titulares.forEach((t) => partir(t));
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('visto');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  [...titulares, ...bloques].forEach((el) => io.observe(el));
}

/** Texto que se enciende palabra a palabra al ritmo del scroll */
function enciende() {
  if (calma) return;
  document.querySelectorAll<HTMLElement>('[data-enciende]').forEach((el) => {
    const visual = partir(el, 'pe');
    const palabras = Array.from(visual.querySelectorAll<HTMLElement>('.pe'));
    ScrollTrigger.create({
      trigger: el,
      start: 'top 82%',
      end: 'bottom 45%',
      onUpdate: (st) => {
        const n = Math.round(st.progress * palabras.length);
        palabras.forEach((p, i) => p.classList.toggle('on', i < n));
      },
    });
  });
}

/** El símbolo del logo es una ruta: su contorno se dibuja con el scroll y al llegar se rellena */
function traza() {
  document.querySelectorAll<SVGSVGElement>('svg[data-traza]').forEach((svg) => {
    const path = svg.querySelector('path');
    if (!path) return;
    if (calma) return svg.classList.add('lleno');
    path.style.strokeDashoffset = '1';
    ScrollTrigger.create({
      trigger: svg,
      start: 'top 92%',
      end: 'bottom 55%',
      scrub: 0.6,
      onUpdate: (st) => {
        path.style.strokeDashoffset = String(1 - st.progress);
        svg.classList.toggle('lleno', st.progress > 0.98);
      },
    });
  });
}

function magneticos() {
  if (calma || !finoPuntero) return;
  document.querySelectorAll<HTMLElement>('[data-magnetico]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.26}px`;
    });
    el.addEventListener('pointerleave', () => (el.style.translate = ''));
  });
}

function paralaje() {
  if (calma) return;
  document.querySelectorAll<HTMLElement>('[data-paralaje]').forEach((el) => {
    const cuanto = Number(el.dataset.paralaje || 10);
    gsap.fromTo(el, { yPercent: -cuanto / 2 }, { yPercent: cuanto / 2, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/** La luz que baja por el carril central: el avance de la página */
function luzCarril() {
  const luz = document.querySelector<HTMLElement>('[data-luz]');
  if (!luz || calma) return;
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (st) => {
      luz.style.setProperty('--avance', st.progress.toFixed(4));
      luz.classList.toggle('activa', st.scroll() > 120);
    },
  });
}

/** El botón fijo se aparta cuando ya hay un «Pedir precio» grande en pantalla (cierre y pie) */
function fijo() {
  const f = document.querySelector<HTMLElement>('[data-fijo]');
  if (!f) return;
  const tapan = document.querySelectorAll<HTMLElement>('.cierre, .pie, [data-sin-fijo]');
  const visibles = new Set<Element>();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)));
    f.classList.toggle('escondido', visibles.size > 0);
  });
  tapan.forEach((t) => io.observe(t));
}

function pausa() {
  const botones = document.querySelectorAll<HTMLButtonElement>('[data-pausa]');
  const pintar = () => botones.forEach((b) => b.setAttribute('aria-pressed', String(raiz.classList.contains('pausa'))));
  pintar();
  botones.forEach((b) =>
    b.addEventListener('click', () => {
      raiz.classList.toggle('pausa');
      pintar();
      try {
        localStorage.setItem('kmp-pausa', raiz.classList.contains('pausa') ? '1' : '0');
      } catch {}
      window.dispatchEvent(new CustomEvent('kmp:pausa', { detail: raiz.classList.contains('pausa') }));
    }),
  );
}

/** Las ilustraciones (reloj, mapa, carga, franja) se ponen en marcha cuando se ven */
function dibujos() {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle('en-marcha', e.isIntersecting)), { threshold: 0.25 });
  document.querySelectorAll('[data-dibujo]').forEach((d) => io.observe(d));
}

/** Fases: acordeón horizontal (ratón, clic, foco y flechas). Las fases cerradas quedan inertes para el lector de
 *  pantalla. En móvil las cuatro están abiertas y los botones dejan de anunciarse como desplegables. */
function fases() {
  const movil = window.matchMedia('(max-width: 860px)');
  document.querySelectorAll<HTMLElement>('[data-fases]').forEach((cont) => {
    const items = Array.from(cont.querySelectorAll<HTMLElement>('[data-fase]'));
    let activa = Math.max(0, items.findIndex((it) => it.classList.contains('abierta')));
    const pintar = () =>
      items.forEach((it, i) => {
        const abierta = i === activa;
        const b = it.querySelector('button');
        const cuerpo = it.querySelector<HTMLElement>('.fase__cuerpo');
        it.classList.toggle('abierta', abierta);
        if (movil.matches) {
          b?.removeAttribute('aria-expanded');
          if (cuerpo) cuerpo.inert = false;
        } else {
          b?.setAttribute('aria-expanded', String(abierta));
          if (cuerpo) cuerpo.inert = !abierta;
        }
      });
    const activar = (k: number) => {
      activa = k;
      pintar();
    };
    pintar();
    movil.addEventListener('change', pintar);
    items.forEach((it, i) => {
      const b = it.querySelector<HTMLButtonElement>('button');
      b?.addEventListener('click', () => activar(i));
      b?.addEventListener('focus', () => activar(i));
      if (window.matchMedia('(hover: hover)').matches) it.addEventListener('pointerenter', () => activar(i));
      b?.addEventListener('keydown', (e) => {
        const n = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
        if (!n) return;
        e.preventDefault();
        items[(i + n + items.length) % items.length].querySelector<HTMLButtonElement>('button')?.focus();
      });
    });
  });
}

function acordeones() {
  document.querySelectorAll<HTMLDetailsElement>('details[data-acordeon]').forEach((d) => {
    d.addEventListener('toggle', () => setTimeout(() => ScrollTrigger.refresh(), 520));
  });
}

// cada pieza arranca por separado: si una falla, las demás siguen funcionando
for (const f of [cabecera, menu, hora, cronometro, apariciones, enciende, traza, magneticos, paralaje, luzCarril, fijo, pausa, dibujos, fases, acordeones]) {
  try {
    f();
  } catch (e) {
    console.error(e);
  }
}
(window as Window & { __kmp?: boolean }).__kmp = true;
