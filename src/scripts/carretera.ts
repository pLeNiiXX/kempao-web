/**
 * La carretera de noche de la cabecera: un único shader a pantalla completa, sin librerías ni texturas.
 * - Asfalto en perspectiva con la línea central discontinua en amarillo de chaleco (la misma que baja por la web).
 * - Estelas de larga exposición: faros blancos de frente por la izquierda y luces de freno rojas por la derecha.
 * - Los montes de Bizkaia recortados contra el cielo, con algunas luces de pueblo.
 * La velocidad la marca el scroll. Con «reducir movimiento» o «pausa» se queda en un fotograma fijo.
 */

const VERT = `
attribute vec2 a;
void main(){ gl_Position = vec4(a, 0.0, 1.0); }
`;

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uTime;
uniform float uTravel;
uniform float uScroll;
uniform float uHz;

float hash(float n){ return fract(sin(n) * 43758.5453123); }
float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(float x){ float i = floor(x); float f = fract(x); f = f*f*(3.0-2.0*f); return mix(hash(i), hash(i+1.0), f); }
float fbm(float x){ float v = 0.0; float a = 0.5; for (int i = 0; i < 5; i++){ v += a * noise(x); x *= 2.03; a *= 0.5; } return v; }

const float CAM = 0.24;     // altura de la cámara
const float L = 0.9;       // ancho de carril
const float W = 0.032;     // medio ancho de la pintura

float linea(float x, float xl, float pw){ return clamp((W - abs(x - xl)) / pw + 0.5, 0.0, 1.0); }

float discont(float zw, float pwz, float frec, float lleno){
  float d = step(fract(zw * frec), lleno);
  // a lo lejos, cada píxel cubre varias rayas: se promedia para que no parpadee
  return mix(d, lleno, smoothstep(0.25, 1.2, pwz * frec));
}

void main(){
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float hz = uHz + uScroll * 0.03;
  vec3 col = vec3(0.012, 0.012, 0.016);

  // resplandor de ciudad en el horizonte
  float glow = exp(-abs(p.y - hz) * 22.0) * exp(-abs(p.x) * 1.2);
  col += vec3(1.0, 0.62, 0.36) * glow * 0.07 + vec3(0.85, 1.0, 0.45) * glow * 0.025;

  if (p.y < hz) {
    float d = hz - p.y;
    float z = CAM / d;
    float x = p.x * z;
    float pwx = z / uRes.y;
    float pwz = CAM / (d * d) / uRes.y;
    float zw = z + uTravel;
    float niebla = exp(-z * 0.04);
    // cerca de la cámara la pintura se apaga: abajo va el texto, y la raya no debe comerse la pantalla
    float cerca = smoothstep(0.42, 1.9, z);

    // asfalto: grano muy leve y brillo húmedo cerca de la cámara
    float asf = 0.018 + 0.012 * hash2(floor(vec2(x * 40.0, zw * 40.0)));
    col = mix(col, vec3(asf), smoothstep(0.0, 0.08, d));

    // pintura
    float pint = 0.0;
    pint += linea(x, -2.0 * L, pwx) + linea(x, 2.0 * L, pwx);
    pint += (linea(x, -L, pwx) + linea(x, L, pwx)) * discont(zw, pwz, 0.42, 0.38);
    float centro = linea(x, 0.0, pwx) * discont(zw, pwz, 0.42, 0.5);
    col += vec3(0.7) * pint * niebla * cerca * 0.7;
    col += vec3(0.85, 1.0, 0.24) * centro * niebla * cerca * 1.1;

    // estelas de luz
    vec3 luz = vec3(0.0);
    for (int i = 0; i < 4; i++) {
      float fi = float(i);
      float xc = (fi - 1.5) * L;
      bool deFrente = i < 2;
      for (int j = 0; j < 5; j++) {
        float fj = float(j);
        float fase = hash(fi * 13.1 + fj * 7.7) * 42.0;
        float zc = deFrente ? mod(fase - uTravel * 2.0, 42.0) : mod(fase - uTravel * 0.28, 42.0);
        zc += 0.6;
        float largo = deFrente ? 9.0 : 5.0;
        float t = deFrente ? (z - zc) / largo : (zc - z) / largo;
        if (t < 0.0 || t > 1.0) continue;
        float cola = exp(-t * 3.2) * smoothstep(0.0, 0.02, t + 0.02);
        for (int k = 0; k < 2; k++) {
          float xl = xc + (float(k) - 0.5) * 0.5;
          float dx = (x - xl) / pwx;
          float s = max(1.1, 0.045 / pwx);
          float nucleo = exp(-dx * dx / (2.0 * s * s));
          float halo = exp(-dx * dx / (2.0 * (s * 6.0) * (s * 6.0))) * 0.32;
          float a = (nucleo + halo) * cola;
          luz += deFrente ? vec3(1.0, 0.93, 0.8) * a : vec3(1.0, 0.16, 0.08) * a * 1.15;
        }
      }
    }
    col += luz * mix(1.0, niebla, 0.5) * 1.6;
    // reflejo húmedo de las luces sobre el asfalto
    col += luz * 0.12 * smoothstep(0.0, 0.25, d);
  } else {
    // montes recortados contra el cielo
    float monte = hz + 0.012 + 0.07 * fbm(p.x * 1.6 + 4.0) * (0.55 + 0.45 * smoothstep(-0.2, 0.9, abs(p.x)));
    if (p.y < monte) {
      col = vec3(0.028, 0.028, 0.034);
      // luces de pueblo, pocas y quietas
      vec2 c = floor(vec2(p.x * 160.0, p.y * 160.0));
      float h = hash2(c);
      if (h > 0.992 && p.y < monte - 0.006) col += vec3(1.0, 0.78, 0.5) * 0.55 * (0.6 + 0.4 * sin(uTime * 1.3 + h * 50.0));
    } else {
      float cielo = smoothstep(monte, 0.6, p.y);
      col = mix(vec3(0.04, 0.04, 0.05), vec3(0.008, 0.008, 0.012), cielo);
      vec2 c = floor((p + vec2(uTime * 0.002, 0.0)) * 220.0);
      float h = hash2(c);
      if (h > 0.9965) col += vec3(0.75) * (h - 0.9965) / 0.0035 * 0.5;
    }
    col += vec3(1.0, 0.62, 0.36) * glow * 0.07;
  }

  // viñeta, tono y grano
  col *= 1.0 - 0.42 * dot(p * vec2(0.75, 1.0), p * vec2(0.75, 1.0));
  col = 1.0 - exp(-col * 1.35);
  col += (hash2(gl_FragCoord.xy + fract(uTime) * 91.0) - 0.5) * 0.035;
  gl_FragColor = vec4(col, 1.0);
}
`;

export interface Carretera {
  scroll(p: number): void;
  pausar(si: boolean): void;
}

/** opciones.horizonte: la altura del horizonte en píxeles CSS desde arriba del lienzo (la base de la palabra KEMPAO).
 *  Se mide solo al cambiar de tamaño, no en cada fotograma. */
export function carretera(canvas: HTMLCanvasElement, opciones: { quieta: boolean; horizonte: () => number }): Carretera | null {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, depth: false, powerPreference: 'low-power', preserveDrawingBuffer: false });
  if (!gl) return null;

  type U = { res: WebGLUniformLocation | null; time: WebGLUniformLocation | null; travel: WebGLUniformLocation | null; scroll: WebGLUniformLocation | null; hz: WebGLUniformLocation | null };
  let u: U;
  const shader = (tipo: number, src: string) => {
    const sh = gl.createShader(tipo)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) ?? 'shader');
    return sh;
  };
  // programa, triángulo a pantalla completa y uniformes; se rehace si el navegador devuelve el contexto perdido
  const montar = () => {
    const prog = gl.createProgram()!;
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? 'programa');
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    u = {
      res: gl.getUniformLocation(prog, 'uRes'),
      time: gl.getUniformLocation(prog, 'uTime'),
      travel: gl.getUniformLocation(prog, 'uTravel'),
      scroll: gl.getUniformLocation(prog, 'uScroll'),
      hz: gl.getUniformLocation(prog, 'uHz'),
    };
    sucio = true;
  };

  // resolución contenida: el shader es barato, pero en móvil se pinta a menos píxeles y el navegador escala
  const movil = window.matchMedia('(max-width: 760px)');
  let sucio = true;
  let hz = 0;
  const ajustar = () => {
    const factor = Math.min(window.devicePixelRatio || 1, 1.5) * (movil.matches ? 0.55 : 0.75);
    const w = Math.max(1, Math.round(canvas.clientWidth * factor));
    const h = Math.max(1, Math.round(canvas.clientHeight * factor));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
    hz = 0.5 - opciones.horizonte() / Math.max(1, canvas.clientHeight);
    sucio = false;
  };

  let scroll = 0;
  let travel = 6.0;
  let tiempo = 3.0;
  let ultimo = performance.now();
  let visible = true;
  let parado = opciones.quieta;
  let perdido = false;
  let raf = 0;

  const pintar = () => {
    if (perdido) return;
    if (sucio) ajustar();
    gl.uniform2f(u.res, canvas.width, canvas.height);
    gl.uniform1f(u.time, tiempo);
    gl.uniform1f(u.travel, travel);
    gl.uniform1f(u.scroll, scroll);
    gl.uniform1f(u.hz, hz);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const bucle = (ahora: number) => {
    raf = 0;
    const dt = Math.min(0.05, (ahora - ultimo) / 1000);
    ultimo = ahora;
    tiempo += dt;
    travel += dt * (1.4 + scroll * 7.0);
    pintar();
    pedir();
  };
  const pedir = () => {
    if (!raf && visible && !parado && !perdido && !document.hidden) {
      ultimo = performance.now();
      raf = requestAnimationFrame(bucle);
    }
  };

  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    perdido = true;
    cancelAnimationFrame(raf);
    raf = 0;
  });
  canvas.addEventListener('webglcontextrestored', () => {
    perdido = false;
    montar();
    pintar();
    pedir();
  });
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    pedir();
  }).observe(canvas);
  document.addEventListener('visibilitychange', pedir);
  new ResizeObserver(() => {
    sucio = true;
    if (parado) pintar();
  }).observe(canvas);

  montar();
  pintar();
  canvas.classList.add('lista');
  pedir();

  return {
    scroll(p) {
      scroll = p;
      if (parado) pintar();
    },
    pausar(si) {
      parado = si || opciones.quieta;
      if (!parado) pedir();
    },
  };
}
