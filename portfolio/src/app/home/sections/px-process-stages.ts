import { gradAt } from '../../shared/px/px-glyphs';

/**
 * Dibujos de la tira de etapas de "Cómo trabajamos" (el svgStage del diseño,
 * web/index.html, bloque "Cómo trabajamos: tira de etapas"). Trazo blanco sólido = el equipo;
 * píxeles en degradado = la IA. Cada dibujo va en un viewBox de 200×132.
 *
 * Aquí solo se arman los datos; la plantilla los pinta como <path>, igual en el servidor y en
 * el navegador. Las clases ani-* y las variables --len y --d solo actúan mientras la tira
 * tiene .pre o .is-play (la entrada animada); sin ellas se ve el estado final.
 */
export interface StageShape {
  readonly d: string;
  readonly cls: string | null;
  readonly fill: string | null;
  readonly stroke: string | null;
  readonly sw: number | null;
  readonly dash: string | null;
  readonly op: number | null;
  /** Largo del trazo (para dibujarlo con stroke-dashoffset). */
  readonly len: number | null;
  /** Retraso de la entrada, p. ej. "0.81s". */
  readonly delay: string | null;
}

type Box = readonly [number, number, number, number];
type Pt = readonly [number, number];

const BOX: readonly Box[] = [[18, 18, 70, 38], [112, 18, 70, 38], [65, 80, 70, 34]];
const LINKS: readonly (readonly Pt[])[] = [
  [[53, 56], [53, 68], [88, 68], [88, 80]],
  [[147, 56], [147, 68], [112, 68], [112, 80]],
];
const PROD_BOX: readonly Box[] = [[20, 32, 64, 36], [116, 32, 64, 36], [68, 82, 64, 32]];

const g = (t: number): string => gradAt(Math.max(0, Math.min(1, t)));
const num = (v: number): string => String(+v.toFixed(2));
const sec = (v: number): string => `${v.toFixed(2)}s`;
const rectPath = ([x, y, w, h]: Box): string => `M${num(x)} ${num(y)}h${num(w)}v${num(h)}h${num(-w)}Z`;
const polyPath = (pts: readonly Pt[]): string => 'M' + pts.map(p => `${p[0]} ${p[1]}`).join('L');
const polyLen = (pts: readonly Pt[]): number =>
  pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);

function shape(d: string, extra: Partial<StageShape> = {}): StageShape {
  return { d, cls: null, fill: null, stroke: null, sw: null, dash: null, op: null, len: null, delay: null, ...extra };
}

/** Trazo blanco que se dibuja solo. */
function line(d: string, len: number, delay: number): StageShape {
  return shape(d, { cls: 'stg-line ani-line', len: Math.ceil(len), delay: sec(delay) });
}

/**
 * Relleno de píxeles de una caja: celdas de 4 px cada 6. Una figura por columna (el color y el
 * retraso de la entrada dependen de la columna), para no llenar el HTML de rectángulos.
 */
function pixFill([x, y, w, h]: Box, t0: number, alpha: number, animated: boolean): StageShape[] {
  const out: StageShape[] = [];
  for (let xx = x + 5; xx <= x + w - 9 + .01; xx += 6) {
    let d = '';
    for (let yy = y + 5; yy <= y + h - 9 + .01; yy += 6) d += `M${xx} ${yy}h4v4h-4Z`;
    const u = (xx - 18) / 164;
    out.push(shape(d, {
      cls: animated ? 'ani-px' : null,
      fill: g(u),
      op: alpha < 1 ? alpha : null,
      delay: animated ? sec(t0 + u * .7 + .05) : null,
    }));
  }
  return out;
}

/** Conexión entre cajas hecha de píxeles de 3 px. */
function pixLink(pts: readonly Pt[], t0: number): StageShape[] {
  const out: StageShape[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 6));
    for (let k = 0; k <= n; k++) {
      const x = a[0] + (b[0] - a[0]) * k / n, y = a[1] + (b[1] - a[1]) * k / n;
      const u = (x - 18) / 164;
      out.push(shape(`M${num(x - 1.5)} ${num(y - 1.5)}h3v3h-3Z`, { cls: 'ani-px', fill: g(u), delay: sec(t0 + u * .7) }));
    }
  }
  return out;
}

function stage(k: number): StageShape[] {
  const T = .15 + k * .66;
  const s: StageShape[] = [];
  if (k === 0) {
    // el requerimiento: una nota, todavía sin forma
    const fade = { delay: sec(T) };
    s.push(shape('M40 14h104l16 16v88H40Z', { cls: 'stg-dim ani-fade', ...fade }));
    s.push(shape('M144 14v16h16', { cls: 'stg-dim ani-fade', ...fade }));
    for (const [x, y, w] of [[54, 40, 86], [54, 54, 72], [54, 68, 90], [54, 82, 60], [54, 96, 76]]) {
      s.push(shape(rectPath([x, y, w, 5]), { cls: 'stg-txt ani-fade', ...fade }));
    }
  } else if (k === 1) {
    // arquitectura: el equipo traza la estructura
    BOX.forEach((b, i) => s.push(line(rectPath(b), 2 * (b[2] + b[3]), T + i * .12)));
    LINKS.forEach((p, i) => s.push(line(polyPath(p), polyLen(p), T + .36 + i * .1)));
  } else if (k === 2) {
    // construcción: la IA llena la estructura en píxeles
    BOX.forEach(b => s.push(shape(rectPath(b), { fill: 'none', stroke: 'rgba(244,245,247,.2)', sw: 1.5 })));
    BOX.forEach(b => s.push(...pixFill(b, T, 1, true)));
    LINKS.forEach(p => s.push(...pixLink(p, T)));
  } else if (k === 3) {
    // revisión: una persona aprueba
    BOX.forEach(b => s.push(...pixFill(b, 0, .4, false)));
    LINKS.forEach(p => s.push(shape(polyPath(p), { fill: 'none', stroke: g(.5), sw: 2, dash: '2 4', op: .6 })));
    BOX.forEach((b, i) => s.push(line(rectPath(b), 2 * (b[2] + b[3]), T + i * .08)));
    s.push(shape(rectPath([150, 93, 30, 30]), { fill: '#0F1219' }));
    s.push(line('M157 108l6 6l11-12', 26, T + .4));
  } else {
    // producción: llega a tus usuarios
    s.push(shape('M6 6h188v120H6Z', { fill: 'none', stroke: '#22D3EE', sw: 2 }));
    s.push(shape('M6 22h188', { fill: 'none', stroke: '#22D3EE', sw: 1.5, op: .7 }));
    s.push(shape(rectPath([16, 11, 64, 6]), { fill: 'rgba(34,211,238,.35)' }));
    PROD_BOX.forEach(b => {
      s.push(shape(rectPath(b), { fill: 'none', stroke: 'rgba(244,245,247,.7)', sw: 1.5 }));
      s.push(...pixFill(b, 0, .85, false));
    });
    const fade = { cls: 'ani-fade', fill: '#F4F5F7', delay: sec(T + .2) };
    for (const [x, y] of [[154, 96], [168, 96], [182, 96]]) {
      s.push(shape(rectPath([x - 3, y, 6, 6]), fade));
      s.push(shape(rectPath([x - 5, y + 8, 10, 9]), fade));
    }
  }
  return s;
}

/** Los cinco dibujos, en orden: requerimiento, arquitectura, construcción, revisión y producción. */
export function buildStages(): StageShape[][] {
  return [0, 1, 2, 3, 4].map(stage);
}
