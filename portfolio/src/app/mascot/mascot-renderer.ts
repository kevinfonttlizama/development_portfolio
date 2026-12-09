/**
 * Render del personaje Claude (el bichito naranjo en pixel art de Claude Code:
 * cuerpo de bloque, dos ojos cuadrados, muñones a los lados y cuatro patitas).
 * Homenaje de FontTech; el personaje es de Anthropic.
 *
 * Un solo modelo geométrico, en la misma cuadrícula del dibujo original
 * (10 × 8 celdas), dibujado en 11 estilos:
 *   pixel      el dibujo original, a saltos y sin suavizado
 *   vector     versión limpia y fluida (clásico)
 *   hd         bloques con volumen tipo voxel (alta resolución)
 *   turn3d     3D real: gira en perspectiva con luz y sombras
 *   terminal   bloques de consola con líneas de barrido y cursor
 *   gameboy    pantalla LCD retro de 4 tonos verdes
 *   neon       contornos luminosos
 *   hologram   proyección holográfica translúcida
 *   blueprint  plano técnico con cotas
 *   glitch     señal con cortes y separación RGB
 *   sketch     dibujado a lápiz
 *
 * Y con acciones (se combinan con cualquier estilo): saludar, programar,
 * bailar, tener una idea, volar con jetpack, malabares con código, dormir y
 * celebrar. Accesorios (laptop, jetpack, ampolleta) y efectos (llamas, Zzz,
 * notas, confeti, código) se dibujan según el estilo activo.
 *
 * Coordenadas: caja lógica de 100 × 100 unidades, origen en los pies
 * (x = 0 al centro, y negativo hacia arriba). 1 celda = C unidades.
 */

export type MascotStyle =
  | 'pixel' | 'vector' | 'hd' | 'turn3d' | 'terminal' | 'gameboy'
  | 'neon' | 'hologram' | 'blueprint' | 'glitch' | 'sketch';

export const MASCOT_STYLES: MascotStyle[] = [
  'pixel', 'vector', 'hd', 'turn3d', 'terminal', 'gameboy',
  'neon', 'hologram', 'blueprint', 'glitch', 'sketch'
];

export type MascotAction = 'wave' | 'code' | 'dance' | 'idea' | 'fly' | 'juggle' | 'sleep' | 'cheer';
export const MASCOT_ACTIONS: MascotAction[] = ['wave', 'code', 'dance', 'idea', 'fly', 'juggle', 'sleep', 'cheer'];

export interface MascotPose {
  /** Tiempo en segundos. */
  t: number;
  /** 0 quieto → 1 corriendo. */
  gait: number;
  /** Fase del paso (radianes). */
  phase: number;
  /** Altura del salto o del vuelo (unidades). */
  lift: number;
  /** >0 aplastado, <0 estirado. */
  squash: number;
  /** 0 ojos abiertos → 1 cerrados. */
  blink: number;
  /** Dirección de la mirada (-1…1). */
  look: number;
  lookY: number;
  /** 0…1 alegría (>0.75: ojos felices ^ ^). */
  happy: number;
  // intensidad (0…1) de cada acción
  wave: number;
  typing: number;
  dance: number;
  sleep: number;
  fly: number;
  /** Ampolleta sobre la cabeza. */
  think: number;
  /** Ampolleta encendida. */
  idea: number;
  juggle: number;
  cheer: number;
}

export interface RenderOpts {
  style: MascotStyle;
  dark: boolean;
  /** Color de fondo (para tapar lo que queda detrás en neón, boceto y plano). */
  bg: string;
  /** Fracción del canvas que ocupa la caja del personaje (1 = todo). */
  fit?: number;
  /** Altura de los pies como fracción del alto del canvas (por defecto, caja centrada). */
  footY?: number;
  /** false = sin sombra en el piso (por ejemplo, cuando vuela en el espacio). */
  shadow?: boolean;
}

const TAU = Math.PI * 2;
const BOX_W = 100;
const BOX_H = 100;
/** Espacio bajo los pies (sombra). */
const FOOT_PAD = 6;
/** Unidades por celda del dibujo original. */
const C = 8.5;

/** Alto / ancho de la caja del personaje (para dimensionar contenedores). */
export const MASCOT_ASPECT = BOX_H / BOX_W;

export const CLAUDE_ORANGE = '#e3773f';
const EYE = '#1a100c';

export function blinkAt(t: number): number {
  const c = t % 3.7;
  return c < 0.14 ? Math.sin((c / 0.14) * Math.PI) : 0;
}

export function basePose(t: number): MascotPose {
  return {
    t, gait: 0, phase: 0, lift: 0, squash: 0,
    blink: blinkAt(t),
    look: Math.sin(t * 0.7) * 0.4,
    lookY: 0,
    happy: 0.35,
    wave: 0, typing: 0, dance: 0, sleep: 0, fly: 0, think: 0, idea: 0, juggle: 0, cheer: 0
  };
}

/**
 * Aplica una acción a la pose. `k` es la intensidad (0…1, para entrar y salir
 * suave) y `lt` el tiempo desde que empezó la acción.
 */
export function applyAction(p: MascotPose, action: MascotAction, k: number, lt: number): void {
  if (k <= 0) return;
  switch (action) {
    case 'wave':
      p.wave = k;
      p.happy = Math.max(p.happy, 0.6);
      p.look *= 1 - k;
      break;
    case 'code':
      p.typing = k;
      p.lookY = 0.7 * k;
      p.look *= 1 - k;
      if ((lt % 5) > 4.2) p.happy = Math.max(p.happy, 0.9);
      break;
    case 'dance':
      p.dance = k;
      p.happy = Math.max(p.happy, 0.8 * k);
      p.look = Math.sin(lt * 3.1) * 0.5 * k;
      break;
    case 'idea': {
      const c = lt % 4.4;
      p.think = k;
      p.lookY = -0.9 * k;
      p.look = 0.3 * k;
      if (c > 1.2) {
        p.idea = k;
        p.happy = Math.max(p.happy, 0.85 * k);
        p.lookY = -0.4 * k;
      }
      break;
    }
    case 'fly':
      p.fly = k;
      p.lift = Math.max(p.lift, (11 + Math.sin(lt * 2.3) * 3) * k);
      p.happy = Math.max(p.happy, 0.6 * k);
      p.look = Math.sin(lt * 0.9) * 0.6 * k;
      break;
    case 'juggle':
      p.juggle = k;
      p.lookY = -0.7 * k;
      p.look = Math.sin(lt * 2.4) * 0.5 * k;
      break;
    case 'sleep':
      p.sleep = k;
      p.blink = Math.max(p.blink, k);
      p.look *= 1 - k;
      p.happy = Math.min(p.happy, 0.5);
      break;
    case 'cheer':
      p.cheer = k;
      p.happy = Math.max(p.happy, k);
      p.lift = Math.max(p.lift, Math.abs(Math.sin(lt * 5.2)) * 11 * k);
      break;
  }
}

/** Pose "a saltos" para los estilos retro. */
function quantize(p: MascotPose, fps: number): MascotPose {
  const step = Math.PI / 2;
  return {
    ...p,
    t: Math.floor(p.t * fps) / fps,
    phase: Math.round(p.phase / step) * step,
    blink: p.blink > 0.5 ? 1 : 0,
    look: Math.round(p.look * 2) / 2,
    lookY: Math.round(p.lookY * 2) / 2
  };
}

// ---------------------------------------------------------------------------
// Geometría
// ---------------------------------------------------------------------------

type Role =
  | 'shadow' | 'leg' | 'arm' | 'body' | 'eye' | 'eyeArc'
  | 'laptop' | 'laptopBase' | 'logo'
  | 'prop' | 'propDark' | 'bulb' | 'bulbOn' | 'bulbBase';

interface Shape {
  role: Role;
  pts: number[];
  closed: boolean;
  /** Grosor de línea (formas abiertas). */
  w: number;
  /** Opacidad propia (accesorios que aparecen con fade). */
  a: number;
}

type Pt = [number, number];

/** Puntos de referencia (ya transformados) para ubicar los efectos. */
interface Anchors {
  head: Pt;
  center: Pt;
  bulb: Pt;
  nozzles: Pt[];
  feet: Pt;
}

interface Built { shapes: Shape[]; anchors: Anchors; }

interface Box { x: number; y: number; w: number; h: number; cx: number; cy: number; }

function bbox(pts: number[]): Box {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i < pts.length; i += 2) {
    const x = pts[i], y = pts[i + 1];
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
  }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
}

function ellipsePts(cx: number, cy: number, rx: number, ry: number, n = 24): number[] {
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU;
    out.push(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry);
  }
  return out;
}

/** Rectángulo (x0,y0)-(x1,y1) con esquinas redondeadas de radio r (0 = esquinas vivas). */
function rectPts(x0: number, y0: number, x1: number, y1: number, r = 0, seg = 4): number[] {
  if (r <= 0) return [x0, y0, x1, y0, x1, y1, x0, y1];
  const w = x1 - x0, h = y1 - y0;
  const rr = Math.min(r, w / 2, h / 2);
  const out: number[] = [];
  const corners: Array<[number, number, number]> = [
    [x1 - rr, y0 + rr, -Math.PI / 2],
    [x1 - rr, y1 - rr, 0],
    [x0 + rr, y1 - rr, Math.PI / 2],
    [x0 + rr, y0 + rr, Math.PI]
  ];
  for (const [ox, oy, a0] of corners) {
    for (let i = 0; i <= seg; i++) {
      const a = a0 + (i / seg) * (Math.PI / 2);
      out.push(ox + Math.cos(a) * rr, oy + Math.sin(a) * rr);
    }
  }
  return out;
}

/** Destello de 4 puntas (logo del laptop). */
function sparklePts(cx: number, cy: number, R: number, r: number, rot: number, n = 32): number[] {
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU;
    const k = Math.pow(Math.abs(Math.cos(2 * a)), 4);
    const rad = r + (R - r) * k;
    out.push(cx + Math.cos(a + rot) * rad, cy + Math.sin(a + rot) * rad);
  }
  return out;
}

/**
 * Arma el personaje y sus accesorios. `round` redondea levemente las esquinas
 * (estilos limpios); sin él, los bloques quedan con esquinas vivas.
 * `armsOverlap`: cuánto entran los muñones en el cuerpo (evita costuras).
 */
function buildShapes(p: MascotPose, round: boolean, armsOverlap = 0.3): Built {
  const S: Shape[] = [];
  const run = p.gait;
  const beat = p.t * 6.2;
  const breathe = Math.sin(p.t * 2.4) * 0.5 * (1 - run) * (1 - p.sleep);
  let bob = -Math.abs(Math.sin(p.phase)) * 0.3 * C * run + breathe;
  bob += -Math.abs(Math.sin(beat)) * 0.35 * C * p.dance;
  bob += Math.sin(p.t * 1.4) * 0.9 * p.sleep;
  const sway = Math.sin(beat / 2) * 0.35 * C * p.dance;
  const sq = p.squash + Math.max(0, Math.cos(beat)) * 0.22 * p.dance + 0.07 * p.sleep;
  const sx = 1 + sq * 0.12;
  const sy = 1 - sq * 0.12;
  const L = p.lift;
  const R = (k: number) => (round ? k * C : 0);
  const tf = (x: number, y: number): Pt => [(x + sway) * sx, y * sy - L];

  const add = (role: Role, pts: number[], closed = true, w = 0, a = 1, fixed = false) => {
    if (!fixed) {
      for (let i = 0; i < pts.length; i += 2) {
        const [x, y] = tf(pts[i], pts[i + 1]);
        pts[i] = x;
        pts[i + 1] = y;
      }
    }
    S.push({ role, pts, closed, w, a });
  };

  // sombra en el suelo (no sube con el salto; se achica)
  const shrink = Math.max(0.4, 1 - L / 50);
  add('shadow', ellipsePts(sway * sx, 1.2, 4.7 * C * shrink, 0.45 * C * shrink), true, 0, 1, true);

  // cuatro patitas: se levantan en diagonal (0 y 2 / 1 y 3)
  const tuck = Math.min(1, L / 14) * 0.5 * C * (1 - p.fly) + 0.35 * C * p.fly;
  [-3.5, -1.5, 1.5, 3.5].forEach((lx, i) => {
    const ph = p.phase + (i % 2 ? Math.PI : 0);
    let up = Math.max(0, Math.sin(ph)) * 0.55 * C * run + tuck;
    let dx = Math.cos(ph) * 0.15 * C * run;
    if (p.dance > 0) up += Math.max(0, Math.sin(beat + (i % 2 ? Math.PI : 0))) * 0.5 * C * p.dance;
    if (p.fly > 0) dx += Math.sin(p.t * 3 + i) * 0.12 * C * p.fly;   // patitas colgando
    add('leg', rectPts((lx - 0.5) * C + dx, -2.35 * C + bob, (lx + 0.5) * C + dx, -up, R(0.12)));
  });

  // jetpack (detrás, a los costados)
  if (p.fly > 0.02) {
    for (const side of [-1, 1]) {
      const t0 = side < 0 ? -5.85 * C : 5.0 * C, t1 = side < 0 ? -5.0 * C : 5.85 * C;
      add('prop', rectPts(t0, -6.9 * C + bob, t1, -3.7 * C + bob, R(0.25)), true, 0, p.fly);
      const n0 = side < 0 ? -5.73 * C : 5.12 * C, n1 = side < 0 ? -5.12 * C : 5.73 * C;
      add('propDark', rectPts(n0, -3.7 * C + bob, n1, -3.25 * C + bob, R(0.05)), true, 0, p.fly);
    }
  }

  // muñones laterales
  let lY = 0, rY = 0, lX = 0, rX = 0;
  const swing = Math.sin(p.phase) * 0.22 * run;
  lY += swing;
  rY -= swing;
  if (p.wave > 0) {
    rY += (-1.7 + Math.sin(p.t * 13) * 0.3) * p.wave;
    rX += 0.15 * p.wave;
  }
  if (p.typing > 0) {
    const tapL = Math.sin(p.t * 20) * 0.22;
    const tapR = Math.sin(p.t * 20 + 2.1) * 0.22;
    lY += (1.7 + tapL) * p.typing;
    rY += (1.7 + tapR) * p.typing;
    lX += 1.1 * p.typing;
    rX -= 1.1 * p.typing;
  }
  if (p.dance > 0) {
    lY -= 1.3 * Math.max(0, Math.sin(beat)) * p.dance;
    rY -= 1.3 * Math.max(0, -Math.sin(beat)) * p.dance;
  }
  if (p.juggle > 0) {
    lY -= 0.9 * Math.max(0, Math.sin(p.t * 7)) * p.juggle;
    rY -= 0.9 * Math.max(0, Math.sin(p.t * 7 + Math.PI)) * p.juggle;
  }
  if (p.cheer > 0) {
    const w = Math.sin(p.t * 14) * 0.2;
    lY += (-1.8 + w) * p.cheer;
    rY += (-1.8 - w) * p.cheer;
  }
  if (p.fly > 0) { lY -= 0.5 * p.fly; rY -= 0.5 * p.fly; }
  if (p.think > 0) { lY -= 0.5 * p.think; lX += 0.3 * p.think; }
  if (p.sleep > 0) { lY += 0.25 * p.sleep; rY += 0.25 * p.sleep; }
  if (L > 0 && p.typing === 0 && p.fly === 0 && p.cheer === 0) {
    const up = Math.min(1, L / 16);
    lY -= 0.8 * up;
    rY -= 0.8 * up;
  }
  const ov = armsOverlap;
  const armL = rectPts((-5 + lX) * C, (-6 + lY) * C + bob, (-4 + ov + lX) * C, (-4 + lY) * C + bob, R(0.14));
  const armR = rectPts((4 - ov + rX) * C, (-6 + rY) * C + bob, (5 + rX) * C, (-4 + rY) * C + bob, R(0.14));

  // cuerpo
  const body = rectPts(-4 * C, -8 * C + bob, 4 * C, -2 * C + bob, R(0.16));

  // ojos
  const ex = p.look * 0.35 * C;
  const ey = p.lookY * 0.3 * C;
  const eyes: Array<{ role: Role; pts: number[]; closed: boolean; w: number }> = [];
  for (const cx of [-2.5 * C, 2.5 * C]) {
    const x = cx + ex;
    const y = -5.5 * C + bob + ey;
    if (p.happy > 0.75) {
      eyes.push({ role: 'eyeArc', pts: [x - 0.55 * C, y + 0.3 * C, x, y - 0.3 * C, x + 0.55 * C, y + 0.3 * C], closed: false, w: 0.32 * C });
    } else if (p.sleep > 0.5) {
      // durmiendo: párpado cerrado, una línea gruesa en la mitad inferior del ojo
      eyes.push({ role: 'eye', pts: rectPts(x - 0.55 * C, y + 0.05 * C, x + 0.55 * C, y + 0.5 * C, R(0.08)), closed: true, w: 0 });
    } else {
      const h = C * (1 - p.blink * 0.85);
      eyes.push({ role: 'eye', pts: rectPts(x - 0.5 * C, y - h / 2, x + 0.5 * C, y + h / 2, R(0.1)), closed: true, w: 0 });
    }
  }

  const typing = p.typing > 0.02;
  if (!typing) { add('arm', armL); add('arm', armR); }
  add('body', body);
  eyes.forEach(e => add(e.role, e.pts, e.closed, e.w));

  // ampolleta de la idea
  const bulbY = -9.95 * C + bob + Math.sin(p.t * 2) * 0.12 * C;
  if (p.think > 0.02) {
    add(p.idea > 0.5 ? 'bulbOn' : 'bulb', ellipsePts(0, bulbY, 0.95 * C, 0.95 * C, 20), true, 0, p.think);
    add('bulbBase', rectPts(-0.42 * C, bulbY + 0.8 * C, 0.42 * C, bulbY + 1.4 * C, R(0.1)), true, 0, p.think);
  }

  if (typing) {
    // laptop apoyado adelante (no salta con el personaje); los muñones teclean encima
    add('laptop', rectPts(-2.8 * C, -4.3 * C, 2.8 * C, -1.45 * C, R(0.1)), true, 0, p.typing, true);
    add('laptopBase', rectPts(-3.4 * C, -1.45 * C, 3.4 * C, -1.0 * C, R(0.08)), true, 0, p.typing, true);
    add('logo', sparklePts(0, -2.9 * C, 0.55 * C, 0.15 * C, 0.35), true, 0, p.typing, true);
    add('arm', armL);
    add('arm', armR);
  }

  const anchors: Anchors = {
    head: tf(0, -8 * C + bob),
    center: tf(0, -5 * C + bob),
    bulb: tf(0, bulbY),
    nozzles: [tf(-5.42 * C, -3.25 * C + bob), tf(5.42 * C, -3.25 * C + bob)],
    feet: tf(0, 0)
  };
  return { shapes: S, anchors };
}

// ---------------------------------------------------------------------------
// Utilidades de trazado
// ---------------------------------------------------------------------------

function linePath(ctx: CanvasRenderingContext2D, pts: number[], closed: boolean): void {
  ctx.beginPath();
  ctx.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
  if (closed) ctx.closePath();
}

/** Agrega un subcamino (sin beginPath) para construir uniones y recortes. */
function subPath(ctx: CanvasRenderingContext2D, pts: number[]): void {
  ctx.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
  ctx.closePath();
}

function hash(n: number): number {
  const s = Math.sin(n * 12.9898) * 43758.5453;
  return s - Math.floor(s);
}

function jitter(pts: number[], amp: number, seed: number): number[] {
  const out = new Array<number>(pts.length);
  for (let i = 0; i < pts.length; i++) out[i] = pts[i] + (hash(seed + i * 1.37) * 2 - 1) * amp;
  return out;
}

const RGB_CACHE = new Map<string, [number, number, number]>();
function hexRgb(hex: string): [number, number, number] {
  let v = RGB_CACHE.get(hex);
  if (!v) {
    const n = parseInt(hex.slice(1), 16);
    v = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    RGB_CACHE.set(hex, v);
  }
  return v;
}

function rgba(c: [number, number, number], k: number, a = 1): string {
  return `rgba(${Math.min(255, Math.round(c[0] * k))},${Math.min(255, Math.round(c[1] * k))},${Math.min(255, Math.round(c[2] * k))},${a})`;
}

// ---------------------------------------------------------------------------
// Paletas
// ---------------------------------------------------------------------------

const FLAT: Record<Role, string> = {
  shadow: '#000000',
  leg: CLAUDE_ORANGE,
  arm: CLAUDE_ORANGE,
  body: CLAUDE_ORANGE,
  eye: EYE,
  eyeArc: EYE,
  laptop: '#2c313b',
  laptopBase: '#4a515f',
  logo: '#f0a070',
  prop: '#a3acba',
  propDark: '#4b5260',
  bulb: '#e8ecf2',
  bulbOn: '#ffd84d',
  bulbBase: '#8f98a8'
};

/** Rol "de color" (patas y brazos son del mismo naranjo que el cuerpo). */
function baseRole(r: Role): Role {
  return r === 'leg' || r === 'arm' ? 'body' : r === 'eyeArc' ? 'eye' : r;
}

function nearestOf(r: number, g: number, b: number, roles: Role[]): Role {
  let best = roles[0], bd = Infinity;
  for (const role of roles) {
    const c = hexRgb(FLAT[role]);
    const d = (c[0] - r) ** 2 + (c[1] - g) ** 2 + (c[2] - b) ** 2;
    if (d < bd) { bd = d; best = role; }
  }
  return best;
}

interface FxLook {
  ink: string;
  tokens: string[];
  confetti: string[];
  flameOuter: string;
  flameInner: string;
  ray: string;
  glow: boolean;
  pixel: boolean;
  stroke: boolean;
  font: string;
}

// ---------------------------------------------------------------------------
// Renderer
// ---------------------------------------------------------------------------

export class MascotRenderer {
  private lo?: HTMLCanvasElement;
  private loCtx?: CanvasRenderingContext2D;

  /** Escala (px por unidad) y posición de los pies dentro de un canvas cw × ch. */
  private frame(cw: number, ch: number, o: RenderOpts): { s: number; ox: number; oy: number } {
    const s = Math.min(cw / BOX_W, ch / BOX_H) * (o.fit ?? 1);
    const ox = cw / 2;
    const oy = o.footY !== undefined
      ? ch * o.footY
      : ch - (ch - BOX_H * s) / 2 - FOOT_PAD * s;
    return { s, ox, oy };
  }

  /** Dibuja el personaje. `ctx` debe traer ya la transformación de devicePixelRatio. */
  draw(ctx: CanvasRenderingContext2D, cw: number, ch: number, pose: MascotPose, o: RenderOpts): void {
    const { s, ox, oy } = this.frame(cw, ch, o);
    let map = (x: number, y: number): Pt => [ox + x * s, oy + y * s];
    let fxPose = pose;
    let anchors: Anchors | null = null;

    switch (o.style) {
      case 'pixel':
      case 'terminal':
      case 'gameboy': {
        fxPose = quantize(pose, o.style === 'terminal' ? 10 : 8);
        anchors = o.style === 'pixel' ? this.paintPixel(ctx, s, ox, oy, pose, o)
          : o.style === 'terminal' ? this.paintTerminal(ctx, s, ox, oy, pose, o)
          : this.paintGameboy(ctx, s, ox, oy, pose, o);
        break;
      }
      case 'turn3d': {
        const r = this.paintTurn3D(ctx, s, ox, oy, pose, o);
        anchors = r.anchors;
        map = r.map;
        break;
      }
      case 'glitch':
        anchors = this.paintGlitch(ctx, s, ox, oy, pose, o);
        break;
      default: {
        const built = buildShapes(pose, o.style !== 'hd' && o.style !== 'blueprint', o.style === 'hd' ? 0.02 : 0.3);
        if (o.shadow === false) built.shapes = built.shapes.filter(sh => sh.role !== 'shadow');
        anchors = built.anchors;
        ctx.save();
        ctx.translate(ox, oy);
        ctx.scale(s, s);
        const k = ctx.getTransform().a; // px de dispositivo por unidad (para desenfoques)
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        switch (o.style) {
          case 'hd': this.paintVoxel(ctx, built.shapes, o.dark, k); break;
          case 'neon': this.paintNeon(ctx, built.shapes, o, k, pose.t); break;
          case 'hologram': this.paintHologram(ctx, built.shapes, o, k, pose.t); break;
          case 'blueprint': this.paintBlueprint(ctx, built.shapes, o, pose.t); break;
          case 'sketch': this.paintSketch(ctx, built.shapes, o, pose.t); break;
          default: this.paintFlat(ctx, built.shapes, o.dark);
        }
        ctx.restore();
      }
    }
    if (anchors) this.drawEffects(ctx, fxPose, anchors, map, s, o);
  }

  /** Estallido de partículas (al hacer clic o al cambiar de estilo). progress 0 → 1. */
  drawPoof(ctx: CanvasRenderingContext2D, cw: number, ch: number, progress: number, o: RenderOpts): void {
    if (progress < 0 || progress >= 1) return;
    const { s, ox, oy } = this.frame(cw, ch, o);
    const cx = ox;
    const cy = oy - 5 * C * s;
    const n = 12;
    const e = 1 - Math.pow(1 - progress, 3);
    const look = this.fxLook(o);
    const colors = o.style === 'gameboy' || o.style === 'blueprint' || o.style === 'hologram'
      ? look.confetti
      : o.style === 'neon'
        ? ['#ff7a3d', '#ffd9c2', '#fde047']
        : [CLAUDE_ORANGE, '#f4a77f', o.dark ? '#ffe4d6' : '#b8512f'];
    ctx.save();
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + 0.26;
      const r = (20 + e * 26) * s;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r * 0.85;
      const size = (4.5 * (1 - progress) + 0.8) * s;
      const col = colors[i % colors.length];
      ctx.globalAlpha = 1 - progress;
      ctx.fillStyle = col;
      if (look.pixel) {
        const q = Math.max(2, Math.round(size * 1.5));
        ctx.fillRect(Math.round(x - q / 2), Math.round(y - q / 2), q, q);
      } else if (look.stroke) {
        ctx.strokeStyle = look.ink;
        ctx.lineWidth = Math.max(1, 1.2 * s);
        ctx.beginPath();
        ctx.arc(x, y, size, 0, TAU);
        ctx.stroke();
      } else {
        if (look.glow) { ctx.shadowBlur = 10 * s; ctx.shadowColor = col; }
        ctx.beginPath();
        ctx.arc(x, y, size, 0, TAU);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // ---- Clásico (vector plano) ----------------------------------------------

  private paintFlat(ctx: CanvasRenderingContext2D, shapes: Shape[], dark: boolean, tint?: string): void {
    const base = ctx.globalAlpha;
    for (const sh of shapes) {
      ctx.globalAlpha = base * sh.a;
      if (sh.role === 'shadow') {
        if (tint) continue;
        ctx.fillStyle = dark ? 'rgba(0,0,0,0.45)' : 'rgba(40,20,10,0.14)';
        linePath(ctx, sh.pts, true);
        ctx.fill();
      } else if (sh.role === 'eyeArc') {
        ctx.strokeStyle = tint || FLAT.eyeArc;
        ctx.lineWidth = sh.w;
        linePath(ctx, sh.pts, false);
        ctx.stroke();
      } else {
        ctx.fillStyle = tint || FLAT[sh.role];
        linePath(ctx, sh.pts, true);
        ctx.fill();
      }
    }
    ctx.globalAlpha = base;
  }

  // ---- Alta resolución: bloques con volumen tipo voxel ------------------------

  private paintVoxel(ctx: CanvasRenderingContext2D, shapes: Shape[], dark: boolean, k: number): void {
    const d = 0.38 * C;                       // profundidad (hacia arriba a la derecha)
    // El muñón derecho tapa la cara lateral del cuerpo: se dibuja después del cuerpo.
    const arms = shapes.filter(s => s.role === 'arm');
    if (arms.length === 2 && !shapes.some(s => s.role === 'laptop')) {
      const right = bbox(arms[0].pts).cx > bbox(arms[1].pts).cx ? arms[0] : arms[1];
      shapes.splice(shapes.indexOf(right), 1);
      shapes.splice(shapes.findIndex(s => s.role === 'body') + 1, 0, right);
    }
    const palette: Partial<Record<Role, [string, string, string, string]>> = {
      // [arriba, lado, frente claro, frente oscuro]
      body: ['#f6a877', '#a8481c', '#f39258', '#d4632c'],
      arm: ['#f6a877', '#a8481c', '#f39258', '#d4632c'],
      leg: ['#f6a877', '#a8481c', '#f39258', '#d4632c'],
      laptop: ['#5b6272', '#191c23', '#454c5a', '#252932'],
      laptopBase: ['#6b7383', '#22262e', '#5c6474', '#3a404c'],
      prop: ['#d5dbe4', '#6b7384', '#bcc4d0', '#8e97a6'],
      propDark: ['#6b7384', '#2a2f38', '#565e6d', '#3b414d'],
      bulbBase: ['#c3cad5', '#5f6778', '#a9b1bf', '#7f8898']
    };

    for (const sh of shapes) {
      const b = bbox(sh.pts);
      ctx.globalAlpha = sh.a;

      if (sh.role === 'shadow') {
        const rx = b.w / 2, ry = Math.max(0.5, b.h / 2);
        ctx.save();
        ctx.translate(b.cx + d * 0.5, b.cy);
        ctx.scale(1, ry / rx);
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx * 1.1);
        g.addColorStop(0, dark ? 'rgba(0,0,0,0.65)' : 'rgba(60,25,10,0.3)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, rx * 1.1, 0, TAU);
        ctx.fill();
        ctx.restore();
        continue;
      }

      const pal = palette[sh.role];
      if (pal) {
        const x0 = b.x, y0 = b.y, x1 = b.x + b.w, y1 = b.y + b.h;
        ctx.fillStyle = pal[0];                                   // cara superior
        ctx.beginPath();
        ctx.moveTo(x0, y0); ctx.lineTo(x0 + d, y0 - d); ctx.lineTo(x1 + d, y0 - d); ctx.lineTo(x1, y0);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal[1];                                   // cara lateral derecha
        ctx.beginPath();
        ctx.moveTo(x1, y0); ctx.lineTo(x1 + d, y0 - d); ctx.lineTo(x1 + d, y1 - d); ctx.lineTo(x1, y1);
        ctx.closePath();
        ctx.fill();
        const g = ctx.createLinearGradient(x0, y0, x0 + b.w * 0.35, y1); // frente
        g.addColorStop(0, pal[2]);
        g.addColorStop(1, pal[3]);
        ctx.fillStyle = g;
        ctx.fillRect(x0, y0, b.w, b.h);
        if (sh.role === 'body' || sh.role === 'arm' || sh.role === 'leg') {
          ctx.fillStyle = 'rgba(255,240,228,0.35)';
          ctx.fillRect(x0, y0, b.w, Math.min(0.9, b.h * 0.12));
          if (sh.role === 'body') {
            const hl = ctx.createRadialGradient(x0 + b.w * 0.22, y0 + b.h * 0.2, 0, x0 + b.w * 0.22, y0 + b.h * 0.2, b.w * 0.45);
            hl.addColorStop(0, 'rgba(255,235,220,0.28)');
            hl.addColorStop(1, 'rgba(255,235,220,0)');
            ctx.fillStyle = hl;
            ctx.fillRect(x0, y0, b.w, b.h);
          }
        }
        continue;
      }

      if (sh.role === 'bulb' || sh.role === 'bulbOn') {
        const on = sh.role === 'bulbOn';
        const r = b.w / 2;
        ctx.save();
        if (on) { ctx.shadowColor = 'rgba(255,214,90,0.95)'; ctx.shadowBlur = 16 * k; }
        const g = ctx.createRadialGradient(b.cx - r * 0.35, b.cy - r * 0.35, r * 0.1, b.cx, b.cy, r);
        g.addColorStop(0, on ? '#fffbe6' : '#ffffff');
        g.addColorStop(0.55, on ? '#ffe27a' : '#e6ebf2');
        g.addColorStop(1, on ? '#f5b82e' : '#b9c1cd');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.cx, b.cy, r, 0, TAU);
        ctx.fill();
        ctx.restore();
        continue;
      }

      if (sh.role === 'eye') {
        ctx.fillStyle = '#140b08';
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.fillStyle = 'rgba(0,0,0,0.5)';
        ctx.fillRect(b.x, b.y, b.w, Math.min(b.h, 0.9));
        if (b.h > b.w * 0.6) {
          ctx.fillStyle = 'rgba(255,255,255,0.9)';
          ctx.fillRect(b.x + b.w * 0.58, b.y + b.h * 0.18, b.w * 0.24, b.h * 0.24);
        }
        continue;
      }

      if (sh.role === 'eyeArc') {
        ctx.strokeStyle = '#140b08';
        ctx.lineWidth = sh.w;
        ctx.lineCap = 'square';
        ctx.lineJoin = 'miter';
        linePath(ctx, sh.pts, false);
        ctx.stroke();
        continue;
      }

      if (sh.role === 'logo') {
        ctx.save();
        ctx.shadowColor = 'rgba(255,160,110,0.9)';
        ctx.shadowBlur = 8 * k;
        ctx.fillStyle = '#ffb48a';
        linePath(ctx, sh.pts, true);
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
  }

  // ---- 3D real: gira en perspectiva --------------------------------------------

  private paintTurn3D(ctx: CanvasRenderingContext2D, s: number, ox: number, oy: number, pose: MascotPose, o: RenderOpts):
    { anchors: Anchors; map: (x: number, y: number) => Pt } {
    const { shapes, anchors } = buildShapes(pose, false, 0);
    const ry = Math.sin(pose.t * 0.55) * 0.95;     // gira de un lado a otro
    const rx = -0.3;                               // cámara un poco desde arriba
    const sY = Math.sin(ry), cY = Math.cos(ry), sX = Math.sin(rx), cX = Math.cos(rx);
    const PIV = -5 * C;
    const D = 16 * C;

    const rot = (x: number, y: number, z: number): [number, number, number] => {
      const X = x * cY + z * sY;
      const Z = -x * sY + z * cY;
      return [X, y * cX - Z * sX, y * sX + Z * cX];
    };
    const proj = (x: number, y: number, z: number): [number, number, number] => {
      const [X, Y, Z] = rot(x, y - PIV, z);
      const f = D / (D - Z);
      return [ox + X * f * s, oy + (PIV + Y * f) * s, Z];
    };
    const lightRaw = [-0.35, -0.55, 0.75];
    const ll = Math.hypot(lightRaw[0], lightRaw[1], lightRaw[2]);
    const Lx = lightRaw[0] / ll, Ly = lightRaw[1] / ll, Lz = lightRaw[2] / ll;

    const ZR: Partial<Record<Role, [number, number]>> = {
      body: [-1.6 * C, 1.6 * C], arm: [-1.0 * C, 1.0 * C], leg: [-0.55 * C, 0.55 * C],
      eye: [1.6 * C, 1.74 * C], laptop: [2.3 * C, 2.55 * C], laptopBase: [1.7 * C, 3.3 * C],
      prop: [-1.4 * C, 0.1 * C], propDark: [-1.25 * C, -0.05 * C], bulbBase: [-0.42 * C, 0.42 * C]
    };
    const BASE: Partial<Record<Role, [number, number, number]>> = {
      body: hexRgb(CLAUDE_ORANGE), arm: hexRgb(CLAUDE_ORANGE), leg: hexRgb(CLAUDE_ORANGE),
      eye: [26, 16, 12], laptop: [52, 58, 70], laptopBase: [80, 88, 103],
      prop: [170, 178, 192], propDark: [75, 82, 96], bulbBase: [143, 152, 168]
    };
    // caras de una caja: índices de esquinas (bit0 = x1, bit1 = y1, bit2 = z1) y normal
    const FACES: Array<[number[], [number, number, number]]> = [
      [[4, 5, 7, 6], [0, 0, 1]], [[1, 0, 2, 3], [0, 0, -1]],
      [[0, 4, 6, 2], [-1, 0, 0]], [[5, 1, 3, 7], [1, 0, 0]],
      [[0, 1, 5, 4], [0, -1, 0]], [[6, 7, 3, 2], [0, 1, 0]]
    ];

    const items: Array<{ z: number; draw: () => void }> = [];

    for (const sh of shapes) {
      if (sh.role === 'shadow' || sh.role === 'logo') continue;
      const alpha = sh.a;
      const zr = ZR[sh.role];
      const base = BASE[sh.role];
      if (zr && base) {
        const b = bbox(sh.pts);
        const x0 = b.x, x1 = b.x + b.w, y0 = b.y, y1 = b.y + b.h;
        const corners = [0, 1, 2, 3, 4, 5, 6, 7].map(i =>
          proj(i & 1 ? x1 : x0, i & 2 ? y1 : y0, i & 4 ? zr[1] : zr[0]));
        for (const [idx, n] of FACES) {
          const [nx, ny, nz] = rot(n[0], n[1], n[2]);
          if (nz <= 0.02) continue;                    // cara de espaldas
          const z = idx.reduce((acc, i) => acc + corners[i][2], 0) / 4;
          const lum = sh.role === 'eye' ? 0.95 : 0.6 + 0.45 * Math.max(0, nx * Lx + ny * Ly + nz * Lz) + (n[1] < 0 ? 0.08 : 0);
          const fill = rgba(base, lum, alpha);
          items.push({ z, draw: () => {
            ctx.fillStyle = fill;
            ctx.beginPath();
            ctx.moveTo(corners[idx[0]][0], corners[idx[0]][1]);
            for (let j = 1; j < 4; j++) ctx.lineTo(corners[idx[j]][0], corners[idx[j]][1]);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = fill;                  // cubre las micro-rendijas entre caras
            ctx.lineWidth = 0.6;
            ctx.stroke();
          } });
        }
        continue;
      }
      if (sh.role === 'eyeArc') {
        const pts: Array<[number, number, number]> = [];
        for (let i = 0; i < sh.pts.length; i += 2) pts.push(proj(sh.pts[i], sh.pts[i + 1], 1.76 * C));
        const z = pts.reduce((acc, q) => acc + q[2], 0) / pts.length;
        items.push({ z, draw: () => {
          ctx.strokeStyle = EYE;
          ctx.lineWidth = sh.w * s;
          ctx.lineCap = 'square';
          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
          ctx.stroke();
        } });
        continue;
      }
      if (sh.role === 'bulb' || sh.role === 'bulbOn') {
        const b = bbox(sh.pts);
        const c = proj(b.cx, b.cy, 0);
        const f = D / (D - c[2]);
        const r = (b.w / 2) * f * s;
        const on = sh.role === 'bulbOn';
        items.push({ z: c[2], draw: () => {
          ctx.save();
          ctx.globalAlpha = alpha;
          if (on) { ctx.shadowColor = 'rgba(255,214,90,0.95)'; ctx.shadowBlur = 14 * s; }
          const g = ctx.createRadialGradient(c[0] - r * 0.35, c[1] - r * 0.35, r * 0.1, c[0], c[1], r);
          g.addColorStop(0, on ? '#fffbe6' : '#ffffff');
          g.addColorStop(0.55, on ? '#ffe27a' : '#e6ebf2');
          g.addColorStop(1, on ? '#f5b82e' : '#b9c1cd');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(c[0], c[1], r, 0, TAU);
          ctx.fill();
          ctx.restore();
        } });
      }
    }

    // sombra en el piso (elipse proyectada que cambia con el giro)
    ctx.save();
    const shrink = Math.max(0.4, 1 - pose.lift / 50);
    const sh0 = shapes.find(x => x.role === 'shadow');
    const scx = sh0 ? bbox(sh0.pts).cx : 0;
    ctx.fillStyle = o.dark ? 'rgba(0,0,0,0.5)' : 'rgba(40,20,10,0.16)';
    ctx.beginPath();
    for (let i = 0; i <= 28; i++) {
      const a = (i / 28) * TAU;
      const q = proj(scx + Math.cos(a) * 4.9 * C * shrink, 0.6, Math.sin(a) * 2.4 * C * shrink);
      if (i === 0) ctx.moveTo(q[0], q[1]); else ctx.lineTo(q[0], q[1]);
    }
    ctx.closePath();
    ctx.fill();

    items.sort((a, b) => a.z - b.z);
    for (const it of items) it.draw();
    ctx.restore();

    return { anchors, map: (x: number, y: number): Pt => { const q = proj(x, y, 0); return [q[0], q[1]]; } };
  }

  // ---- Neón ------------------------------------------------------------------

  private paintNeon(ctx: CanvasRenderingContext2D, shapes: Shape[], o: RenderOpts, k: number, t: number): void {
    const main = o.dark ? '#ff7a3d' : '#ea580c';
    const eye = o.dark ? '#ffe2cf' : '#9a3412';
    const lap = o.dark ? '#a78bfa' : '#7c3aed';
    const gray = o.dark ? '#94a3b8' : '#475569';
    const yellow = o.dark ? '#fde047' : '#ca8a04';
    const colorOf = (r: Role): string =>
      r === 'eye' || r === 'eyeArc' ? eye
      : r === 'laptop' || r === 'laptopBase' ? lap
      : r === 'logo' || r === 'bulb' || r === 'bulbOn' ? yellow
      : r === 'prop' || r === 'propDark' || r === 'bulbBase' ? gray
      : main;
    // parpadeo típico de tubo de neón
    const flick = (Math.sin(t * 37) * Math.sin(t * 5.3) > 0.93) ? 0.55 : 1;

    for (const sh of shapes) {
      const col = colorOf(sh.role);
      ctx.save();
      ctx.globalAlpha = sh.a;
      if (sh.role === 'shadow') {
        ctx.strokeStyle = col;
        ctx.globalAlpha = 0.25 * sh.a;
        ctx.lineWidth = 1;
        linePath(ctx, sh.pts, true);
        ctx.stroke();
        ctx.restore();
        continue;
      }
      const filled = sh.role === 'eye' || sh.role === 'logo' || sh.role === 'bulbOn';
      if (sh.closed && !filled) {
        ctx.fillStyle = o.bg;               // tapa lo que queda detrás
        linePath(ctx, sh.pts, true);
        ctx.fill();
      }
      if (o.dark) ctx.globalCompositeOperation = 'lighter';
      if (filled) {
        ctx.shadowBlur = (sh.role === 'bulbOn' ? 18 : 12) * k;
        ctx.shadowColor = col;
        ctx.fillStyle = col;
        ctx.globalAlpha = sh.a * flick;
        linePath(ctx, sh.pts, true);
        ctx.fill();
      } else {
        const lw = sh.closed ? 1.8 : Math.max(1.6, sh.w * 0.8);
        ctx.strokeStyle = col;
        ctx.globalAlpha = 0.22 * sh.a * flick;
        ctx.lineWidth = lw + 3.5;
        linePath(ctx, sh.pts, sh.closed);
        ctx.stroke();
        ctx.globalAlpha = sh.a * flick;
        ctx.shadowBlur = 12 * k;
        ctx.shadowColor = col;
        ctx.lineWidth = lw;
        linePath(ctx, sh.pts, sh.closed);
        ctx.stroke();
        if (o.dark) {
          ctx.shadowBlur = 0;
          ctx.globalAlpha = 0.55 * sh.a * flick;
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 0.55;
          linePath(ctx, sh.pts, sh.closed);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
  }

  // ---- Holograma ----------------------------------------------------------------

  private paintHologram(ctx: CanvasRenderingContext2D, shapes: Shape[], o: RenderOpts, k: number, t: number): void {
    const main = o.dark ? '#62e6ff' : '#0891b2';
    const edge = o.dark ? '#c9f7ff' : '#0e7490';
    const flick = (Math.sin(t * 29) * Math.sin(t * 6.1) > 0.9) ? 0.6 : 1;
    const solid = shapes.filter(sh => sh.role !== 'shadow' && sh.closed && sh.role !== 'eye');

    // haz del proyector desde el piso
    ctx.save();
    const beam = ctx.createLinearGradient(0, 2, 0, -10 * C);
    beam.addColorStop(0, o.dark ? 'rgba(98,230,255,0.22)' : 'rgba(8,145,178,0.16)');
    beam.addColorStop(1, 'rgba(98,230,255,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(-4.6 * C, 1.2);
    ctx.lineTo(-5.4 * C, -10 * C);
    ctx.lineTo(5.4 * C, -10 * C);
    ctx.lineTo(4.6 * C, 1.2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = main;
    ctx.globalAlpha = 0.7;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 1.2, 4.6 * C, 0.5 * C, 0, 0, TAU);
    ctx.stroke();
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = main;
    ctx.fill();
    ctx.restore();

    // copias desplazadas (aberración cromática)
    ctx.save();
    if (o.dark) ctx.globalCompositeOperation = 'lighter';
    const drawTinted = (dx: number, col: string, alpha: number) => {
      ctx.save();
      ctx.translate(dx, 0);
      ctx.globalAlpha = alpha * flick;
      this.paintFlat(ctx, solid, o.dark, col);
      ctx.restore();
    };
    drawTinted(-1.3, o.dark ? '#ff4fd8' : '#c026d3', 0.28);
    drawTinted(1.3, o.dark ? '#4ffbff' : '#0284c7', 0.28);
    drawTinted(0, main, 0.45);
    ctx.restore();

    // líneas de barrido dentro de la figura
    ctx.save();
    ctx.beginPath();
    for (const sh of solid) subPath(ctx, sh.pts);
    ctx.clip();
    ctx.fillStyle = o.dark ? 'rgba(4,20,28,0.42)' : 'rgba(255,255,255,0.5)';
    const off = (t * 9) % 2.6;
    for (let y = -12 * C + off; y < 2; y += 2.6) ctx.fillRect(-7 * C, y, 14 * C, 1.1);
    ctx.restore();

    // contornos luminosos y ojos brillantes
    ctx.save();
    ctx.strokeStyle = edge;
    ctx.lineWidth = 0.9;
    ctx.shadowColor = main;
    ctx.shadowBlur = 8 * k;
    ctx.globalAlpha = 0.95 * flick;
    for (const sh of solid) { linePath(ctx, sh.pts, true); ctx.stroke(); }
    for (const sh of shapes) {
      if (sh.role === 'eye') {
        ctx.fillStyle = o.dark ? '#ffffff' : '#083344';
        linePath(ctx, sh.pts, true);
        ctx.fill();
      } else if (sh.role === 'eyeArc') {
        ctx.lineWidth = sh.w;
        linePath(ctx, sh.pts, false);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // ---- Plano técnico ---------------------------------------------------------------

  private paintBlueprint(ctx: CanvasRenderingContext2D, shapes: Shape[], o: RenderOpts, t: number): void {
    const line = o.dark ? '#8fd3ff' : '#1d4ed8';
    const faint = o.dark ? 'rgba(143,211,255,0.2)' : 'rgba(29,78,216,0.16)';
    const blocks = shapes.filter(sh => sh.closed && sh.role !== 'shadow' && sh.role !== 'eye');

    // 1) piezas: fondo (tapa lo de atrás) + contorno
    ctx.save();
    ctx.lineWidth = 0.95;
    ctx.strokeStyle = line;
    for (const sh of blocks) {
      ctx.globalAlpha = sh.a;
      ctx.fillStyle = o.bg;
      linePath(ctx, sh.pts, true);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // 2) cuadrícula de construcción dentro de la figura
    ctx.save();
    ctx.beginPath();
    for (const sh of blocks) subPath(ctx, sh.pts);
    ctx.clip();
    ctx.strokeStyle = faint;
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    for (let x = -7 * C; x <= 7 * C; x += C / 2) { ctx.moveTo(x, -12 * C); ctx.lineTo(x, 2); }
    for (let y = -12 * C; y <= 2; y += C / 2) { ctx.moveTo(-7 * C, y); ctx.lineTo(7 * C, y); }
    ctx.stroke();
    ctx.restore();

    // 3) ojos
    ctx.save();
    ctx.fillStyle = line;
    ctx.strokeStyle = line;
    for (const sh of shapes) {
      if (sh.role === 'eye') { linePath(ctx, sh.pts, true); ctx.fill(); }
      if (sh.role === 'eyeArc') { ctx.lineWidth = sh.w * 0.7; linePath(ctx, sh.pts, false); ctx.stroke(); }
    }
    ctx.restore();

    // 4) eje de simetría y cota del ancho
    const body = shapes.find(sh => sh.role === 'body');
    if (!body) return;
    const b = bbox(body.pts);
    ctx.save();
    ctx.strokeStyle = line;
    ctx.fillStyle = line;
    ctx.lineWidth = 0.6;
    ctx.globalAlpha = 0.85;
    ctx.setLineDash([3, 1.5, 0.8, 1.5]);            // línea de eje (trazo y punto)
    ctx.lineDashOffset = -t * 6;
    ctx.beginPath();
    ctx.moveTo(b.cx, b.y - 1.2 * C);
    ctx.lineTo(b.cx, 1.6 * C);
    ctx.stroke();
    ctx.setLineDash([]);
    const yDim = 1.35 * C;
    ctx.beginPath();
    ctx.moveTo(b.x, 0.4 * C); ctx.lineTo(b.x, yDim + 0.5 * C);      // líneas de referencia
    ctx.moveTo(b.x + b.w, 0.4 * C); ctx.lineTo(b.x + b.w, yDim + 0.5 * C);
    ctx.moveTo(b.x, yDim); ctx.lineTo(b.x + b.w, yDim);             // línea de cota
    ctx.stroke();
    const arrow = (x: number, dir: number) => {
      ctx.beginPath();
      ctx.moveTo(x, yDim);
      ctx.lineTo(x + dir * 1.6, yDim - 0.9);
      ctx.lineTo(x + dir * 1.6, yDim + 0.9);
      ctx.closePath();
      ctx.fill();
    };
    arrow(b.x, 1);
    arrow(b.x + b.w, -1);
    ctx.font = `500 ${(0.95 * C).toFixed(1)}px "Geist Mono", ui-monospace, monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = o.bg;
    ctx.fillRect(b.cx - 2.3 * C, yDim - 1.05 * C, 4.6 * C, 1.0 * C);
    ctx.fillStyle = line;
    ctx.fillText('8 × 6', b.cx, yDim - 0.1 * C);
    ctx.restore();
  }

  // ---- Boceto (lápiz) ---------------------------------------------------------

  private paintSketch(ctx: CanvasRenderingContext2D, shapes: Shape[], o: RenderOpts, t: number): void {
    const ink = o.dark ? '#ececec' : '#26221f';
    const seed = Math.floor(t * 8) * 97;   // líneas "vivas": cambian ~8 veces por segundo
    const hatchOf = (r: Role): string | null => {
      switch (r) {
        case 'body': case 'arm': case 'leg': return o.dark ? 'rgba(240,135,90,0.92)' : 'rgba(222,112,60,0.95)';
        case 'logo': case 'bulbOn': return o.dark ? 'rgba(250,210,110,0.95)' : 'rgba(230,170,40,0.95)';
        case 'laptop': case 'laptopBase': case 'prop': case 'propDark': case 'bulbBase':
          return o.dark ? 'rgba(160,170,185,0.8)' : 'rgba(80,88,102,0.8)';
        default: return null;
      }
    };

    shapes.forEach((sh, si) => {
      ctx.save();
      ctx.globalAlpha = sh.a;
      ctx.strokeStyle = ink;
      ctx.fillStyle = ink;
      switch (sh.role) {
        case 'shadow': {
          const b = bbox(sh.pts);
          ctx.globalAlpha = 0.45 * sh.a;
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (let i = 0; i < 4; i++) {
            const y = b.cy - 1.5 + i * 1.2;
            const inset = Math.abs(i - 1.5) * b.w * 0.12;
            ctx.moveTo(b.x + inset + hash(seed + i) * 2, y);
            ctx.lineTo(b.x + b.w - inset - hash(seed + i + 9) * 2, y + (hash(seed + i + 3) - 0.5));
          }
          ctx.stroke();
          break;
        }
        case 'eye':
          ctx.fillStyle = EYE;                // ojos oscuros como en el original
          linePath(ctx, jitter(sh.pts, 0.35, seed + si * 31), true);
          ctx.fill();
          break;
        case 'eyeArc':
          ctx.strokeStyle = EYE;
          ctx.lineWidth = Math.max(1.3, sh.w * 0.7);
          linePath(ctx, jitter(sh.pts, 0.45, seed + si * 31), false);
          ctx.stroke();
          break;
        default: {
          // papel (tapa lo de atrás), achurado de color y contorno doble
          ctx.fillStyle = o.bg;
          linePath(ctx, sh.pts, true);
          ctx.fill();
          const hatch = hatchOf(sh.role);
          if (hatch) {
            const b = bbox(sh.pts);
            ctx.save();
            linePath(ctx, sh.pts, true);
            ctx.clip();
            ctx.strokeStyle = hatch;
            ctx.lineWidth = 1.05;
            ctx.beginPath();
            const gap = sh.role === 'logo' ? 1.6 : 3.1;
            for (let dd = -b.h; dd < b.w; dd += gap) {
              const j = (hash(seed + dd * 3.1) - 0.5) * 0.8;
              ctx.moveTo(b.x + dd + j, b.y);
              ctx.lineTo(b.x + dd + b.h + j, b.y + b.h);
            }
            ctx.stroke();
            ctx.restore();
          }
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.25;
          linePath(ctx, jitter(sh.pts, 0.75, seed + si * 31), true);
          ctx.stroke();
          ctx.globalAlpha = 0.55 * sh.a;
          ctx.lineWidth = 0.8;
          linePath(ctx, jitter(sh.pts, 1.1, seed + si * 31 + 500), true);
          ctx.stroke();
        }
      }
      ctx.restore();
    });
  }

  // ---- Glitch --------------------------------------------------------------------

  private paintGlitch(ctx: CanvasRenderingContext2D, s: number, ox: number, oy: number, pose: MascotPose, o: RenderOpts): Anchors {
    const { shapes, anchors } = buildShapes(pose, true);
    const t = pose.t;
    const burst = hash(Math.floor(t * 6) + 0.5) > 0.5;            // ráfagas de falla
    const seed = Math.floor(t * (burst ? 14 : 3));
    const split = burst ? 1.4 + hash(seed) * 2.4 : 0.8;
    const drawAt = (dx: number, tint: string | undefined, alpha: number) => {
      ctx.save();
      ctx.translate(ox + dx * s, oy);
      ctx.scale(s, s);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalAlpha = alpha;
      this.paintFlat(ctx, shapes, o.dark, tint);
      ctx.restore();
    };
    ctx.save();
    if (o.dark) ctx.globalCompositeOperation = 'lighter';
    drawAt(-split, '#ff2bd6', 0.6);
    drawAt(split, '#2bf1ff', 0.6);
    ctx.restore();
    drawAt(0, undefined, 1);

    if (burst) {
      // franjas horizontales corridas (copia de la propia imagen)
      const dpr = ctx.getTransform().a;
      const cw = ctx.canvas.width, chh = ctx.canvas.height;
      for (let i = 0; i < 3; i++) {
        const yLocal = -(1.2 + hash(seed + i * 3) * 7.5) * C;
        const hLocal = (0.3 + hash(seed + i * 5) * 0.9) * C;
        const shift = Math.round((hash(seed + i * 7) * 2 - 1) * 6 * s * dpr);
        const yDev = Math.max(0, Math.round((oy + yLocal * s) * dpr));
        const hDev = Math.min(chh - yDev, Math.max(1, Math.round(hLocal * s * dpr)));
        const xDev = Math.max(0, Math.round((ox - 55 * s) * dpr));
        const wDev = Math.min(cw - xDev, Math.round(110 * s * dpr));
        if (hDev <= 0 || wDev <= 0) continue;
        const band = ctx.getImageData(xDev, yDev, wDev, hDev);
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(xDev, yDev, wDev, hDev);
        ctx.putImageData(band, xDev + shift, yDev);
        ctx.restore();
      }
      // bloques de ruido digital
      ctx.save();
      for (let i = 0; i < 5; i++) {
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = i % 2 ? '#2bf1ff' : CLAUDE_ORANGE;
        const x = ox + (hash(seed + i * 11) * 2 - 1) * 5.5 * C * s;
        const y = oy - (hash(seed + i * 13) * 9) * C * s;
        ctx.fillRect(x, y, (0.5 + hash(seed + i) * 1.6) * C * s, 0.3 * C * s);
      }
      ctx.restore();
    }
    return anchors;
  }

  // ---- Baja resolución (pixel, terminal y LCD) ----------------------------------

  private lowRes(w: number, h: number): CanvasRenderingContext2D | undefined {
    if (!this.lo) {
      this.lo = document.createElement('canvas');
      this.loCtx = this.lo.getContext('2d', { willReadFrequently: true }) || undefined;
    }
    if (this.lo.width !== w || this.lo.height !== h) {
      this.lo.width = w;
      this.lo.height = h;
    }
    return this.loCtx;
  }

  /**
   * Dibuja el personaje en una cuadrícula chica (media celda por píxel) y
   * devuelve el rol de cada píxel (null = vacío). Así el dibujo queda
   * exactamente alineado a la cuadrícula del original.
   */
  private rasterize(pose: MascotPose, fps: number):
    { roles: Array<Role | null>; W: number; H: number; footRow: number; px: number; anchors: Anchors } | null {
    const px = C / 2;
    const W = Math.ceil(BOX_W / px);
    const H = Math.ceil(BOX_H / px);
    const footRow = Math.round((BOX_H - FOOT_PAD) / px);
    const lctx = this.lowRes(W, H);
    if (!lctx) return null;

    const q = quantize(pose, fps);
    q.lift = Math.round(q.lift / px) * px;
    // la mirada se mueve de a píxeles enteros (0.35·C = 0.7 px por unidad de look)
    q.look = Math.round(q.look * 0.7) / 0.7;
    q.lookY = Math.round(q.lookY * 0.6) / 0.6;
    lctx.setTransform(1, 0, 0, 1, 0, 0);
    lctx.clearRect(0, 0, W, H);
    lctx.setTransform(1 / px, 0, 0, 1 / px, W / 2, footRow);
    lctx.lineCap = 'square';
    lctx.lineJoin = 'miter';
    const built = buildShapes(q, false);
    const shapes = built.shapes
      .filter(sh => sh.role !== 'shadow')
      .map(sh => sh.role === 'eyeArc' ? { ...sh, w: C * 0.55 } : sh);
    this.paintFlat(lctx, shapes, true);

    // paleta: solo los colores presentes (evita grises en los bordes)
    const palette = Array.from(new Set(shapes.map(sh => baseRole(sh.role))));
    const d = lctx.getImageData(0, 0, W, H).data;
    const roles: Array<Role | null> = new Array(W * H).fill(null);
    for (let i = 0; i < W * H; i++) {
      if (d[i * 4 + 3] < 110) continue;
      roles[i] = nearestOf(d[i * 4], d[i * 4 + 1], d[i * 4 + 2], palette);
    }
    return { roles, W, H, footRow, px, anchors: built.anchors };
  }

  /** Pixel art: el dibujo original, bloques nítidos y animación a saltos. */
  private paintPixel(ctx: CanvasRenderingContext2D, s: number, ox: number, oy: number, pose: MascotPose, o: RenderOpts): Anchors | null {
    const r = this.rasterize(pose, 8);
    if (!r) return null;
    const cell = r.px * s;
    const x0 = Math.round(ox - (r.W / 2) * cell);
    const y0 = Math.round(oy - r.footRow * cell);
    const snap = (v: number) => Math.round(v);

    const shrink = Math.max(0.4, 1 - pose.lift / 50);
    const half = Math.round(8 * shrink);
    if (o.shadow !== false) {
      ctx.fillStyle = o.dark ? 'rgba(0,0,0,0.45)' : 'rgba(40,20,10,0.14)';
      ctx.fillRect(snap(x0 + (r.W / 2 - half) * cell), snap(y0 + r.footRow * cell), snap(half * 2 * cell), Math.max(2, snap(cell * 0.6)));
    }

    for (let y = 0; y < r.H; y++) {
      for (let x = 0; x < r.W; x++) {
        const role = r.roles[y * r.W + x];
        if (!role) continue;
        ctx.fillStyle = FLAT[role];
        const px0 = snap(x0 + x * cell), py0 = snap(y0 + y * cell);
        ctx.fillRect(px0, py0, snap(x0 + (x + 1) * cell) - px0, snap(y0 + (y + 1) * cell) - py0);
      }
    }
    return r.anchors;
  }

  /** LCD retro: 4 tonos verdes, borde iluminado y puntos de pantalla. */
  private paintGameboy(ctx: CanvasRenderingContext2D, s: number, ox: number, oy: number, pose: MascotPose, o: RenderOpts): Anchors | null {
    const r = this.rasterize(pose, 8);
    if (!r) return null;
    const GB = ['#0f380f', '#306230', '#8bac0f', '#9bbc0f'];
    const cell = r.px * s;
    const gap = Math.max(0.5, cell * 0.1);
    const x0 = ox - (r.W / 2) * cell;
    const y0 = oy - r.footRow * cell;

    const shrink = Math.max(0.4, 1 - pose.lift / 50);
    const half = Math.round(8 * shrink);
    ctx.fillStyle = o.dark ? 'rgba(15,56,15,0.6)' : 'rgba(15,56,15,0.25)';
    for (let x = r.W / 2 - half; x < r.W / 2 + half; x++) {
      ctx.fillRect(x0 + x * cell + gap / 2, y0 + r.footRow * cell + gap / 2, cell - gap, cell * 0.6);
    }

    for (let y = 0; y < r.H; y++) {
      for (let x = 0; x < r.W; x++) {
        const role = r.roles[y * r.W + x];
        if (!role) continue;
        let col: string;
        switch (role) {
          case 'eye': case 'laptop': case 'propDark': col = GB[0]; break;
          case 'laptopBase': case 'prop': case 'bulbBase': col = GB[1]; break;
          case 'bulbOn': col = GB[3]; break;
          case 'bulb': case 'logo': col = GB[2]; break;
          default: {
            // borde superior e izquierdo iluminados, como un sprite de la época
            const up = y > 0 ? r.roles[(y - 1) * r.W + x] : null;
            const left = x > 0 ? r.roles[y * r.W + x - 1] : null;
            col = !up || !left ? GB[2] : GB[1];
          }
        }
        ctx.fillStyle = col;
        ctx.fillRect(x0 + x * cell + gap / 2, y0 + y * cell + gap / 2, cell - gap, cell - gap);
      }
    }
    return r.anchors;
  }

  /** Terminal: bloques de consola con líneas de barrido, brillo de fósforo y cursor. */
  private paintTerminal(ctx: CanvasRenderingContext2D, s: number, ox: number, oy: number, pose: MascotPose, o: RenderOpts): Anchors | null {
    const r = this.rasterize(pose, 10);
    if (!r) return null;
    const cell = r.px * s;
    const x0 = ox - (r.W / 2) * cell;
    const y0 = oy - r.footRow * cell;
    const T: Partial<Record<Role, string>> = o.dark
      ? { body: '#ff8f4f', eye: '#241310', laptop: '#8b95a5', laptopBase: '#6b7585', logo: '#ffd166',
          prop: '#aab3c2', propDark: '#5b6474', bulb: '#e6e9ef', bulbOn: '#ffe066', bulbBase: '#8b95a5' }
      : { body: '#c2410c', eye: '#1c0f0a', laptop: '#475569', laptopBase: '#64748b', logo: '#b45309',
          prop: '#64748b', propDark: '#334155', bulb: '#94a3b8', bulbOn: '#ca8a04', bulbBase: '#64748b' };

    ctx.save();
    if (o.dark) ctx.shadowBlur = 5 * s;
    for (let y = 0; y < r.H; y++) {
      for (let x = 0; x < r.W; x++) {
        const role = r.roles[y * r.W + x];
        if (!role) continue;
        const col = T[role] || T.body || '#ff8f4f';
        ctx.fillStyle = col;
        if (o.dark) ctx.shadowColor = role === 'eye' ? 'transparent' : col;
        // cada fila deja una rendija: líneas de barrido
        ctx.fillRect(x0 + x * cell + cell * 0.04, y0 + y * cell + cell * 0.08, cell * 0.92, cell * 0.72);
      }
    }
    if (Math.floor(pose.t * 2.2) % 2 === 0) {               // cursor parpadeante
      ctx.shadowBlur = 0;
      ctx.fillStyle = T.body || '#ff8f4f';
      ctx.fillRect(x0 + (r.W / 2 + 6.5) * cell, y0 + (r.footRow - 2) * cell, cell * 1.1, cell * 2);
    }
    ctx.restore();
    return r.anchors;
  }

  // ---- Efectos de las acciones ---------------------------------------------------

  private fxLook(o: RenderOpts): FxLook {
    const d = o.dark;
    const base: FxLook = {
      ink: d ? '#f4f5f7' : '#1a1320',
      tokens: ['#38bdf8', '#a78bfa', '#34d399'],
      confetti: [CLAUDE_ORANGE, '#38bdf8', '#a78bfa', '#34d399', '#fbbf24'],
      flameOuter: '#ff7a2f',
      flameInner: '#ffd54a',
      ray: '#ffd84d',
      glow: false,
      pixel: false,
      stroke: false,
      font: '"Geist", system-ui, sans-serif'
    };
    switch (o.style) {
      case 'pixel':
        return { ...base, pixel: true, font: '"Pixelify Sans", ui-monospace, monospace' };
      case 'terminal': {
        const c = d ? '#ff8f4f' : '#c2410c';
        return { ...base, pixel: true, ink: c, tokens: [c], font: '"Geist Mono", ui-monospace, monospace' };
      }
      case 'gameboy': {
        const g = d ? '#8bac0f' : '#306230';
        return { ...base, pixel: true, ink: g, tokens: [g], confetti: ['#9bbc0f', '#8bac0f', '#306230'],
          flameOuter: '#306230', flameInner: '#9bbc0f', ray: '#9bbc0f', font: '"Pixelify Sans", ui-monospace, monospace' };
      }
      case 'neon':
        return { ...base, glow: true, ink: d ? '#ffe2cf' : '#9a3412',
          tokens: d ? ['#5eead4', '#fde047', '#f0abfc'] : ['#0f766e', '#a16207', '#a21caf'] };
      case 'hologram': {
        const h = d ? '#7ef0ff' : '#0891b2';
        return { ...base, glow: true, ink: h, tokens: [h], confetti: [h, d ? '#ff6bd8' : '#c026d3'],
          flameOuter: h, flameInner: d ? '#e0fbff' : '#67e8f9', ray: h };
      }
      case 'blueprint': {
        const b = d ? '#8fd3ff' : '#1d4ed8';
        return { ...base, stroke: true, ink: b, tokens: [b], confetti: [b], flameOuter: b, flameInner: b, ray: b,
          font: '"Geist Mono", ui-monospace, monospace' };
      }
      case 'sketch':
        return { ...base, stroke: true, ink: d ? '#ececec' : '#26221f' };
      default:
        return base;
    }
  }

  private drawEffects(ctx: CanvasRenderingContext2D, p: MascotPose, a: Anchors, map: (x: number, y: number) => Pt, s: number, o: RenderOpts): void {
    const any = p.fly + p.sleep + p.dance + p.juggle + p.cheer + p.idea;
    if (any <= 0.02) return;
    const fx = this.fxLook(o);
    const cell = (C / 2) * s;
    const snap = (v: number) => (fx.pixel ? Math.round(v / cell) * cell : v);
    const t = p.t;

    const text = (str: string, x: number, y: number, size: number, color: string, alpha: number) => {
      if (alpha <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = Math.min(1, alpha);
      ctx.font = `600 ${Math.max(6, size).toFixed(1)}px ${fx.font}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = color;
      if (fx.glow) { ctx.shadowColor = color; ctx.shadowBlur = 8 * s; }
      ctx.fillText(str, snap(x), snap(y));
      ctx.restore();
    };

    // llamas del jetpack
    if (p.fly > 0.02) {
      a.nozzles.forEach((nz, i) => {
        const [X, Y] = map(nz[0], nz[1]);
        const len = (1.5 + 0.5 * Math.sin(t * 38 + i * 2) + 0.3 * Math.sin(t * 61 + i)) * C * s * p.fly;
        this.flame(ctx, X, Y, 0.62 * C * s, len, fx, p.fly, cell);
      });
    }

    // Zzz
    if (p.sleep > 0.02) {
      for (let k = 0; k < 3; k++) {
        const prog = (t * 0.45 + k / 3) % 1;
        const [X, Y] = map(a.head[0] + (2.2 + prog * 2) * C, a.head[1] - (0.6 + prog * 2.6) * C);
        text(k % 2 ? 'z' : 'Z', X, Y, (0.8 + prog * 0.7) * C * s, fx.ink, Math.sin(prog * Math.PI) * p.sleep);
      }
    }

    // notas musicales
    if (p.dance > 0.02) {
      for (let k = 0; k < 4; k++) {
        const prog = (t * 0.6 + k / 4) % 1;
        const side = k % 2 ? 1 : -1;
        const [X, Y] = map(a.center[0] + side * (4.6 + prog * 0.6) * C, a.center[1] - (1.2 + prog * 3.4) * C);
        const col = fx.tokens[k % fx.tokens.length];
        text(k % 2 ? '♪' : '♫', X, Y, 1.3 * C * s, col, Math.sin(prog * Math.PI) * p.dance);
      }
    }

    // malabares con código
    if (p.juggle > 0.02) {
      const tokens = ['{ }', '</>', 'AI'];
      tokens.forEach((tk, k) => {
        const ang = t * 2.4 + (k * TAU) / 3;
        const x = a.head[0] + Math.cos(ang) * 3.3 * C;
        const y = a.head[1] - 1.9 * C + Math.sin(ang) * 0.9 * C;
        const [X, Y] = map(x, y);
        const depth = 0.8 + 0.2 * (Math.sin(ang) + 1) / 2;
        text(tk, X, Y, 1.0 * C * s * depth, fx.tokens[k % fx.tokens.length], p.juggle);
      });
    }

    // rayos de la idea
    if (p.think > 0.02 && p.idea > 0.02) {
      const [X, Y] = map(a.bulb[0], a.bulb[1]);
      const pulse = 0.5 + 0.5 * Math.sin(t * 6);
      ctx.save();
      ctx.globalAlpha = p.idea;
      if (!fx.pixel && !fx.stroke) {
        const g = ctx.createRadialGradient(X, Y, 0, X, Y, 2.6 * C * s);
        g.addColorStop(0, o.dark ? 'rgba(255,216,77,0.35)' : 'rgba(245,184,46,0.25)');
        g.addColorStop(1, 'rgba(255,216,77,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(X, Y, 2.6 * C * s, 0, TAU);
        ctx.fill();
      }
      ctx.strokeStyle = fx.ray;
      ctx.fillStyle = fx.ray;
      ctx.lineWidth = 0.22 * C * s;
      ctx.lineCap = fx.pixel ? 'butt' : 'round';
      if (fx.glow) { ctx.shadowColor = fx.ray; ctx.shadowBlur = 8 * s; }
      const n = fx.pixel ? 4 : 8;
      for (let i = 0; i < n; i++) {
        const ang = (i / n) * TAU + (fx.pixel ? 0 : Math.PI / 8);
        const r1 = 1.3 * C * s, r2 = (1.85 + 0.2 * pulse) * C * s;
        if (fx.pixel) {
          ctx.fillRect(snap(X + Math.cos(ang) * r1) - cell / 2, snap(Y + Math.sin(ang) * r1) - cell / 2, cell, cell);
        } else {
          ctx.beginPath();
          ctx.moveTo(X + Math.cos(ang) * r1, Y + Math.sin(ang) * r1);
          ctx.lineTo(X + Math.cos(ang) * r2, Y + Math.sin(ang) * r2);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // confeti
    if (p.cheer > 0.02) {
      ctx.save();
      for (let i = 0; i < 18; i++) {
        const prog = (t * 0.7 + hash(i + 11)) % 1;
        const x = a.center[0] + (hash(i) * 2 - 1) * 5.4 * C + Math.sin(t * 3 + i) * 0.4 * C;
        const y = a.center[1] - 6 * C + prog * 10 * C;
        const [X, Y] = map(x, y);
        ctx.globalAlpha = Math.min(1, (1 - prog) * 3) * p.cheer;
        ctx.fillStyle = fx.confetti[i % fx.confetti.length];
        if (fx.pixel) {
          ctx.fillRect(snap(X), snap(Y), cell, cell);
        } else if (fx.stroke) {
          ctx.strokeStyle = fx.confetti[i % fx.confetti.length];
          ctx.lineWidth = 0.1 * C * s;
          ctx.strokeRect(X, Y, 0.45 * C * s, 0.25 * C * s);
        } else {
          ctx.save();
          ctx.translate(X, Y);
          ctx.rotate(t * 3 + i);
          ctx.fillRect(-0.22 * C * s, -0.12 * C * s, 0.45 * C * s, 0.25 * C * s);
          ctx.restore();
        }
      }
      ctx.restore();
    }
  }

  private flame(ctx: CanvasRenderingContext2D, X: number, Y: number, wid: number, len: number, fx: FxLook, a: number, cell: number): void {
    if (len <= 0.5) return;
    ctx.save();
    ctx.globalAlpha = a;
    if (fx.pixel) {
      const x0 = Math.round((X - cell) / cell) * cell;
      const rows = Math.max(1, Math.round(len / cell));
      for (let r = 0; r < rows; r++) {
        ctx.fillStyle = r < rows - 1 ? fx.flameInner : fx.flameOuter;
        const w = r < rows / 2 ? 2 : 1;
        ctx.fillRect(x0 + (w === 1 ? cell / 2 : 0), Math.round(Y / cell) * cell + r * cell, w * cell, cell);
      }
    } else if (fx.stroke) {
      ctx.strokeStyle = fx.flameOuter;
      ctx.lineWidth = Math.max(1, wid * 0.12);
      ctx.setLineDash([wid * 0.3, wid * 0.2]);
      this.flamePath(ctx, X, Y, wid, len);
      ctx.stroke();
    } else {
      if (fx.glow) { ctx.shadowColor = fx.flameOuter; ctx.shadowBlur = wid * 1.4; }
      ctx.fillStyle = fx.flameOuter;
      this.flamePath(ctx, X, Y, wid, len);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = fx.flameInner;
      this.flamePath(ctx, X, Y, wid * 0.55, len * 0.62);
      ctx.fill();
    }
    ctx.restore();
  }

  private flamePath(ctx: CanvasRenderingContext2D, X: number, Y: number, wid: number, len: number): void {
    ctx.beginPath();
    ctx.moveTo(X - wid / 2, Y);
    ctx.quadraticCurveTo(X - wid * 0.62, Y + len * 0.55, X, Y + len);
    ctx.quadraticCurveTo(X + wid * 0.62, Y + len * 0.55, X + wid / 2, Y);
    ctx.closePath();
  }
}
