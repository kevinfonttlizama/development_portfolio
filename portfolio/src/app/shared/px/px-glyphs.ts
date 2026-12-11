/**
 * FontTech · Píxeles: dibujos de matriz de puntos.
 *
 * GLYPHS, UI_ICONS y ART_ICONS (marcados "diseño") son copia literal de
 * fonttech-pixeles/web/index.html (L1024-1052). No cambiarlos sin cambiar el diseño.
 * Lo marcado "agregado" se dibujó en WP0 sobre la misma grilla para reemplazar Bootstrap Icons
 * (PLAN, apéndice B) y completar los dígitos.
 *
 * Cada dibujo es una lista de filas; '#' es una celda encendida y '.' una apagada.
 * Todo es puro (sin estado de módulo), así el servidor y el navegador dibujan lo mismo.
 */

export type PxRows = readonly string[];

/** Dígitos y signos de 5×7 para <app-px-num>. */
export const GLYPHS: Readonly<Record<string, PxRows>> = {
  // diseño
  '1': ['..#..', '.##..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  '2': ['.###.', '#...#', '....#', '...#.', '..#..', '.#...', '#####'],
  '3': ['####.', '....#', '....#', '.###.', '....#', '....#', '####.'],
  '4': ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'],
  '8': ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'],
  '+': ['.....', '.....', '..#..', '..#..', '#####', '..#..', '..#..'],
  '<': ['.....', '...#.', '..#..', '.#...', '..#..', '...#.', '.....'],
  'h': ['#....', '#....', '####.', '#...#', '#...#', '#...#', '#...#'],
  // agregado
  '0': ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  '5': ['#####', '#....', '####.', '....#', '....#', '....#', '####.'],
  '6': ['.###.', '#....', '#....', '####.', '#...#', '#...#', '.###.'],
  '7': ['#####', '....#', '...#.', '..#..', '..#..', '..#..', '..#..'],
  '9': ['.###.', '#...#', '#...#', '.####', '....#', '....#', '.###.'],
};

/** Íconos de interfaz de un color (currentColor) para <app-px-icon>. */
export const UI_ICONS = {
  // diseño
  cal: ['.#...#.', '#######', '#.....#', '#.#.#.#', '#.....#', '#.#.#.#', '#######'],
  down: ['..#..', '..#..', '..#..', '#.#.#', '.###.', '..#..'],
  menu: ['#######', '.......', '.......', '#######', '.......', '.......', '#######'],
  close: ['#.....#', '.#...#.', '..#.#..', '...#...', '..#.#..', '.#...#.', '#.....#'],
  mail: ['#######', '##...##', '#.#.#.#', '#..#..#', '#.....#', '#######'],
  chat: ['#######', '#.....#', '#.#.#.#', '#.....#', '#######', '.##....', '.#.....'],
  // agregado (7×7)
  'arrow-right': ['...#...', '....#..', '.....#.', '#######', '.....#.', '....#..', '...#...'],
  'arrow-left': ['...#...', '..#....', '.#.....', '#######', '.#.....', '..#....', '...#...'],
  external: ['...####', '.....##', '#...#.#', '#..#..#', '#.#....', '#......', '#####..'],
  phone: ['##.....', '##.....', '.#.....', '.##....', '..##.##', '...####', '.....##'],
  plus: ['...#...', '...#...', '...#...', '#######', '...#...', '...#...', '...#...'],
  minus: ['.......', '.......', '.......', '#######', '.......', '.......', '.......'],
  check: ['.......', '......#', '.....#.', '#...#..', '.#.#...', '..#....', '.......'],
  clock: ['.#####.', '#..#..#', '#..#..#', '#..##.#', '#.....#', '#.....#', '.#####.'],
  pin: ['..###..', '.#...#.', '#..#..#', '#.....#', '.#...#.', '..#.#..', '...#...'],
  globe: ['..###..', '.#.#.#.', '#..#..#', '#######', '#..#..#', '.#.#.#.', '..###..'],
  home: ['...#...', '..#.#..', '.#...#.', '##...##', '.#.#.#.', '.#.#.#.', '.#####.'],
  pause: ['.......', '.##.##.', '.##.##.', '.##.##.', '.##.##.', '.##.##.', '.......'],
  play: ['..#....', '..##...', '..###..', '..####.', '..###..', '..##...', '..#....'],
} as const satisfies Record<string, PxRows>;

/** Dibujos en degradado de las secciones para <app-px-art> (diseño). */
export const ART_ICONS = {
  wh: ['....#....', '..##.##..', '.#.....#.', '#########', '#.......#', '#.#####.#', '#.......#', '#.#####.#', '#.......#'],
  route: ['###......', '#.#......', '###......', '.#.......', '.#####...', '.....#...', '....###..', '....#.#..', '....###..'],
  launch: ['...#...', '..###..', '.#.#.#.', '...#...', '...#...', '#..#..#', '#.....#', '#######'],
  portal: ['#######', '#######', '#.....#', '#.###.#', '#.....#', '#######'],
  erp: ['..#....', '.######', '..#....', '.......', '....#..', '######.', '....#..'],
  agent: ['.#####.', '#.....#', '#.#.#.#', '#.....#', '.#####.', '.#.....', '#......'],
  sim: ['..#####', '.#...##', '#####.#', '#...#.#', '#...#.#', '#...##.', '#####..'],
  shield: ['#######', '#.....#', '#....##', '#...#.#', '##.#..#', '.##..#.', '..###..'],
} as const satisfies Record<string, PxRows>;

export type PxIconName = keyof typeof UI_ICONS;
export type PxArtName = keyof typeof ART_ICONS;

/* ---------------- Geometría (igual que cellsSVG del diseño) ---------------- */

/** Paso de la grilla en unidades del viewBox. */
export const PX_PITCH = 10;
/** Celda de los íconos de un color: se tocan (10.02 evita rendijas al escalar). */
export const PX_SOLID = 10.02;
/** Celda de los dibujos en degradado y los números: 86 % de relleno, se ve la grilla. */
export const PX_GAP = 8.6;

export interface PxCell { readonly c: number; readonly r: number; }

export function rowsToCells(rows: PxRows): { cells: PxCell[]; cols: number; rows: number } {
  const cells: PxCell[] = [];
  let cols = 0;
  rows.forEach((row, r) => {
    cols = Math.max(cols, row.length);
    for (let c = 0; c < row.length; c++) if (row[c] === '#') cells.push({ c, r });
  });
  return { cells, cols, rows: rows.length };
}

/** viewBox de una grilla de cols × rows con celdas de lado `s`. */
export function pxViewBox(cols: number, rows: number, s: number): string {
  const w = Math.max(0, cols - 1) * PX_PITCH + s;
  const h = Math.max(0, rows - 1) * PX_PITCH + s;
  return `0 0 ${num(w)} ${num(h)}`;
}

/** Un solo path para un ícono de un color: une las celdas seguidas de cada fila. */
export function solidPath(rows: PxRows): string {
  let d = '';
  rows.forEach((row, r) => {
    let c = 0;
    while (c < row.length) {
      if (row[c] !== '#') { c++; continue; }
      let end = c;
      while (end + 1 < row.length && row[end + 1] === '#') end++;
      const w = (end - c) * PX_PITCH + PX_SOLID;
      d += `M${c * PX_PITCH} ${r * PX_PITCH}h${num(w)}v${PX_SOLID}h-${num(w)}z`;
      c = end + 1;
    }
  });
  return d;
}

/** Cuadrado de celda con separación (dibujos y números). */
export function gapCell(c: number, r: number): string {
  return `M${c * PX_PITCH} ${r * PX_PITCH}h${PX_GAP}v${PX_GAP}h-${PX_GAP}z`;
}

/* ---------------- Degradado de marca por columna ---------------- */

const G1: readonly number[] = [0x22, 0xD3, 0xEE]; // --cyan
const G2: readonly number[] = [0x81, 0x8C, 0xF8]; // --lav
const G3: readonly number[] = [0xC0, 0x84, 0xFC]; // --lilac

const mix = (a: readonly number[], b: readonly number[], t: number): number[] =>
  a.map((v, i) => Math.round(v + (b[i] - v) * t));

/** Color del degradado en t ∈ [0, 1]: cian → lavanda (55 %) → lila. */
export function gradAt(t: number): string {
  const rgb = t < .55
    ? mix(G1, G2, Math.max(0, t) / .55)
    : mix(G2, G3, Math.min(1, (t - .55) / .45));
  return '#' + rgb.map(v => v.toString(16).padStart(2, '0')).join('');
}

export interface PxColorPath { readonly fill: string; readonly d: string; }

/**
 * Celdas con separación agrupadas por color de columna: un path por color.
 * `colorOfColumn` recibe el índice de columna y devuelve el color.
 */
export function gapPathsByColumn(cells: readonly PxCell[], colorOfColumn: (c: number) => string): PxColorPath[] {
  const byFill = new Map<string, string>();
  for (const { c, r } of cells) {
    const fill = colorOfColumn(c);
    byFill.set(fill, (byFill.get(fill) ?? '') + gapCell(c, r));
  }
  return Array.from(byFill, ([fill, d]) => ({ fill, d }));
}

/** Texto de dígitos (GLYPHS) en celdas: una columna libre entre caracteres; lo desconocido avanza 3. */
export function textToCells(text: string): { cells: PxCell[]; cols: number } {
  const cells: PxCell[] = [];
  let x = 0;
  Array.from(text).forEach((ch, i) => {
    const g = GLYPHS[ch];
    if (!g) { x += 3; return; }
    if (i) x += 1;
    g.forEach((row, r) => {
      for (let k = 0; k < row.length; k++) if (row[k] === '#') cells.push({ c: x + k, r });
    });
    x += g[0].length;
  });
  return { cells, cols: x };
}

function num(n: number): string {
  return String(Math.round(n * 100) / 100);
}
