/*!
 * Capa navideña FontTech · navidad.js · v1.1
 * JavaScript puro: sin dependencias, sin build. Va junto a navidad.css.
 *
 * ENCENDER
 *   document.documentElement.dataset.navidad = 'nieve';      // 'neon', 'detective' o varios: 'nieve detective'
 *   FontTechNavidad.activar('neon');  FontTechNavidad.desactivar();
 *   En la URL, para probar: ?navidad=nieve  ·  ?navidad=off
 *
 * FECHAS AUTOMÁTICAS (sin año: se repiten cada temporada)
 *   <script src=".../navidad.js" defer data-tratamiento="nieve detective" data-desde="12-01" data-hasta="01-06"></script>
 *   Si el <script> no trae data-desde y data-hasta, la capa solo se enciende a mano.
 *
 * OTRAS OPCIONES (todas como data-* en el <script>, o en window.FONTTECH_NAVIDAD = {...} antes de cargarlo)
 *   data-encabezado=".site-header"   encabezado donde se posa la nieve y cuelga la guirnalda ("ninguno" = sin borde con nieve)
 *   data-logo=".brand-det"           elemento(s) del logo: nieve sobre el sombrero / gorro navideño
 *   data-logo-tipo="detective"       'detective' (símbolo Píxeles) o 'caja' (cualquier otro logo)
 *   data-simbolo="#det"              <symbol> del detective: el gorro se dibuja dentro y aparece en todas sus copias
 *   data-favicon="ruta.svg"          favicon navideño ('auto' = le dibuja un gorro al favicon actual)
 *   data-saludo="#saludo"            dónde montar el saludo de fin de año (+ data-saludo-posicion, data-saludo-variante="linea")
 *   data-saludo-movil=".hero-cta"    otro lugar para pantallas angostas (+ data-saludo-movil-posicion, data-saludo-corte="960")
 *   data-horario="..."               horario de fiestas real, si lo hay (data-horario-en en inglés). Sin este dato no se muestra nada.
 *                                    "pendiente" dibuja un espacio marcado: solo para revisar en privado, nunca en el sitio publicado
 *   data-superficies=".nav, .cta"    otros bordes superiores donde se posa la nieve
 *
 * Todo lo decorativo tiene pointer-events:none, respeta prefers-reduced-motion (cuadro fijo)
 * y se detiene cuando la pestaña queda oculta.
 * Si el sitio pone la clase nv-fuera en <html> (p. ej., cuando el hero sale de la pantalla),
 * la nieve también se detiene hasta que se quite la clase.
 * Si el sitio vuelve a dibujar su HTML (Angular al arrancar, cambios de ruta o de idioma),
 * la capa vuelve a buscar el encabezado, el logo y el lugar del saludo por su selector
 * (un solo MutationObserver para toda la capa, como mucho 4 revisiones por segundo).
 */
(function () {
  'use strict';
  var w = window, d = document, root = d.documentElement;
  if (w.FontTechNavidad) return;

  /* ---------------- configuración ---------------- */
  var script = d.currentScript;
  var ds = (script && script.dataset) || {};
  var EXTRA = w.FONTTECH_NAVIDAD || {};
  var BASE = script && script.src ? script.src.slice(0, script.src.lastIndexOf('/') + 1) : '';
  function opt(k, def) {
    var v = EXTRA[k] != null ? EXTRA[k] : (ds[k] != null && ds[k] !== '' ? ds[k] : def);
    // "ninguno" (o none / no / off) apaga una opción que trae valor por defecto, p. ej. data-encabezado="ninguno"
    return typeof v === 'string' && /^(ninguno|ninguna|none|no|off)$/i.test(v) ? '' : v;
  }
  var cfg = {
    tratamiento: opt('tratamiento', 'nieve'),
    desde: opt('desde', ''),
    hasta: opt('hasta', ''),
    encabezado: opt('encabezado', 'header'),
    logo: opt('logo', ''),
    logoTipo: opt('logoTipo', 'auto'),
    simbolo: opt('simbolo', ''),
    favicon: opt('favicon', ''),
    saludo: opt('saludo', ''),
    saludoPosicion: opt('saludoPosicion', 'beforeend'),
    saludoVariante: opt('saludoVariante', 'tarjeta'),
    saludoMovil: opt('saludoMovil', ''),
    saludoMovilPosicion: opt('saludoMovilPosicion', 'afterend'),
    saludoCorte: opt('saludoCorte', '960'),
    horario: opt('horario', ''),
    horarioEn: opt('horarioEn', ''),
    superficies: opt('superficies', ''),
    proteger: opt('proteger', 'h1,h2,h3,h4,h5,h6,p,li,dt,dd,blockquote,figcaption,label,a,button,input,select,textarea,img,video,[data-navidad-proteger]')
  };

  var NS = 'http://www.w3.org/2000/svg';
  var C = { blanco: '#F4F5F7', cian: '#22D3EE', lavanda: '#818CF8', lila: '#C084FC', rosa: '#FF4FC3', rojo: '#EF3B4F', rojoOsc: '#B92539', tinta: '#0B0D12' };
  var PAL_OSCURO = [C.blanco, C.cian, C.lavanda, C.lila];
  var PAL_CLARO = ['#7C8598', '#0891B2', '#6366F1', '#A855F7'];

  /* ---------------- utilidades ---------------- */
  function $(sel, ctx) { try { return sel ? (ctx || d).querySelector(sel) : null; } catch (e) { return null; } }
  function $$(sel, ctx) { try { return sel ? Array.prototype.slice.call((ctx || d).querySelectorAll(sel)) : []; } catch (e) { return []; } }
  function idioma() { return /^en/i.test(root.getAttribute('lang') || '') ? 'en' : 'es'; }
  var mq = w.matchMedia ? w.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var quietoForzado = null;
  function quieto() { return quietoForzado != null ? quietoForzado : !!(mq && mq.matches); }
  function fondoClaro() {
    var els = [d.body, root];
    for (var i = 0; i < els.length; i++) {
      if (!els[i]) continue;
      var m = /rgba?\(([^)]+)\)/.exec(getComputedStyle(els[i]).backgroundColor || '');
      if (!m) continue;
      var p = m[1].split(',').map(parseFloat);
      if (p.length > 3 && p[3] < 0.5) continue;
      return (0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2]) / 255 > 0.55;
    }
    return false;
  }
  function esFijo(el) {
    for (var e = el; e && e.nodeType === 1; e = e.parentElement) {
      var p = getComputedStyle(e).position;
      if (p === 'fixed' || p === 'sticky') return true;
    }
    return false;
  }
  function enVentana(fecha, desde, hasta) {
    var md = function (s) { var p = String(s || '').split(/[-\/.]/); return (+p[0]) * 100 + (+p[1]); };
    var a = md(desde), b = md(hasta), x = (fecha.getMonth() + 1) * 100 + fecha.getDate();
    if (!a || !b) return false;
    return a <= b ? (x >= a && x <= b) : (x >= a || x <= b);
  }
  function azar(a, b) { return a + Math.random() * (b - a); }
  function mismos(a, b) {
    if (a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }
  // trabajo en ratos libres del navegador (o en pasos de 16 ms donde no hay requestIdleCallback)
  function enRatoLibre(fn) { return w.requestIdleCallback ? w.requestIdleCallback(fn, { timeout: 600 }) : setTimeout(fn, 16); }
  // ¿la mutación la hizo la propia capa? (así sus cambios no disparan revisiones)
  var SEL_CAPA = '.nv-capa,.nv-saludo,.nv-gorro-esquina,canvas.nv-nieve,.nv-gorro';
  function claseDe(n) { return n.nodeType === 1 ? (n.getAttribute('class') || '') : ''; }
  function mutacionDeCapa(m) {
    var t = m.target;
    if (t && t.nodeType === 1 && t.closest && t.closest(SEL_CAPA)) return true;
    var nodos = Array.prototype.slice.call(m.addedNodes).concat(Array.prototype.slice.call(m.removedNodes));
    if (!nodos.length) return false;
    for (var i = 0; i < nodos.length; i++) if (!/(^|\s)nv-/.test(claseDe(nodos[i]))) return false;
    return true;
  }

  /* puntero compartido (mouse, lápiz o dedo); nunca se cancela el evento */
  var puntero = { x: -9999, y: -9999, mx: 0, my: 0, t: 0 };
  var oyentesPuntero = [];
  function moverPuntero(e) {
    puntero.mx = e.clientX - puntero.x; puntero.my = e.clientY - puntero.y;
    if (Math.abs(puntero.mx) > 200) { puntero.mx = 0; puntero.my = 0; }
    puntero.x = e.clientX; puntero.y = e.clientY; puntero.t = performance.now();
    for (var i = 0; i < oyentesPuntero.length; i++) oyentesPuntero[i](puntero, e);
  }
  function soltarPuntero(e) { if (!e || e.pointerType !== 'mouse') { puntero.x = puntero.y = -9999; } }
  w.addEventListener('pointermove', moverPuntero, { passive: true });
  w.addEventListener('pointerdown', moverPuntero, { passive: true });
  w.addEventListener('pointerup', soltarPuntero, { passive: true });
  w.addEventListener('pointercancel', soltarPuntero, { passive: true });
  d.addEventListener('mouseleave', function () { puntero.x = puntero.y = -9999; });

  /* ---------------- geometría del detective (viewBox 0 -4 610 700) ---------------- */
  // Borde superior de la silueta cada 4 unidades en x (ala del sombrero y copa). -1 = sin silueta.
  var PERFIL = [206, 201, 197, 194, 191, 190, 190, 181, 180, 180, 171, 170, 165, 162, 160, 155, 152, 51, 50, 50, 44, 42, 40, 40, 40, 35, 34, 33, 31, 30, 30, 30, 26, 25, 23, 22, 21, 20, 20, 20, 20, 20, 14, 13, 12, 11, 11, 10, 10, 10, 10, 10, 10, 10, 10, 4, 4, 4, 3, 3, 3, 3, 3, 2, 2, 3, 3, 3, 3, 3, 4, 4, 5, 10, 10, 10, 20, 27, -1];
  // Gorro navideño: la copa del sombrero se vuelve roja, el ala blanca hace de piel,
  // y una punta caída con pompón se deshace en píxeles como el resto del logo.
  var GORRO = {
    copa: '-20,-20 330,-20 330,44 275,45 252,52 240,68 200,92 140,110 88,126 40,140 -20,140',
    punta: [[0, 286, 338], [1, 296, 362], [2, 306, 378], [3, 300, 388], [4, 344, 394], [5, 362, 398], [6, 374, 402]],
    pompon: [[7, 378, 414], [8, 370, 422], [9, 368, 424], [10, 370, 422], [11, 378, 414]],
    migas: [[404, 34, 0], [420, 20, 0], [446, 62, 0], [482, 92, 0], [436, 84, 1], [452, 100, 1], [468, 78, 1], [432, 120, 1], [462, 114, 1]]
  };
  function perfilY(xu, conGorro) {
    var y = Infinity, i = Math.floor(xu / 4);
    if (i >= 0 && i < PERFIL.length && PERFIL[i] >= 0) y = PERFIL[i];
    if (conGorro) {
      var filas = GORRO.punta.concat(GORRO.pompon);
      for (var k = 0; k < filas.length; k++) if (xu >= filas[k][1] && xu <= filas[k][2]) y = Math.min(y, -0.6 + 10.05 * filas[k][0]);
    }
    return y;
  }
  function filaY(k) { return (-0.6 + 10.05 * k).toFixed(1); }
  // SVG del gorro, en unidades del símbolo. silD/silClip: la silueta original (para teñir solo la copa).
  function gorroSVG(silD, silClip, idClip) {
    var id = idClip || 'nv-copa';
    var s = '<defs><clipPath id="' + id + '"><polygon points="' + GORRO.copa + '"/></clipPath></defs>';
    if (silD) s += '<g clip-path="url(#' + id + ')"><path d="' + silD + '" fill="' + C.rojo + '" fill-rule="evenodd"' + (silClip ? ' clip-path="' + silClip + '"' : '') + '/></g>';
    GORRO.punta.forEach(function (f) { s += '<rect x="' + f[1] + '" y="' + filaY(f[0]) + '" width="' + (f[2] - f[1]) + '" height="11.2" fill="' + C.rojo + '"/>'; });
    GORRO.pompon.forEach(function (f) { s += '<rect x="' + f[1] + '" y="' + filaY(f[0]) + '" width="' + (f[2] - f[1]) + '" height="11.2" fill="' + C.blanco + '"/>'; });
    GORRO.migas.forEach(function (m) { s += '<rect x="' + m[0] + '" y="' + m[1] + '" width="8.6" height="8.6" fill="' + (m[2] ? C.blanco : C.rojo) + '"/>'; });
    return s;
  }
  // Gorro de píxeles para logos que no son el detective (se apoya en la esquina superior izquierda).
  var GORRO_ESQUINA = [
    '.......rr.....',
    '.....rRRRr....',
    '....rRRRRRr...',
    '...rRRRRRRRr..',
    '...rRRRRRRRRr.',
    '..rRRRRRRrrRRW',
    '..rRRRRRRr.rWW',
    '.rRRRRRRr..WWW',
    '.rRRRRRWWg..g.',
    'rRRRWWWWWWg...',
    'rWWWWWWWWWg...',
    'WWWWWWWWgg....',
    'gggggggg......'
  ];
  // R rojo, r rojo en sombra, W piel blanca, g sombra gris (separa la banda de un logo blanco).
  var COL_ESQUINA = { R: C.rojo, r: C.rojoOsc, W: C.blanco, g: '#B8BECC' };
  function spriteSVG(filas, colores, celda) {
    var s = '', h = filas.length, wd = filas[0].length;
    for (var y = 0; y < h; y++) for (var x = 0; x < wd; x++) {
      var ch = filas[y].charAt(x);
      if (colores[ch]) s += '<rect x="' + x * celda + '" y="' + y * celda + '" width="' + celda + '" height="' + celda + '" fill="' + colores[ch] + '"/>';
    }
    return '<svg xmlns="' + NS + '" shape-rendering="crispEdges" viewBox="0 0 ' + wd * celda + ' ' + h * celda + '" width="' + wd * celda + '" height="' + h * celda + '">' + s + '</svg>';
  }

  /* ======================================================================
     1 · NIEVE DE PÍXELES
     ====================================================================== */
  var PASO = 3, PUNTO = 2; // matriz de puntos: punto de 2 px y 1 px de aire
  var PATRONES = {
    p: [[0, 0]],
    c: [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]],
    x: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]],
    s: [[2, 0], [0, 1], [2, 1], [4, 1], [1, 2], [2, 2], [3, 2], [0, 3], [2, 3], [4, 3], [2, 4]],
    k: [[3, 0], [1, 1], [3, 1], [5, 1], [2, 2], [3, 2], [4, 2], [0, 3], [1, 3], [2, 3], [4, 3], [5, 3], [6, 3], [2, 4], [3, 4], [4, 4], [1, 5], [3, 5], [5, 5], [3, 6]]
  };

  // radio de la esquina superior en px (acepta px y %; nunca más que media caja, como hace el navegador)
  function radioPx(v, r) {
    var n = parseFloat(v) || 0;
    if (/%/.test(v || '')) n = n * r.width / 100;
    return Math.min(n, r.height / 2, r.width / 2);
  }
  // cuánto baja el borde redondeado a x px del costado; null donde la curva es muy empinada para sostener nieve
  function caidaCurva(rad, x) {
    var dx = rad - x, caida = rad - Math.sqrt(Math.max(0, rad * rad - dx * dx));
    return caida > rad * 0.3 ? null : caida;
  }

  function Superficie(el, tipo) {
    this.el = el; this.tipo = tipo; // 'alfeizar' (borde inferior del encabezado), 'perfil' (sombrero del detective), 'tope' (borde superior)
    this.maxh = tipo === 'alfeizar' ? 4 : 2;
    this.prob = tipo === 'alfeizar' ? 0.2 : tipo === 'perfil' ? 0.9 : 0.5;
    this.n = 0; this.alt = null; this.col = null; this.bases = null; this.x0 = 0; this.r = null; this.clave = '';
    this.cv = d.createElement('canvas'); this.ctx = this.cv.getContext('2d'); this.sucio = true; this.ultimo = null;
  }
  Superficie.prototype.medir = function (conGorro) {
    var r = this.el.isConnected ? this.el.getBoundingClientRect() : null;
    if (!r || r.width < 4 || r.height < 4) { this.r = null; return; }
    this.r = r;
    var clave = Math.round(r.width) + 'x' + Math.round(r.height) + (conGorro ? 'g' : '');
    if (clave === this.clave) return;
    this.clave = clave;
    var bases = [], x0 = 0, n, i;
    if (this.tipo === 'perfil') {
      var ux = r.width / 610, uy = r.height / 700, xmax = conGorro ? 424 : 312;
      this.maxh = r.width > 120 ? 3 : 2;
      x0 = Math.round(2 * ux); n = Math.max(1, Math.floor((xmax - 2) * ux / PASO));
      for (i = 0; i < n; i++) {
        var yu = perfilY((x0 + (i + 0.5) * PASO) / ux, conGorro);
        bases.push(yu === Infinity ? null : Math.round((yu + 4) * uy));
      }
    } else {
      if (this.tipo === 'alfeizar') this.maxh = r.width >= 900 ? 5 : 4;
      n = Math.max(1, Math.floor(r.width / PASO)); x0 = Math.floor((r.width - n * PASO) / 2);
      // en cápsulas y botones redondeados la nieve sigue la curva y no queda flotando en las esquinas
      var cs = this.tipo === 'tope' ? getComputedStyle(this.el) : null;
      var rl = cs ? radioPx(cs.borderTopLeftRadius, r) : 0, rr = cs ? radioPx(cs.borderTopRightRadius, r) : 0;
      for (i = 0; i < n; i++) {
        if (this.tipo === 'alfeizar') { bases.push(Math.round(r.height)); continue; }
        var xc = x0 + (i + 0.5) * PASO, b = 0;
        if (xc < rl) b = caidaCurva(rl, xc); else if (xc > r.width - rr) b = caidaCurva(rr, r.width - xc);
        bases.push(b == null ? null : Math.round(b));
      }
    }
    var viejoAlt = this.alt, viejoCol = this.col, viejoN = this.n, viejoMax = this.colMax || this.maxh;
    this.n = n; this.x0 = x0; this.bases = bases; this.colMax = this.maxh;
    this.alt = new Uint8Array(n); this.col = new Uint8Array(n * this.maxh);
    if (viejoAlt && viejoN) {
      for (i = 0; i < n; i++) {
        var o = Math.min(viejoN - 1, Math.floor(i * viejoN / n)); if (bases[i] == null) continue;
        var h = Math.min(this.maxh, viejoAlt[o]); this.alt[i] = h;
        for (var k = 0; k < h; k++) this.col[i * this.maxh + k] = viejoCol[o * viejoMax + k];
      }
    } else this.rellenar(this.tipo === 'perfil' ? 0.95 : 0.7);
    var mn = Infinity, mx = -Infinity;
    for (i = 0; i < n; i++) if (bases[i] != null) { mn = Math.min(mn, bases[i]); mx = Math.max(mx, bases[i]); }
    if (mn === Infinity) { mn = 0; mx = 0; }
    this.bmin = mn;
    this.cv.width = Math.max(1, n * PASO); this.cv.height = Math.max(1, (mx - mn) + this.maxh * PASO + 2);
    this.sucio = true;
  };
  Superficie.prototype.colorNuevo = function () {
    // sobre el sombrero blanco la nieve es de color; en los bordes oscuros, casi toda blanca
    if (this.tipo === 'perfil' && !this.blancoSeVe) return 2 + Math.floor(Math.random() * 3);
    var r = Math.random();
    return r < 0.76 ? 1 : r < 0.84 ? 2 : r < 0.92 ? 3 : 4;
  };
  Superficie.prototype.rellenar = function (f) {
    if (this.tipo === 'alfeizar') return this.rellenarMontones(f);
    var fase = Math.random() * 10;
    for (var i = 0; i < this.n; i++) {
      if (this.bases[i] == null) continue;
      var v = (Math.sin(i * 0.23 + fase) * 0.55 + Math.sin(i * 0.061 + fase * 2) * 0.75 + Math.random() * 0.9) / 2.2 + 0.5;
      var h = Math.max(0, Math.min(this.maxh, Math.round(v * this.maxh * f * 1.3 - 0.35)));
      if (this.tipo === 'perfil') h = Math.max(h, Math.random() < 0.8 ? 1 : 0);
      for (var k = 0; k < h; k++) { this.col[i * this.maxh + this.alt[i]] = this.colorNuevo(); this.alt[i]++; }
    }
    this.sucio = true;
  };
  Superficie.prototype.rellenarMontones = function (f) {
    // montones suaves de nieve: una capa base con lomas y algunos claros
    var lomas = [], nl = Math.max(2, Math.round(this.n / 20)), hueco = 0;
    for (var k = 0; k < nl; k++) lomas.push([azar(0, this.n), azar(4, 15), azar(0.9, 2.8)]);
    for (var i = 0; i < this.n; i++) {
      if (hueco > 0) { hueco--; continue; }
      if (Math.random() < 0.025) { hueco = Math.round(azar(2, 7)); continue; }
      var v = 0.85 * f / 0.7;
      for (k = 0; k < nl; k++) { var z = (i - lomas[k][0]) / lomas[k][1]; v += lomas[k][2] * Math.exp(-z * z) * f / 0.7; }
      v += azar(-0.3, 0.3);
      var h = Math.max(0, Math.min(this.maxh, Math.round(v)));
      for (var j = 0; j < h; j++) { this.col[i * this.maxh + this.alt[i]] = Math.random() < 0.8 ? 1 : 2 + Math.floor(Math.random() * 3); this.alt[i]++; }
    }
    this.sucio = true;
  };
  Superficie.prototype.poner = function (i, c) {
    var a = this.alt, n = this.n, b = this.bases;
    for (var s = 0; s < 8; s++) {
      var h = a[i];
      var l = i > 0 && b[i - 1] != null ? a[i - 1] : 99, r = i < n - 1 && b[i + 1] != null ? a[i + 1] : 99;
      if (l < h - 1 && l <= r) i--; else if (r < h - 1) i++; else break;
    }
    if (b[i] == null || a[i] >= this.maxh) return false;
    this.col[i * this.maxh + a[i]] = c; a[i]++; this.sucio = true;
    return true;
  };
  Superficie.prototype.quitar = function (i) {
    if (i < 0 || i >= this.n || !this.alt[i]) return 0;
    this.alt[i]--; var c = this.col[i * this.maxh + this.alt[i]]; this.col[i * this.maxh + this.alt[i]] = 0; this.sucio = true;
    return c;
  };
  Superficie.prototype.lleno = function () {
    var t = 0, m = 0;
    for (var i = 0; i < this.n; i++) if (this.bases[i] != null) { t += this.alt[i]; m += this.maxh; }
    return m ? t / m : 1;
  };
  Superficie.prototype.pintar = function (pal) {
    var c = this.ctx; c.clearRect(0, 0, this.cv.width, this.cv.height);
    for (var i = 0; i < this.n; i++) {
      var b = this.bases[i]; if (b == null) continue;
      for (var h = 0; h < this.alt[i]; h++) {
        c.fillStyle = pal[this.col[i * this.maxh + h] - 1] || pal[0];
        c.fillRect(i * PASO, (b - this.bmin) + this.maxh * PASO - (h + 1) * PASO, PUNTO, PUNTO);
      }
    }
    this.sucio = false;
  };

  function Nieve() {
    var cv = d.createElement('canvas');
    cv.className = 'nv-nieve'; cv.setAttribute('aria-hidden', 'true');
    d.body.appendChild(cv);
    var ctx = cv.getContext('2d');
    var W = 0, H = 0, copos = [], migas = [], sprites = {}, pal = PAL_OSCURO, claro = false;
    var sup = [], raf = 0, ultimo = 0, t = 0, viento = 0, proxDirigido = 0, zonas = [], zonasMedidas = 0;
    var cabecera = null, rango = d.createRange(), tScroll = 0, vivo = true, escaneo = null;
    var scrollMedido = 0, scrollHasta = 0, supMedidas = 0, rafQuieto = 0;
    var TXT = /^(H[1-6]|P|LI|DT|DD|LABEL|FIGCAPTION|BLOCKQUOTE)$/;
    var SIN_TXT = /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|TITLE|OPTION|TEXTAREA)$/;

    function hayGorro() { return !!(cfg.simbolo && $(cfg.simbolo + ' .nv-gorro')); }
    // elementos donde se posa la nieve, en este orden: encabezado, logos y otras superficies
    function buscar() {
      var c = $(cfg.encabezado);
      return { cabecera: c, logos: $$(cfg.logo), otras: $$(cfg.superficies) };
    }
    function lista(b) { return (b.cabecera ? [b.cabecera] : []).concat(b.logos, b.otras); }
    function armarSuperficies(b) {
      b = b || buscar();
      cabecera = b.cabecera; sup = [];
      if (cabecera) sup.push(new Superficie(cabecera, 'alfeizar'));
      b.logos.forEach(function (el) {
        var tipo = cfg.logoTipo === 'auto' ? (cfg.simbolo ? 'perfil' : 'tope') : (cfg.logoTipo === 'detective' ? 'perfil' : 'tope');
        sup.push(new Superficie(el, tipo));
      });
      b.otras.forEach(function (el) { sup.push(new Superficie(el, 'tope')); });
      if (ro) { ro.disconnect(); if (cabecera) ro.observe(cabecera); ro.observe(d.body); }
    }
    function sprite(pat, ci) {
      var k = pat + ci, s = sprites[k];
      if (s) return s;
      var pts = PATRONES[pat], m = 0;
      pts.forEach(function (p) { m = Math.max(m, p[0], p[1]); });
      s = d.createElement('canvas'); s.width = s.height = (m + 1) * PASO - 1;
      var c = s.getContext('2d'); c.fillStyle = pal[ci];
      pts.forEach(function (p) { c.fillRect(p[0] * PASO, p[1] * PASO, PUNTO, PUNTO); });
      return (sprites[k] = s);
    }
    function colorCopo() { var r = Math.random(); return r < 0.52 ? 0 : r < 0.68 ? 1 : r < 0.84 ? 2 : 3; }
    function nuevo(f, arriba) {
      f = f || {};
      var r = Math.random(), capa = r < 0.5 ? 0 : r < 0.9 ? 1 : 2;
      f.capa = capa; f.ci = colorCopo();
      var rp = Math.random();
      f.pat = capa === 0 ? 'p' : capa === 1 ? (rp < 0.3 ? 'c' : rp < 0.55 ? 'x' : 's') : 'k';
      f.vel = [13, 22, 33][capa] + Math.random() * [9, 12, 14][capa];
      f.amp = [5, 10, 15][capa] * azar(0.6, 1.4);
      f.frec = azar(0.45, 1.25); f.fase = azar(0, 6.28); f.aBase = [0.55, 0.85, 1][capa];
      f.x = azar(-10, W + 10); f.y = arriba ? azar(-60, -10) : azar(-10, H);
      f.vx = 0; f.vy = 0; f.a = arriba ? 1 : 0; f.t = azar(0, 20); f.py = f.y; f.parpadeo = azar(2, 5);
      f.dx = Math.round(f.x); f.dy = Math.round(f.y);
      return f;
    }
    function medir() {
      var r = cv.getBoundingClientRect();
      var nw = Math.max(1, Math.round(r.width)), nh = Math.max(1, Math.round(r.height));
      if (nw !== W || nh !== H) { W = nw; H = nh; cv.width = W; cv.height = H; }
      var objetivo = Math.round(Math.max(30, Math.min(80, W * H / 17000)));
      while (copos.length < objetivo) copos.push(nuevo(null, false));
      if (copos.length > objetivo) copos.length = objetivo;
      var g = hayGorro();
      sup.forEach(function (s) { s.blancoSeVe = g || s.tipo !== 'perfil'; s.medir(g); });
      supMedidas = performance.now();
    }
    function tema() {
      // devuelve true si cambió la paleta (fondo claro u oscuro)
      var c = fondoClaro();
      if (c === claro && sprites.__ok) return false;
      claro = c; pal = c ? PAL_CLARO : PAL_OSCURO; sprites = { __ok: true };
      sup.forEach(function (s) { s.sucio = true; });
      return true;
    }

    /* zonas protegidas: todo el texto visible (nodo por nodo, aunque esté en un span o un div)
       más botones, enlaces, imágenes y campos. Los copos se apagan antes de pasar por encima. */
    function nuevoEscaneo() {
      return { z: [], memo: new Map(), els: $$(cfg.proteger), i: 0, k: 0, otra: false,
        tw: d.body && d.createTreeWalker ? d.createTreeWalker(d.body, 4) : null };   // 4 = NodeFilter.SHOW_TEXT
    }
    function fijoMemo(el, memo) {
      var cadena = [], e = el, res = false;
      while (e && e.nodeType === 1) {
        if (memo.has(e)) { res = memo.get(e); break; }
        cadena.push(e);
        var p = getComputedStyle(e).position;
        if (p === 'fixed' || p === 'sticky') { res = true; break; }
        e = e.parentElement;
      }
      for (var i = 0; i < cadena.length; i++) memo.set(cadena[i], res);
      return res;
    }
    function agregarZona(e, r, el) {
      var banda = Math.max(300, H * 0.5);
      if (!r.width || !r.height || r.bottom < -banda || r.top > H + banda || r.right < -40 || r.left > W + 40) return;
      var fx = fijoMemo(el, e.memo), sy = fx ? 0 : w.scrollY;   // las zonas que se mueven con la página van en coordenadas del documento
      e.z.push(r.left - 5, r.top - 5 + sy, r.right + 5, r.bottom + 5 + sy, fx ? 1 : 0);
    }
    // avanza el escaneo hasta 'ms' milisegundos; devuelve true cuando terminó
    function avanzar(e, ms) {
      var t0 = performance.now(), n;
      while (e.i < e.els.length) {
        var el = e.els[e.i++];
        if (el.closest && el.closest('.nv-capa,.nv-nieve')) continue;
        if (TXT.test(el.tagName) && !el.hasAttribute('data-navidad-proteger')) continue; // su texto se mide abajo
        agregarZona(e, el.getBoundingClientRect(), el);
        if ((e.i & 15) === 0 && performance.now() - t0 > ms) return false;
      }
      while (e.tw && e.k < 6000 && (n = e.tw.nextNode())) {
        e.k++;
        if (!/\S/.test(n.nodeValue)) continue;
        var p = n.parentElement;
        if (!p || SIN_TXT.test(p.tagName) || (p.closest && p.closest('.nv-capa'))) continue;
        rango.selectNodeContents(n);
        agregarZona(e, rango.getBoundingClientRect(), p);
        if ((e.k & 15) === 0 && performance.now() - t0 > ms) return false;
      }
      return true;
    }
    function terminar(e) { zonas = e.z; zonasMedidas = performance.now(); scrollMedido = w.scrollY; }
    function medirZonas() {
      // de una vez: al arrancar, en el cuadro fijo y al cambiar el tamaño
      var e = nuevoEscaneo(); escaneo = null; avanzar(e, Infinity); terminar(e);
    }
    function escanearZonas() {
      // por partes de 4 ms, en los ratos libres del navegador, para no cortar ningún cuadro
      if (escaneo) { escaneo.otra = true; return; }
      var e = escaneo = nuevoEscaneo(), reinicios = 0;
      zonasMedidas = performance.now();
      var seguir = function () {
        if (escaneo !== e || !vivo) return;
        var actual = e.tw && e.tw.currentNode;
        if (actual && actual !== d.body && !actual.isConnected) {
          // el HTML cambió a mitad de camino: se empieza otra vez (o de una vez, si sigue cambiando)
          if (++reinicios > 2) { medirZonas(); return; }
          var otra = e.otra; e = escaneo = nuevoEscaneo(); e.otra = otra;
        }
        if (avanzar(e, 4)) { escaneo = null; terminar(e); if (e.otra) escanearZonas(); }
        else enRatoLibre(seguir);
      };
      enRatoLibre(seguir);
    }
    function enZona(x, y, m) {
      // m: medio tamaño del copo, para que ningún punto del copo toque el texto
      var sy = w.scrollY; m = m || 0;
      for (var i = 0; i < zonas.length; i += 5) {
        var o = zonas[i + 4] ? 0 : sy;
        if (x >= zonas[i] - m && x <= zonas[i + 2] + m && y >= zonas[i + 1] - o - m && y <= zonas[i + 3] - o + m) return true;
      }
      return false;
    }

    function aterriza(cx, cy, py, ci) {
      for (var i = 0; i < sup.length; i++) {
        var s = sup[i]; if (!s.r) continue;
        var lx = cx - (s.r.left + s.x0); if (lx < 0) continue;
        var c = Math.floor(lx / PASO); if (c >= s.n || s.bases[c] == null) continue;
        var tope = s.r.top + s.bases[c] - s.alt[c] * PASO;
        if (py < tope && cy >= tope && Math.random() < s.prob) {
          var col = (s.tipo === 'perfil' && !s.blancoSeVe && ci === 0) ? 2 + Math.floor(Math.random() * 3) : ci + 1;
          if (s.poner(c, col)) return true;
        }
      }
      return false;
    }
    function sacudir(now) {
      // el puntero barre la nieve posada: los puntos caen como migas
      if (now - puntero.t > 140 || Math.abs(puntero.mx) + Math.abs(puntero.my) < 2) return;
      for (var i = 0; i < sup.length; i++) {
        var s = sup[i], r = s.r; if (!r) continue;
        var dentro = s.tipo === 'alfeizar'
          ? (puntero.y > r.bottom - s.maxh * PASO - 16 && puntero.y < r.bottom + 10)
          : s.tipo === 'perfil'
            ? (puntero.y > r.top - 10 && puntero.y < r.top + r.height * 0.4)
            : (puntero.y > r.top - 16 && puntero.y < r.top + 6);
        if (!dentro || puntero.x < r.left - 6 || puntero.x > r.right + 6) continue;
        var c0 = Math.floor((puntero.x - r.left - s.x0) / PASO);
        for (var c = c0 - 2; c <= c0 + 2; c++) {
          if (c < 0 || c >= s.n || !s.alt[c] || Math.random() < 0.35) continue;
          var y = r.top + s.bases[c] - s.alt[c] * PASO, ci = s.quitar(c);
          if (!ci || migas.length > 160) continue;
          migas.push({ x: r.left + s.x0 + c * PASO, y: y, vx: puntero.mx * 6 + azar(-30, 30), vy: azar(-70, -20), ci: ci - 1, a: 1 });
        }
      }
    }
    function dirigidos(now) {
      // de vez en cuando cae un copo justo sobre el sombrero o una superficie que se vació
      if (now < proxDirigido) return;
      proxDirigido = now + azar(900, 1600);
      for (var i = 0; i < sup.length; i++) {
        var s = sup[i]; if (!s.r || s.tipo === 'alfeizar' || s.lleno() > 0.8) continue;
        if (s.r.bottom < 0 || s.r.top > H) continue;
        var c = Math.floor(Math.random() * s.n); if (s.bases[c] == null) continue;
        var f = nuevo(copos[Math.floor(Math.random() * copos.length)], true);
        f.capa = 1; f.pat = 'c'; f.aBase = 0.9; f.amp = 2; f.vel = 26;
        f.x = s.r.left + s.x0 + c * PASO - 3; f.y = Math.max(-14, s.r.top - 90);
        f.a = 1;
        return;
      }
    }
    function derretir() {
      // equilibrio: la nieve del alféizar se derrite de a poco para que siempre siga viva
      for (var i = 0; i < sup.length; i++) {
        var s = sup[i]; if (s.tipo !== 'alfeizar' || s.lleno() < 0.55) continue;
        var c = Math.floor(Math.random() * s.n);
        if (s.alt[c] >= 2) s.quitar(c);
      }
    }
    var proxDerretir = 0;
    function paso(dt, now) {
      t += dt;
      viento = Math.sin(t * 0.13) * 7 + Math.sin(t * 0.041 + 1) * 5;
      var amort = Math.exp(-2.4 * dt), R = W < 640 ? 70 : 100, R2 = R * R;
      for (var i = 0; i < copos.length; i++) {
        var f = copos[i];
        f.t += dt; f.py = f.y + 5;
        var vaiven = Math.sin(f.t * f.frec + f.fase) * f.amp;
        var dx = (f.x + vaiven) - puntero.x, dy = f.y - puntero.y, d2 = dx * dx + dy * dy;
        if (d2 < R2) { var dd = Math.sqrt(d2) || 1, k = (1 - dd / R) * 1500 * dt; f.vx += dx / dd * k; f.vy += dy / dd * k; }
        f.vx *= amort; f.vy *= amort;
        var vx = viento * (0.45 + f.capa * 0.3) + f.vx, vy = f.vel + f.vy;
        f.x += vx * dt;
        f.y += vy * dt;
        if (f.pat !== 's' && f.capa === 1 && (f.parpadeo -= dt) < 0) { f.pat = f.pat === 'c' ? 'x' : 'c'; f.parpadeo = azar(2, 5); }
        var spr = sprite(f.pat, f.ci), m = spr.width / 2, cx = f.x + vaiven + m, cy = f.y + spr.height;
        if (f.capa > 0 && f.vy > -15 && aterriza(cx, cy, f.py + spr.height - 5, f.ci)) { nuevo(f, true); continue; }
        if (f.y > H + 12) { nuevo(f, true); continue; }
        if (f.y < -120) f.y = H;
        if (cx < -24) f.x += W + 40; else if (cx > W + 24) f.x -= W + 40;
        // se apaga antes de llegar al texto: también mira dónde estará en un cuarto de segundo
        var cerca = enZona(cx, f.y + m, m) || enZona(cx + vx * 0.25, f.y + m + vy * 0.25, m);
        f.a += ((cerca ? 0 : 1) - f.a) * Math.min(1, dt * (cerca ? 16 : 5));
        f.dx = Math.round(f.x + vaiven); f.dy = Math.round(f.y);
      }
      for (var j = migas.length - 1; j >= 0; j--) {
        var g = migas[j];
        g.vy += 340 * dt; g.vx *= amort; g.x += g.vx * dt; g.y += g.vy * dt;
        if (g.y > H + 4) migas.splice(j, 1);
      }
      sacudir(now); dirigidos(now);
      if (now > proxDerretir) { proxDerretir = now + 700; derretir(); }
    }
    function dibujar() {
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = 1;
      for (var i = 0; i < sup.length; i++) {
        var s = sup[i]; if (!s.r || s.r.bottom < -20 || s.r.top > H + 20) continue;
        if (s.sucio) s.pintar(pal);
        ctx.drawImage(s.cv, Math.round(s.r.left + s.x0), Math.round(s.r.top + s.bmin - s.maxh * PASO));
      }
      for (var j = 0; j < copos.length; j++) {
        var f = copos[j]; if (f.a < 0.03) continue;
        ctx.globalAlpha = f.a * f.aBase;
        ctx.drawImage(sprite(f.pat, f.ci), f.dx, f.dy);
      }
      ctx.globalAlpha = 0.9;
      for (var k = 0; k < migas.length; k++) { var g = migas[k]; ctx.drawImage(sprite('p', g.ci), Math.round(g.x), Math.round(g.y)); }
      ctx.globalAlpha = 1;
    }
    function cuadro(now) {
      raf = w.requestAnimationFrame(cuadro);
      if (now - ultimo < 15) return;               // máximo ~60 cuadros por segundo, también en pantallas de 120 Hz
      var dt = Math.min(0.05, (now - ultimo) / 1000); ultimo = now;
      if (now - zonasMedidas > 3000) escanearZonas();
      // las superficies se miden en cada cuadro solo mientras hay scroll; si no, cada 250 ms
      if (now < scrollHasta || now - supMedidas > 250) { for (var i = 0; i < sup.length; i++) sup[i].medir(hayGorroCache); supMedidas = now; }
      paso(dt, now); dibujar();
    }
    var hayGorroCache = false;
    function estatico() {
      // cuadro fijo: copos quietos fuera del texto, nieve posada completa.
      // Al rehacerlo (scroll, fuentes, cambios de diseño) solo se mueven los copos que quedaron sobre texto.
      medir(); medirZonas();
      for (var i = 0; i < copos.length; i++) {
        var f = copos[i], n = 0, m = sprite(f.pat, f.ci).width / 2;
        if (f.quieto && f.x >= 0 && f.x <= W - 2 * m && f.y >= 0 && f.y <= H - 2 * m && !enZona(f.x + m, f.y + m, m)) { f.a = 1; continue; }
        do { f.x = azar(0, W - 2 * m); f.y = azar(0, H - 2 * m); n++; } while (n < 16 && enZona(f.x + m, f.y + m, m));
        f.a = enZona(f.x + m, f.y + m, m) ? 0 : 1; f.dx = Math.round(f.x); f.dy = Math.round(f.y); f.quieto = true;
      }
      migas = [];
      dibujar();
    }
    function arrancar() {
      if (!vivo) return;
      w.cancelAnimationFrame(raf); raf = 0;
      tema(); medir(); medirZonas();
      if (quieto()) { estatico(); return; }
      if (d.hidden || root.classList.contains('nv-fuera')) return;  // pestaña oculta o el sitio dice que la nieve no se ve
      ultimo = performance.now();
      raf = w.requestAnimationFrame(cuadro);
    }
    function alCambiarTamano() { medir(); medirZonas(); if (quieto()) estatico(); }
    var tQuieto = 0, ultimoQuieto = 0;
    function rehacerQuieto() {
      // el cuadro fijo se rehace cuando cambia el diseño (fuentes que terminan de cargar, imágenes, etc.),
      // como mucho una vez por segundo
      if (!quieto() || !vivo || tQuieto) return;
      var espera = Math.max(150, 1000 - (performance.now() - ultimoQuieto));
      tQuieto = setTimeout(function () { tQuieto = 0; if (vivo && quieto()) { ultimoQuieto = performance.now(); estatico(); } }, espera);
    }
    function alScroll() {
      scrollHasta = performance.now() + 250;
      if (!quieto() && !raf) return;  // animación detenida (pestaña oculta o nieve fuera de pantalla): al volver se mide todo de nuevo
      if (quieto() && !rafQuieto) {
        // cuadro fijo: la nieve posada acompaña al contenido y los copos que quedan sobre texto se esconden
        rafQuieto = w.requestAnimationFrame(function () {
          rafQuieto = 0; if (!vivo) return;
          for (var i = 0; i < sup.length; i++) sup[i].medir(hayGorroCache);
          for (var j = 0; j < copos.length; j++) { var f = copos[j], m = sprite(f.pat, f.ci).width / 2; if (enZona(f.x + m, f.y + m, m)) f.a = 0; }
          dibujar();
        });
      }
      if (Math.abs(w.scrollY - scrollMedido) > 200) { scrollMedido = w.scrollY; escanearZonas(); }
      clearTimeout(tScroll);
      tScroll = setTimeout(function () { if (!vivo) return; if (quieto()) estatico(); else escanearZonas(); }, 160);
    }
    function revisar() {
      // el sitio volvió a dibujar su HTML: si cambió algún elemento, se arman de nuevo las superficies
      var b = buscar(), g = hayGorro();
      if (!mismos(lista(b), sup.map(function (s) { return s.el; })) || g !== hayGorroCache) {
        armarSuperficies(b); hayGorroCache = g; medir();
      }
      rehacerQuieto();
    }
    var ro = w.ResizeObserver ? new ResizeObserver(function () { hayGorroCache = hayGorro(); medir(); rehacerQuieto(); }) : null;
    armarSuperficies();
    hayGorroCache = hayGorro();
    // cuando terminan de cargar las fuentes y las imágenes el texto se mueve: se vuelven a medir las zonas
    function alCargar() { if (!vivo) return; if (quieto()) rehacerQuieto(); else escanearZonas(); }
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(alCargar);
    w.addEventListener('load', alCargar);
    w.addEventListener('resize', alCambiarTamano, { passive: true });
    w.addEventListener('scroll', alScroll, { passive: true });
    arrancar();

    return {
      pausar: function () { w.cancelAnimationFrame(raf); raf = 0; },
      reanudar: function () { arrancar(); },
      tema: function () { if (tema() && quieto()) dibujar(); },
      gorro: function () { hayGorroCache = hayGorro(); medir(); if (quieto()) estatico(); },
      revisar: revisar,
      reiniciar: arrancar,
      info: function () { return { copos: copos.length, superficies: sup.map(function (s) { return s.tipo + ':' + Math.round(s.lleno() * 100) + '%' + (s.r ? '' : ' (sin medir)'); }), corriendo: !!raf, zonas: zonas.length / 5 }; },
      parar: function () {
        vivo = false; escaneo = null; w.cancelAnimationFrame(raf); raf = 0; w.cancelAnimationFrame(rafQuieto); rafQuieto = 0;
        clearTimeout(tScroll); clearTimeout(tQuieto);
        if (ro) ro.disconnect();
        w.removeEventListener('resize', alCambiarTamano); w.removeEventListener('scroll', alScroll); w.removeEventListener('load', alCargar);
        cv.remove();
      }
    };
  }

  /* ======================================================================
     2 · LUCES DE NEÓN
     ====================================================================== */
  var FOCO_OFF = '<svg class="nv-foco-off" viewBox="0 0 10 20" aria-hidden="true">' +
    '<rect x="3" y="0" width="4" height="2" fill="#5B637A"/><rect x="2" y="2" width="6" height="3" fill="#2E3445"/>' +
    '<g fill="currentColor" opacity=".42"><rect x="2" y="5" width="6" height="2"/><rect x="0" y="7" width="10" height="6"/><rect x="2" y="13" width="6" height="2"/><rect x="4" y="15" width="2" height="2"/></g></svg>';
  var FOCO_ON = '<svg class="nv-foco-on" viewBox="0 0 10 20" aria-hidden="true">' +
    '<g fill="currentColor"><rect x="2" y="5" width="6" height="2"/><rect x="0" y="7" width="10" height="6"/><rect x="2" y="13" width="6" height="2"/><rect x="4" y="15" width="2" height="2"/></g>' +
    '<rect x="2" y="7" width="2" height="2" fill="#fff" opacity=".85"/></svg>';

  function Neon() {
    var capa = d.createElement('div');
    capa.className = 'nv-capa nv-guirnalda'; capa.setAttribute('aria-hidden', 'true');
    capa.style.display = 'none';
    d.body.appendChild(capa);
    var cab = null, focos = [], clave = '', pasoX = 40, fijo = false, raf = 0, CICLO = 3.6, vivo = true;
    var sucio = true, medida = null, ultimoLibre = 0, tLibre = 0;
    var ro = w.ResizeObserver ? new ResizeObserver(function () { sucio = true; pedirUbicar(); }) : null;
    // tamaños posibles: [escala de la ampolleta, comba del cable]. Se usa el más grande que quepa.
    var TAMANOS = [[1.5, 15], [1.2, 11], [1, 9], [0.8, 6]];
    var DECORATIVO = '.nv-capa,[aria-hidden="true"]';

    function enlazar() {
      var nuevo = $(cfg.encabezado);
      if (nuevo === cab) return false;
      if (ro) { ro.disconnect(); if (nuevo) ro.observe(nuevo); }
      cab = nuevo; fijo = !!cab && esFijo(cab); sucio = true; clave = '';
      return true;
    }
    // espacio libre bajo el encabezado: hasta el primer texto, botón o imagen que haya debajo
    // (lo decorativo, marcado con aria-hidden="true", no cuenta: la luz puede caer sobre una ilustración)
    function espacioLibre(r) {
      var hb = r.bottom, min = hb + 200, rg = d.createRange(), n, k = 0;
      function mirar(b) { if (b.width && b.height && b.bottom > hb + 1 && b.top < min && b.right > r.left && b.left < r.right) min = Math.max(hb, b.top); }
      $$(cfg.proteger).forEach(function (el) { if (!cab.contains(el) && !(el.closest && el.closest(DECORATIVO))) mirar(el.getBoundingClientRect()); });
      var tw = d.createTreeWalker(d.body, 4);
      while ((n = tw.nextNode()) && k++ < 6000) {
        if (!/\S/.test(n.nodeValue)) continue;
        var p = n.parentElement;
        if (!p || cab.contains(p) || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|TITLE|OPTION)$/.test(p.tagName) || (p.closest && p.closest(DECORATIVO))) continue;
        rg.selectNodeContents(n); mirar(rg.getBoundingClientRect());
      }
      ultimoLibre = performance.now();
      return min - hb;
    }
    function elegir(libre, ancho) {
      var max = ancho < 640 ? 1 : 1.5;
      for (var i = 0; i < TAMANOS.length; i++) {
        var s = TAMANOS[i][0], comba = TAMANOS[i][1];
        if (s > max || 8 + comba + 20 * s > libre) continue;
        // el halo se achica hasta que su luz no llegue al contenido de abajo
        var centro = 1 + comba + 11 * s, hd = Math.min(54 * s, (libre - 4 - centro) / 0.36);
        return { s: s, comba: comba, libre: libre, hd: hd < 14 * s ? 0 : Math.round(hd) };
      }
      return null;   // no hay espacio: la guirnalda no se muestra
    }
    function construir(r, m) {
      var ancho = Math.round(r.width), nuevaClave = ancho + '|' + m.s + '|' + m.hd;
      if (nuevaClave === clave) return;
      clave = nuevaClave;
      var porTramo = 3, tramo = Math.round(37 * m.s) * porTramo, comba = m.comba;
      var n = Math.max(1, Math.round(ancho / tramo)); tramo = ancho / n; pasoX = tramo / porTramo;
      var p = 'M0 2', ganchos = '<rect x="0" y="0" width="4" height="4"/>', html = '', k = 0;
      for (var i = 0; i < n; i++) {
        var x0 = i * tramo;
        p += ' Q' + (x0 + tramo / 2).toFixed(1) + ' ' + (2 + comba * 2) + ' ' + (x0 + tramo).toFixed(1) + ' 2';
        ganchos += '<rect x="' + (x0 + tramo - 2).toFixed(1) + '" y="0" width="4" height="4"/>';
      }
      html += '<svg class="nv-cable" width="' + ancho + '" height="' + (comba + 8) + '" viewBox="0 0 ' + ancho + ' ' + (comba + 8) + '" aria-hidden="true"><path d="' + p + '"/>' + ganchos + '</svg>';
      var colores = ['var(--nv-rosa)', 'var(--nv-cian)', 'var(--nv-lila)'];
      for (i = 0; i < n; i++) for (var j = 0; j < porTramo; j++) {
        var tt = (j + 0.5) / porTramo, x = i * tramo + tt * tramo, y = 2 + 4 * comba * tt * (1 - tt);
        var grupo = k % 3, demora = -(CICLO - grupo * CICLO / 3) - azar(0, 0.12) - (x / ancho) * 0.35;
        html += '<i class="nv-foco" style="left:' + x.toFixed(1) + 'px;top:' + (y - 1).toFixed(1) + 'px;--nv-c:' + colores[grupo] + ';color:' + colores[grupo] + ';--nv-d:' + demora.toFixed(2) + 's">' + (m.hd ? '<b class="nv-halo"></b>' : '') + FOCO_OFF + FOCO_ON + '</i>';
        k++;
      }
      capa.innerHTML = html;
      capa.style.width = ancho + 'px';
      capa.style.setProperty('--nv-s', m.s);
      capa.style.setProperty('--nv-hd', m.hd + 'px');
      capa.style.setProperty('--nv-alto', Math.max(0, Math.min(70, Math.round(m.libre - 10))) + 'px');
      focos = capa.querySelectorAll('.nv-foco');
    }
    function ubicar() {
      raf = 0;
      if (!vivo) return;
      if (!cab || !cab.isConnected) enlazar();
      if (!cab || !cab.isConnected) { capa.style.display = 'none'; return; }
      var r = cab.getBoundingClientRect();
      // con el encabezado fijo, el contenido pasa por debajo al hacer scroll: la guirnalda se guarda
      var arriba = !fijo || w.scrollY <= 4;
      if (arriba && sucio) { sucio = false; medida = elegir(espacioLibre(r), r.width); if (medida) construir(r, medida); }
      if (!medida || !r.width) { capa.style.display = 'none'; return; }
      capa.style.display = '';
      capa.classList.toggle('nv-guardada', !arriba);
      capa.style.position = fijo ? 'fixed' : 'absolute';
      var x = r.left + (fijo ? 0 : w.scrollX), y = r.bottom - 2 + (fijo ? 0 : w.scrollY);
      capa.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)';
    }
    function pedirUbicar() { if (!raf) raf = w.requestAnimationFrame(ubicar); }
    function alCambiarTamano() { sucio = true; pedirUbicar(); }
    function alPuntero(pt) {
      if (quieto() || !focos.length || !cab || capa.classList.contains('nv-guardada') || capa.style.display === 'none') return;
      var r = cab.getBoundingClientRect(), wy = r.bottom + 8;
      if (Math.abs(pt.y - wy) > 44 || pt.x < r.left || pt.x > r.right) return;
      var idx = Math.round((pt.x - r.left) / pasoX - 0.5);
      for (var i = idx - 1; i <= idx + 1; i++) {
        var f = focos[i]; if (!f) continue;
        f.classList.add('nv-brilla');
        clearTimeout(f._nvT);
        f._nvT = setTimeout(function (el) { return function () { el.classList.remove('nv-brilla'); }; }(f), 700);
      }
    }
    function tema() { capa.classList.toggle('nv-claro', fondoClaro()); }
    function revisar() {
      // el sitio volvió a dibujar su HTML: se busca otra vez el encabezado y se mide de nuevo el espacio libre
      // (como mucho cada 2 s si el encabezado es el mismo)
      if (enlazar()) { pedirUbicar(); return; }
      var falta = 2000 - (performance.now() - ultimoLibre);
      if (falta <= 0) { sucio = true; pedirUbicar(); }
      else if (!tLibre) tLibre = setTimeout(function () { tLibre = 0; sucio = true; pedirUbicar(); }, falta);
    }
    oyentesPuntero.push(alPuntero);
    w.addEventListener('resize', alCambiarTamano, { passive: true });
    w.addEventListener('scroll', pedirUbicar, { passive: true });
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(alCambiarTamano);
    w.addEventListener('load', alCambiarTamano);
    enlazar(); tema(); ubicar();
    return {
      tema: tema,
      revisar: revisar,
      reiniciar: function () { clave = ''; sucio = true; ubicar(); },
      info: function () { return { focos: focos.length, encabezado: !!cab, escala: medida ? medida.s : 0, espacioLibre: medida ? Math.round(medida.libre) : 0, guardada: capa.classList.contains('nv-guardada'), visible: capa.style.display !== 'none' }; },
      parar: function () {
        vivo = false;
        var i = oyentesPuntero.indexOf(alPuntero); if (i >= 0) oyentesPuntero.splice(i, 1);
        if (ro) ro.disconnect();
        clearTimeout(tLibre);
        w.removeEventListener('resize', alCambiarTamano); w.removeEventListener('scroll', pedirUbicar); w.removeEventListener('load', alCambiarTamano);
        w.cancelAnimationFrame(raf); capa.remove();
      }
    };
  }

  /* ======================================================================
     3 · DETECTIVE NAVIDEÑO
     ====================================================================== */
  var TEXTOS = {
    es: {
      aria: 'Saludo de fin de año', titulo: 'Felices fiestas',
      dic: 'Gracias por acompañarnos este {a}. Te deseamos un gran {b}.',
      ene: 'Gracias por acompañarnos en {a}. Te deseamos un gran {b}.',
      regalo: 'Abrir el regalo', horario: 'Horario de fiestas:', pendiente: '[por completar: días y horario de atención]'
    },
    en: {
      aria: 'Holiday greeting', titulo: 'Happy holidays',
      dic: 'Thank you for being part of our {a}. Wishing you a great {b}.',
      ene: 'Thank you for being part of our {a}. Wishing you a great {b}.',
      regalo: 'Open the gift', horario: 'Holiday hours:', pendiente: '[to be completed: days and opening hours]'
    }
  };
  function mensaje(l) {
    var f = new Date(), y = f.getFullYear(), enero = f.getMonth() < 6, t = TEXTOS[l];
    return (enero ? t.ene : t.dic).replace('{a}', enero ? y - 1 : y).replace('{b}', enero ? y : y + 1);
  }
  function regaloSVG() {
    // regalo de 16 x 17 celdas de 4 px, con el degradado de la marca y cinta roja
    var g = ['#22D3EE', '#2CC8EF', '#38BDF1', '#46B0F3', '#58A2F5', '#6A96F7', '#818CF8', '#8E8AF9', '#9C88FA', '#AA86FB', '#B585FC', '#C084FC', '#C084FC', '#C084FC'];
    var R = C.rojo, Ro = C.rojoOsc, s = '', cel = 4;
    function px(x, y, f, extra) { s += '<rect x="' + x * cel + '" y="' + y * cel + '" width="' + cel + '" height="' + cel + '" fill="' + f + '"' + (extra || '') + '/>'; }
    var cuerpo = '';
    // cuerpo: columnas 2..13, filas 8..16
    for (var y = 8; y <= 16; y++) for (var x = 2; x <= 13; x++) {
      var f = (x === 7 || x === 8) ? (x === 8 ? Ro : R) : g[x - 1];
      px(x, y, f, (x === 13 || y === 16) && x !== 7 && x !== 8 ? ' opacity=".78"' : '');
    }
    cuerpo = s; s = '';
    // estrella que sale al abrir (5 x 5, centrada)
    // destello de 7 x 7 que sube al abrir: blanco, con las puntas en los colores de la marca
    var estrella = ['....c....', '....#....', '....#....', '...###...', 'l###o###v', '...###...', '....#....', '....#....', '....v....'], est = '';
    var colEst = { '#': '#FFFFFF', o: '#FFFFFF', c: C.cian, l: C.cian, v: C.lila };
    for (y = 0; y < 9; y++) for (x = 0; x < 9; x++) { var ce = estrella[y].charAt(x); if (ce !== '.') est += '<rect x="' + (23 + x * 2) + '" y="' + (12 + y * 2) + '" width="2" height="2" fill="' + colEst[ce] + '"/>'; }
    // tapa: columnas 1..14, filas 5..7 + moño en filas 1..4
    for (y = 5; y <= 7; y++) for (x = 1; x <= 14; x++) {
      var ft = (x === 7 || x === 8) ? (x === 8 ? Ro : R) : g[Math.min(13, x)];
      px(x, y, ft, y === 7 && x !== 7 && x !== 8 ? ' opacity=".7"' : '');
    }
    px(1, 5, '#FFFFFF', ' opacity=".55"');
    var mono = ['.RR....RR.', 'R..R..R..R', 'R...RR...R', '.RRRRRRRR.'];
    for (y = 0; y < 4; y++) for (x = 0; x < 10; x++) { var ch = mono[y].charAt(x); if (ch === 'R') px(3 + x, 1 + y, (y === 3 && (x === 4 || x === 5)) ? Ro : R); }
    var tapa = s; s = '';
    // chispas (salen disparadas al abrir)
    var chispas = [[6, 7, -24, -30, C.blanco], [7, 6, -8, -40, C.cian], [8, 6, 9, -42, C.lila], [9, 7, 26, -28, C.blanco], [5, 7, -34, -10, C.lila], [10, 7, 34, -12, C.cian], [7, 7, -16, -22, C.rojo], [8, 7, 16, -24, C.rosa], [6, 6, -28, -44, C.lavanda], [9, 6, 22, -46, C.blanco]];
    var ch2 = chispas.map(function (c, i) { return '<rect class="nv-chispa" x="' + c[0] * cel + '" y="' + c[1] * cel + '" width="3" height="3" fill="' + c[4] + '" style="--dx:' + c[2] + 'px;--dy:' + c[3] + 'px;animation-delay:' + (i % 3) * 0.05 + 's"/>'; }).join('');
    return '<svg viewBox="0 0 64 68" aria-hidden="true" focusable="false">' +
      cuerpo + '<g class="nv-tapa">' + tapa + '</g>' + '<g class="nv-estrella"><g class="nv-estrella-brillo">' + est + '</g></g>' + ch2 + '</svg>';
  }

  function brillosSVG() {
    // tres copos de píxeles quietos en la esquina de la tarjeta (decoración)
    var copos = [[PATRONES.k, 118, 6, C.blanco], [PATRONES.s, 84, 30, C.cian], [PATRONES.c, 142, 40, C.lila], [PATRONES.x, 62, 8, C.lavanda]];
    var puntos = [[100, 6, C.blanco], [136, 30, C.lavanda], [74, 44, C.blanco], [152, 18, C.cian], [108, 48, C.lila], [50, 26, C.blanco]];
    var s = '';
    copos.forEach(function (c) { c[0].forEach(function (p) { s += '<rect x="' + (c[1] + p[0] * 3) + '" y="' + (c[2] + p[1] * 3) + '" width="2" height="2" fill="' + c[3] + '"/>'; }); });
    puntos.forEach(function (p) { s += '<rect x="' + p[0] + '" y="' + p[1] + '" width="2" height="2" fill="' + p[2] + '" opacity=".7"/>'; });
    return '<svg class="nv-brillos" viewBox="0 0 160 60" width="160" height="60" aria-hidden="true" focusable="false">' + s + '</svg>';
  }

  function Detective() {
    var limpiar = [], saludo = null, io = null, abiertoUnaVez = false, vivo = true;
    var simActual = null, gorroSim = null, gorros = [], montar = null;

    // a) gorro: dentro del símbolo del detective (aparece en todas sus copias) o en la esquina de cada logo
    function vestirSimbolo() {
      var sim = cfg.simbolo ? $(cfg.simbolo) : null;
      if (sim && sim === simActual && gorroSim && sim.contains(gorroSim)) return true;
      if (gorroSim) gorroSim.remove();
      simActual = sim; gorroSim = null;
      var sil = sim && (sim.querySelector('path[clip-path]') || sim.querySelector('path'));
      if (!sil) return false;
      gorroSim = sim.querySelector('.nv-gorro');
      if (!gorroSim) {
        gorroSim = d.createElementNS(NS, 'g');
        gorroSim.setAttribute('class', 'nv-gorro');
        gorroSim.innerHTML = gorroSVG(sil.getAttribute('d'), sil.getAttribute('clip-path'));
        sim.appendChild(gorroSim);
      }
      return true;
    }
    function gorroEsquina(el) {
      var capa = d.createElement('div');
      capa.className = 'nv-gorro-esquina'; capa.setAttribute('aria-hidden', 'true');
      capa.innerHTML = spriteSVG(GORRO_ESQUINA, COL_ESQUINA, 2);
      d.body.appendChild(capa);
      var fijo = esFijo(el), raf = 0;
      function ubicar() {
        raf = 0;
        if (!el.isConnected) { capa.style.display = 'none'; return; }
        var r = el.getBoundingClientRect(), s = Math.max(1, Math.round(r.width / 34 * 2) / 2);
        var gw = 28 * s, gh = 26 * s;
        capa.style.display = r.width ? '' : 'none';
        capa.style.position = fijo ? 'fixed' : 'absolute';
        capa.style.width = gw + 'px'; capa.style.height = gh + 'px';
        var x = r.left - 8 * s + (fijo ? 0 : w.scrollX), y = r.top - gh + 10 * s + (fijo ? 0 : w.scrollY);
        capa.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)';
      }
      function pedir() { if (!raf) raf = w.requestAnimationFrame(ubicar); }
      function alCambiarTamano() { fijo = esFijo(el); pedir(); }
      ubicar();
      var ro = w.ResizeObserver ? new ResizeObserver(pedir) : null; if (ro) ro.observe(el);
      w.addEventListener('resize', alCambiarTamano, { passive: true }); w.addEventListener('scroll', pedir, { passive: true });
      return {
        el: el, capa: capa, pedir: pedir,
        quitar: function () {
          w.cancelAnimationFrame(raf); if (ro) ro.disconnect();
          w.removeEventListener('resize', alCambiarTamano); w.removeEventListener('scroll', pedir);
          capa.remove();
        }
      };
    }
    function gorrosDelLogo() {
      // si el sitio volvió a dibujar el logo (Angular al arrancar, cambio de ruta) el gorro se pasa al logo nuevo
      var els = vestirSimbolo() ? [] : $$(cfg.logo);
      if (mismos(els, gorros.map(function (g) { return g.el; }))) { gorros.forEach(function (g) { g.pedir(); }); return; }
      gorros.forEach(function (g) { g.quitar(); });
      gorros = els.map(gorroEsquina);
    }
    gorrosDelLogo();

    // b) favicon navideño
    if (cfg.favicon) {
      var enlaces = $$('link[rel~="icon"]'), creado = null;
      if (!enlaces.length) { creado = d.createElement('link'); creado.rel = 'icon'; d.head.appendChild(creado); enlaces = [creado]; }
      var originales = enlaces.map(function (l) { return [l, l.getAttribute('href'), l.getAttribute('type')]; });
      var poner = function (href, tipo) { if (!vivo) return; enlaces.forEach(function (l) { l.setAttribute('href', href); if (tipo) l.setAttribute('type', tipo); else l.removeAttribute('type'); }); };
      if (cfg.favicon === 'auto') {
        var img = new Image();
        img.onload = function () {
          try {
            var c = d.createElement('canvas'); c.width = c.height = 64; var x = c.getContext('2d');
            x.drawImage(img, 6, 10, 56, 54);
            var h = new Image();
            h.onload = function () { x.imageSmoothingEnabled = false; x.drawImage(h, 0, 0, 42, 39); poner(c.toDataURL('image/png'), 'image/png'); };
            h.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(spriteSVG(GORRO_ESQUINA, COL_ESQUINA, 3));
          } catch (e) { /* favicon de otro dominio: se deja el original */ }
        };
        if (originales[0] && originales[0][1]) img.src = enlaces[0].href;
      } else {
        var href = /^(https?:|data:|\/)/.test(cfg.favicon) ? cfg.favicon : BASE + cfg.favicon;
        poner(href, /\.svg(\?|$)/i.test(href) ? 'image/svg+xml' : /\.png(\?|$)/i.test(href) ? 'image/png' : null);
      }
      limpiar.push(function () {
        originales.forEach(function (o) { if (o[1] != null) o[0].setAttribute('href', o[1]); if (o[2]) o[0].setAttribute('type', o[2]); else o[0].removeAttribute('type'); });
        if (creado) creado.remove();
      });
    }

    // c) saludo de fin de año con un regalo que se abre
    function textos() {
      if (!saludo) return;
      var l = idioma(), t = TEXTOS[l];
      saludo.setAttribute('aria-label', t.aria);
      saludo.setAttribute('lang', l);
      saludo.querySelector('.nv-saludo-titulo').textContent = t.titulo;
      saludo.querySelector('.nv-saludo-msg').textContent = mensaje(l);
      saludo.querySelector('.nv-regalo').setAttribute('aria-label', t.regalo);
      var hp = saludo.querySelector('.nv-saludo-horario');
      var texto = l === 'en' ? (cfg.horarioEn || cfg.horario) : cfg.horario;
      if (hp) {
        if (!texto) hp.hidden = true;
        else {
          hp.hidden = false;
          var pendiente = /^(pendiente|placeholder|pending)$/i.test(texto);
          hp.classList.toggle('nv-pendiente', pendiente);
          hp.innerHTML = '<b></b> ' + (pendiente ? '<i></i>' : '<span></span>');
          hp.querySelector('b').textContent = t.horario;
          (hp.querySelector('i') || hp.querySelector('span')).textContent = pendiente ? t.pendiente : texto;
        }
      }
      saludo.classList.toggle('nv-claro', fondoClaro());
    }
    function abrir(forzar) {
      var b = saludo && saludo.querySelector('.nv-regalo'); if (!b) return;
      var abierto = forzar != null ? forzar : !b.classList.contains('nv-abierto');
      if (abierto && b.classList.contains('nv-abierto')) { b.classList.remove('nv-abierto'); void b.offsetWidth; }
      b.classList.toggle('nv-abierto', abierto);
      b.setAttribute('aria-pressed', abierto ? 'true' : 'false');
    }
    if (cfg.saludo) {
      saludo = d.createElement('aside');
      saludo.className = 'nv-saludo' + (cfg.saludoVariante === 'linea' ? ' nv-linea' : '');
      saludo.setAttribute('data-nosnippet', ''); // que el saludo de temporada no aparezca como resumen en buscadores
      saludo.innerHTML = (cfg.saludoVariante === 'linea' ? '' : brillosSVG()) + '<button type="button" class="nv-regalo" aria-pressed="false">' + regaloSVG() + '</button>' +
        '<div class="nv-saludo-txt"><p class="nv-saludo-titulo"></p><p class="nv-saludo-msg"></p></div>' +
        '<p class="nv-saludo-horario" hidden></p>';
      saludo.querySelector('.nv-regalo').addEventListener('click', function () { abrir(); });
      textos();
      // en pantallas angostas el saludo puede ir en otro lugar (data-saludo-movil), para no empujar el titular
      var mqM = cfg.saludoMovil && w.matchMedia ? w.matchMedia('(max-width: ' + (parseInt(cfg.saludoCorte, 10) || 960) + 'px)') : null;
      // también se vuelve a montar solo si el sitio redibuja su HTML (lo llama revisar())
      montar = function () {
        if (!vivo) return;
        var movil = !!(mqM && mqM.matches);
        var sel = movil ? cfg.saludoMovil : cfg.saludo, pos = movil ? cfg.saludoMovilPosicion : cfg.saludoPosicion;
        if (saludo.isConnected && saludo.getAttribute('data-nv-lugar') === sel + '|' + pos) return;
        var destino = $(sel);
        if (!destino) return;
        destino.insertAdjacentElement(pos, saludo);
        saludo.setAttribute('data-nv-lugar', sel + '|' + pos);
      };
      montar();
      if (mqM) {
        if (mqM.addEventListener) mqM.addEventListener('change', montar); else if (mqM.addListener) mqM.addListener(montar);
        limpiar.push(function () { if (mqM.removeEventListener) mqM.removeEventListener('change', montar); else if (mqM.removeListener) mqM.removeListener(montar); });
      }
      if ('IntersectionObserver' in w) {
        io = new IntersectionObserver(function (es) {
          es.forEach(function (e) {
            if (!e.isIntersecting || abiertoUnaVez) return;
            abiertoUnaVez = true;
            setTimeout(function () { if (vivo) abrir(true); }, quieto() ? 0 : 900);
          });
        }, { threshold: 0.6 });
        io.observe(saludo);
      }
      limpiar.push(function () { if (io) io.disconnect(); saludo.remove(); });
    }
    return {
      idioma: textos,
      tema: textos,
      abrir: abrir,
      revisar: function () { if (!vivo) return; gorrosDelLogo(); if (montar) montar(); },
      info: function () {
        var visibles = gorros.filter(function (g) { return g.el.isConnected && g.capa.style.display !== 'none'; }).length;
        return {
          gorro: gorroSim ? gorroSim.isConnected : visibles > 0,
          tipoGorro: gorroSim ? 'simbolo' : gorros.length ? 'esquina' : 'ninguno',
          saludo: !!(saludo && saludo.isConnected),
          favicon: (($('link[rel~="icon"]') || {}).href || '').slice(0, 60)
        };
      },
      parar: function () {
        vivo = false;
        limpiar.forEach(function (f) { try { f(); } catch (e) { } });
        gorros.forEach(function (g) { g.quitar(); }); gorros = [];
        if (gorroSim) gorroSim.remove();
        gorroSim = null; simActual = null;
      }
    };
  }

  /* ======================================================================
     activación
     ====================================================================== */
  var MODULOS = { nieve: Nieve, neon: Neon, detective: Detective };
  var ORDEN = ['detective', 'nieve', 'neon']; // el gorro va primero para que la nieve se pose sobre él
  var activos = {};
  function pedidos() {
    var v = (root.getAttribute('data-navidad') || '').toLowerCase().trim();
    if (!v || /^(off|no|apagado|false|0)$/.test(v)) return [];
    var lista = v.split(/[\s,]+/);
    return ORDEN.filter(function (n) { return lista.indexOf(n) >= 0; });
  }
  // revisión común: cuando el sitio cambia su HTML se avisa a cada módulo (la primera vez al tiro,
  // después como mucho cada 250 ms). Los cambios que hace la propia capa no cuentan.
  var revUltima = -1e9, revTimer = 0;
  function revisarTodo() {
    revTimer = 0; revUltima = performance.now();
    Object.keys(activos).forEach(function (n) { if (activos[n] && activos[n].revisar) { try { activos[n].revisar(); } catch (e) { } } });
  }
  function pedirRevision() {
    if (revTimer) return;
    var falta = 250 - (performance.now() - revUltima);
    if (falta <= 0) revisarTodo(); else revTimer = setTimeout(revisarTodo, falta);
  }
  var obsDom = w.MutationObserver ? new MutationObserver(function (lista) {
    for (var i = 0; i < lista.length; i++) if (!mutacionDeCapa(lista[i])) { pedirRevision(); return; }
  }) : null;
  // el fondo puede cambiar con una transición (tema claro/oscuro): se mira al cambiar y otra vez al terminar
  var tTema = [];
  function revisarTema() {
    tTema.forEach(clearTimeout);
    tTema = [60, 450, 1100].map(function (ms) {
      return setTimeout(function () { Object.keys(activos).forEach(function (n) { if (activos[n].tema) activos[n].tema(); }); }, ms);
    });
  }
  // clases del sitio, sin las que pone la capa (nv-activa, nv-quieto, nv-pausa)
  function claseSitio(v) { return String(v || '').split(/\s+/).filter(function (c) { return c && !/^nv-/.test(c); }).sort().join(' '); }
  function cambioDeTema(m) {
    if (m.attributeName === 'class') return claseSitio(m.oldValue) !== claseSitio(m.target.getAttribute('class'));
    return m.attributeName === 'data-theme' || m.attributeName === 'style';
  }
  function sincronizar() {
    if (!d.body) return;
    var quiero = pedidos();
    Object.keys(activos).forEach(function (n) {
      if (quiero.indexOf(n) < 0) { activos[n].parar(); delete activos[n]; if (n === 'detective' && activos.nieve) activos.nieve.gorro(); }
    });
    quiero.forEach(function (n) {
      if (activos[n]) return;
      var a = MODULOS[n](); if (a) activos[n] = a;
      if (n === 'detective' && activos.nieve) activos.nieve.gorro();
    });
    root.classList.toggle('nv-activa', quiero.length > 0);
    root.classList.toggle('nv-quieto', quieto());
    if (obsDom) {
      if (quiero.length) obsDom.observe(d.body, { childList: true, subtree: true });
      else { obsDom.disconnect(); clearTimeout(revTimer); revTimer = 0; }
    }
  }
  function reiniciarTodo() {
    root.classList.toggle('nv-quieto', quieto());
    Object.keys(activos).forEach(function (n) { if (activos[n].reiniciar) activos[n].reiniciar(); });
  }
  function iniciar() {
    var q = /[?&]navidad=([^&#]*)/.exec(location.search);
    if (q) root.setAttribute('data-navidad', decodeURIComponent(q[1]).replace(/\+/g, ' ') || 'off');
    else if (!root.hasAttribute('data-navidad') && cfg.desde && cfg.hasta && enVentana(new Date(), cfg.desde, cfg.hasta)) root.setAttribute('data-navidad', cfg.tratamiento);
    sincronizar();
    // el sitio puede poner la clase nv-fuera en <html> cuando la zona con nieve sale de la pantalla:
    // la nieve se detiene (no gasta batería dibujando algo que no se ve) y sigue al quitarla
    var fuera = root.classList.contains('nv-fuera');
    new MutationObserver(function (lista) {
      var cambio = {}, tema = false;
      lista.forEach(function (m) { cambio[m.attributeName] = true; if (cambioDeTema(m)) tema = true; });
      if (cambio['data-navidad']) sincronizar();
      if (cambio.lang && activos.detective) activos.detective.idioma();
      if (tema) revisarTema();
      if (cambio['class'] && root.classList.contains('nv-fuera') !== fuera) {
        fuera = !fuera;
        if (activos.nieve && !d.hidden) { if (fuera) activos.nieve.pausar(); else activos.nieve.reanudar(); }
      }
    }).observe(root, { attributes: true, attributeOldValue: true, attributeFilter: ['data-navidad', 'lang', 'data-theme', 'class', 'style'] });
    // algunos sitios ponen el tema en el <body>
    new MutationObserver(function (lista) {
      for (var i = 0; i < lista.length; i++) if (cambioDeTema(lista[i])) { revisarTema(); return; }
    }).observe(d.body, { attributes: true, attributeOldValue: true, attributeFilter: ['data-theme', 'class', 'style'] });
    if (mq) {
      var alCambiar = function () { reiniciarTodo(); };
      if (mq.addEventListener) mq.addEventListener('change', alCambiar); else if (mq.addListener) mq.addListener(alCambiar);
    }
    d.addEventListener('visibilitychange', function () {
      root.classList.toggle('nv-pausa', d.hidden);
      Object.keys(activos).forEach(function (n) {
        var a = activos[n];
        if (d.hidden) { if (a.pausar) a.pausar(); } else if (a.reanudar && !(n === 'nieve' && fuera)) a.reanudar();
      });
    });
  }

  w.FontTechNavidad = {
    version: '1.1',
    config: cfg,
    activar: function (t) { root.setAttribute('data-navidad', t || cfg.tratamiento); },
    desactivar: function () { root.setAttribute('data-navidad', 'off'); },
    // true = cuadro fijo (como con "reducir movimiento"), false = animado, null = lo que diga el sistema
    quieto: function (v) { quietoForzado = v == null ? null : !!v; reiniciarTodo(); },
    abrirRegalo: function (v) { if (activos.detective) activos.detective.abrir(v); },
    estado: function () {
      var info = {};
      Object.keys(activos).forEach(function (n) { info[n] = activos[n].info ? activos[n].info() : true; });
      return { activos: Object.keys(activos), quieto: quieto(), pestanaOculta: d.hidden, idioma: idioma(), detalle: info };
    },
    enVentana: enVentana,
    gorroSVG: gorroSVG,
    regaloSVG: regaloSVG,
    gorroEsquinaSVG: function (celda) { return spriteSVG(GORRO_ESQUINA, COL_ESQUINA, celda || 2); }
  };

  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
