/*
 * Le langage visuel de Camille's sketchbook, repris de l'app (carnet/app.js, carnet.css)
 * pour le montrer en composants vivants dans l'étude de cas.
 * Tracés, couleurs et calculs de contraste viennent tels quels du code de l'app.
 */
import { css } from 'styled-components';

export const SK = {
  bg: '#F4EFE6', // papier : fond de tous les écrans
  ink: '#6E2A25', // brique : texte, icônes, contours (≈ 9:1 sur le papier)
  soft: '#8A5A55', // encre douce : texte secondaire
  line: '#D9CFC4', // trait léger : séparateurs, pointillés
  hand: "'Grug', 'Space Mono', cursive",
  mono: "'Space Mono', ui-monospace, monospace",
  br: '12px 15px 11px 14px / 14px 11px 15px 12px', // coins jamais parfaits
  ease: 'cubic-bezier(.2,.8,.2,1)',
};

// Les six ronds de l'écran de chargement, aux couleurs des palettes des dessins
export const DOTS = ['#DF6A4C', '#EAA74F', '#E7C636', '#16A99A', '#2E5998', '#AF396F'];

/* Contour tremblé posé sur un élément (comme .rb dans l'app) */
export const roughBorder = (width = '2px') => css`
  position: relative;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border: ${width} solid currentColor;
    border-radius: ${SK.br};
    filter: url(#sk-rough);
    pointer-events: none;
  }
`;

/* Icône au trait : couleur de l'encre, contour tremblé */
export const strokeIcon = css`
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  overflow: visible;
  filter: url(#sk-rough);
`;

/* La police Grug a de petits trous triangulaires au bout de certains traits (k, h, l, b).
   Invisibles en petit, ils se voient en grand. Un contour arrondi de la couleur du texte,
   fait d'ombres nettes et proportionnel à la taille, les comble sans coller les lettres. */
export const handFill = css`
  text-shadow: 0.022em 0.0em 0 currentColor, 0.0191em 0.011em 0 currentColor, 0.011em 0.0191em 0 currentColor, 0.0em 0.022em 0 currentColor, -0.011em 0.0191em 0 currentColor, -0.0191em 0.011em 0 currentColor, -0.022em 0.0em 0 currentColor, -0.0191em -0.011em 0 currentColor, -0.011em -0.0191em 0 currentColor, -0.0em -0.022em 0 currentColor, 0.011em -0.0191em 0 currentColor, 0.0191em -0.011em 0 currentColor;
`;

/* ---------- tracés de l'app ---------- */

export const DOODLES: Record<string, { viewBox: string; paths: string; name: string }> = {
  sparkle: { name: 'étincelle', viewBox: '0 0 24 24', paths: '<path d="M12 2c.6 5 2 7.4 8 10-6 2.6-7.4 5-8 10-.6-5-2-7.4-8-10 6-2.6 7.4-5 8-10z"/>' },
  spiral: { name: 'spirale', viewBox: '0 0 24 24', paths: '<path d="M12 12c0-1 1.5-1.4 2-.4.8 1.6-1 3.4-2.8 3-2.6-.6-3-4-1-5.8 2.6-2.4 7-1 7.6 2.6.7 4-3 7.4-7 6.8"/>' },
  heart: { name: 'cœur', viewBox: '0 0 24 24', paths: '<path d="M12 20s-7-4.4-7-9.4A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.6c0 5-7 9.4-7 9.4z"/>' },
  check: { name: 'coche', viewBox: '0 0 24 24', paths: '<path d="M4 13c2 1.6 3.4 3.4 4.6 6C11 12 15 6.6 21 3"/>' },
  sprig: {
    name: 'brindille',
    viewBox: '0 0 32 40',
    paths:
      '<path d="M10 39c1-9 3-17 9-26M12.4 29C7 28 4 24.6 3.4 19.6c4.8.8 8 4 9 9.4zM15 21.6c-3.6-2.2-4.8-6-3.6-10.4 3.6 2 5 5.8 3.6 10.4zM16.4 22c3.8-2.4 8-2.4 11.6.2-3.6 2.8-8 2.8-11.6-.2zM19 13c1-4 4-6.6 8.4-7-.6 4.2-3.4 6.8-8.4 7z"/>',
  },
};

export const TOOLS = [
  {
    name: 'Procreate',
    paths:
      '<path d="M7.2 5.6c6-.7 12.2-.5 18.3.1 1.1 6.3.9 13-.2 19.6-6.2.8-12.4.7-18.6.1-.8-6.5-.6-13.4.5-19.8z"/><path d="M10.6 21.4c2.8-1.2 4.8-3.6 6.8-6.6 1.5-2.3 3.2-3.9 4.5-4.4-.2 1.7-1.8 4-3.9 6.3-2.1 2.3-4.6 3.9-7.4 4.7z"/><path d="M10.6 21.4c-.4 1-1.3 1.6-2.3 1.9"/>',
  },
  {
    name: 'Figma',
    paths:
      '<path d="M16 5.2h-3.1a3 3 0 0 0 0 6H16z"/><path d="M16 5.2h3a3 3 0 0 1 0 6h-3"/><path d="M16 11.2h-3.1a3 3 0 0 0 0 6H16z"/><circle cx="19" cy="14.2" r="3"/><path d="M16 17.2h-3.1a3 3 0 1 0 3.1 3z"/>',
  },
  {
    name: 'Crayon',
    paths:
      '<path d="M6 26.2l2-6.6L21.4 6.1c1.2-1.2 3.2-1.1 4.4.2 1.2 1.2 1.2 3.1 0 4.3L12.4 24.1z"/><path d="M8 19.6l4.4 4.5"/><path d="M19.2 8.3l4.4 4.4"/><path d="M6 26.2l2.6-.8"/>',
  },
  {
    name: 'Peinture',
    paths:
      '<path d="M25.8 5.2c.9.6 1.1 1.4.5 2.2l-8.6 9.6-2.6-2.4 9-9c.5-.5 1.1-.7 1.7-.4z"/><path d="M15.1 14.6l2.6 2.4c-.2 2.4-1.2 4.2-3 5.4-2 1.4-4.6 1.4-7.6 3.4.6-3.2 1.4-5.6 2.9-7.4 1.4-1.8 3-3 5.1-3.8z"/><path d="M24.5 21c1.2 1.6 1.8 2.6 1.8 3.4a1.8 1.8 0 0 1-3.6 0c0-.8.6-1.8 1.8-3.4z"/>',
  },
];

export const HOURGLASS =
  '<path d="M9 5.4c4.6-.4 9.4-.4 14 .1"/><path d="M9 26.6c4.6.4 9.4.4 14-.1"/><path d="M10.4 5.8c-.2 4.4 2.4 7.6 5.6 10.2 3.2-2.6 5.8-5.8 5.6-10.2"/><path d="M10.4 26.2c-.2-4.4 2.4-7.6 5.6-10.2 3.2 2.6 5.8 5.8 5.6 10.2"/><path d="M13.4 23.4c1.8-.9 3.6-.9 5.4 0"/>';
export const SCISSORS =
  '<circle cx="8.6" cy="22.8" r="3.6"/><circle cx="8.8" cy="9.4" r="3.6"/><path d="M11.8 20.6C17 16.8 21.8 12.4 27 7.6"/><path d="M12 11.6c5 3.6 10 7.8 15 12.6"/>';
export const ARROW = '<path d="M41 24.6c-9.4-.8-20.2.2-31.4-.4"/><path d="M19.4 13.2c-3.8 4-7.4 7.4-10.6 11 3.6 3.2 7 6.8 10.8 10.6"/>';
export const SHARE =
  '<path d="M16 19.6c.2-4.8-.1-9.6.1-14.2"/><path d="M10.8 10.2c1.8-1.7 3.4-3.4 5.3-5 1.8 1.7 3.6 3.3 5.2 5"/><path d="M11.4 14.6H8.2c-.4 4-.2 8 .2 12 5 .3 10.4.2 15.4-.1.3-4 .3-8-.1-11.9h-3.2"/>';
export const DOWNLOAD =
  '<path d="M16.2 5.2c-.3 5.6.1 11.4-.2 16.6"/><path d="M9.6 15.6c2.2 2.2 4.4 4.4 6.6 6.8 2.2-2.4 4.4-4.6 6.6-6.8"/><path d="M7 26.6c6 .4 12 .2 18-.2"/>';
export const TIP_ARROW = '<path d="M3 7c9-5 21-4 30 3 2 2 4 4 6 7"/><path d="M31 17.5l8 .2-1.6-7.6"/>';

// Les doodles des onglets de l'éditeur, dans l'ordre des sept étapes
export const STEP_ICONS = [
  '<path d="M4.5 5.2c5-.4 10-.3 15 .1.3 4.6.2 9.2-.1 13.8-5 .3-10 .2-15-.1-.2-4.6-.2-9.2.1-13.8z"/><path d="M5 16.5l4.5-4.8 3.6 3.6 2.4-2.2 3.8 3.6"/><circle cx="15.5" cy="9" r="1.4"/>',
  '<path d="M12 4.2c-4.6 0-8 3.2-7.8 7.6.2 4.2 3.7 7.6 7.7 7.5 1.4 0 1.9-1 1.4-2-.6-1.2.1-2.4 1.6-2.4h1.9c2.2 0 3.6-1.5 3.3-3.6-.6-4.2-3.8-7.1-8.1-7.1z"/><circle cx="8.6" cy="11" r=".9"/><circle cx="11.4" cy="7.9" r=".9"/><circle cx="15.2" cy="8.6" r=".9"/>',
  '<path d="M7 4.5c3.4-.2 6.7-.2 10 0M7 19.5c3.4.2 6.7.2 10 0M8 4.6c-.2 3.6 3.8 5 4 7.4.2-2.4 4.2-3.8 4-7.4M8 19.4c-.2-3.6 3.8-5 4-7.4.2 2.4 4.2 3.8 4 7.4"/>',
  '<path d="M9.5 17.2V6.3c3-.6 6-1.3 9-1.8v10.4"/><ellipse cx="7.4" cy="17.4" rx="2.3" ry="1.9"/><ellipse cx="16.4" cy="15.2" rx="2.3" ry="1.9"/>',
  '<path d="M11 3.8c.6 3.9 2.4 6 6.2 6.6-3.8.7-5.6 2.8-6.2 6.8-.7-4-2.5-6.1-6.3-6.8 3.8-.6 5.6-2.7 6.3-6.6z"/><path d="M18.4 14.6c.2 1.4.9 2.1 2.2 2.3-1.3.3-2 1-2.2 2.4-.3-1.4-1-2.1-2.3-2.4 1.3-.2 2-.9 2.3-2.3z"/>',
  '<path d="M15.5 7.5l-6.2 6.3c-.9.9-.9 2.2 0 3 .8.8 2.1.8 3 0l6.6-6.8c1.6-1.7 1.6-4.2 0-5.8-1.6-1.6-4.2-1.6-5.8 0L6.3 11c-2.3 2.4-2.3 6 0 8.3 2.3 2.3 6 2.3 8.3 0l4.6-4.7"/>',
  '<path d="M5 19.2l.8-3.9L15.9 5.2c.9-.9 2.1-.9 2.9 0 .8.8.8 2 0 2.8L8.7 18.2l-3.7 1z"/><path d="M14.2 6.9l2.9 2.9"/>',
];
export const STEP_QUESTIONS = [
  'which drawing?',
  'which color?',
  'when?',
  'what were you listening to?',
  'what mood?',
  'any inspiration?',
  'tools & notes',
];

// La cassette dessinée au trait ; les bobines tournent pendant l'écoute
export const K7 = `<g>
  <path d="M11 5h138q6 0 6 6v78q0 6-6 6H11q-6 0-6-6V11q0-6 6-6z"/>
  <path d="M18 14h124v46H18z"/><path d="M26 24h34M100 24h34"/>
  <rect x="46" y="31" width="68" height="22" rx="11"/><path d="M68 42h24"/>
  <g class="reel"><circle cx="61" cy="42" r="7"/><path d="M61 36v12M55.8 39l10.4 6M55.8 45l10.4-6"/></g>
  <g class="reel"><circle cx="99" cy="42" r="7"/><path d="M99 36v12M93.8 39l10.4 6M93.8 45l10.4-6"/></g>
  <path d="M30 95l8-18h84l8 18"/><circle cx="56" cy="87" r="3"/><circle cx="104" cy="87" r="3"/>
  <circle cx="12" cy="12" r="1.6"/><circle cx="148" cy="12" r="1.6"/><circle cx="12" cy="88" r="1.6"/><circle cx="148" cy="88" r="1.6"/>
</g>`;

// Le bouton + : une tache d'encre, un contour qui déborde, une croix tracée à main levée
export const FAB = {
  blob: 'M32 5.5c9.6-.4 18.9 1.3 23.1 7.2 4.3 6 3.8 13.6 3.6 20.6-.2 7.4-.6 14.6-5.9 19.4-5.4 4.9-13.4 5.9-21.3 5.8-7.6-.1-15.6-.9-20.6-6.2C6.1 47 5.4 39.6 5.5 32.3c.1-7 .3-14.4 5.1-19.6C15.6 7.3 23.4 5.9 32 5.5z',
  outline:
    'M33.4 3.9c8.8.2 17.6 2.4 21.6 8.3 3.9 5.8 3.9 13.2 3.9 20.5 0 7.7-.9 15.3-6.6 19.9-5.6 4.6-13.6 5.7-21.2 5.3-7.4-.3-14.9-1.7-19.4-6.8-4.4-5-5-12.4-4.6-19.6.4-6.6 1.1-13.6 6.2-18.2 5-4.5 12.6-9.5 20.1-9.4',
  plus: 'M32.6 20.2c-.5 7.9.3 15.8-.4 23.7M20.6 32.8c7.9-.6 15.7.3 23.5-.4',
};

// Les ambiances : un petit glyphe de la police Grug pour chacune
export const MOODS = [
  { name: 'warm', glyph: '\uE094' },
  { name: 'mysterious', glyph: '\uE0B3' },
  { name: 'night', glyph: '\uE09C' },
  { name: 'cold', glyph: '\uE0C5' },
  { name: 'nature', glyph: '\uE0C2' },
  { name: 'calm', glyph: '\uE0C4' },
  { name: 'bright', glyph: '\uE0BB' },
  { name: 'adventure', glyph: '\uE093' },
  { name: 'soft', glyph: '\uE09F' },
  { name: 'cool', glyph: '\uE0C5' },
];
export const glyphOf = (mood: string) => MOODS.find((m) => m.name === mood)?.glyph ?? '\uE0A8';

/* ---------- hasard stable (même résultat pour une même graine), comme dans l'app ---------- */

const hash = (s: string) => {
  let n = 7;
  for (const c of s) n = (n * 31 + c.charCodeAt(0)) % 100003;
  return n;
};
export const rnd = (s: string, k: number | string) => (hash(`${s}:${k}`) % 1000) / 1000;

export function rng(seed: string) {
  let a = hash(seed) || 1;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Sous chaque onglet de l'éditeur, un petit trait tracé à la main (toujours le même pour une même étape)
export const tabLine = (i: number) => {
  const r = (k: number) => rnd(`onglet${i}`, k) - 0.5;
  return `M2 ${(3.4 + r(1)).toFixed(1)} Q${(9 + r(2) * 4).toFixed(1)} ${(2 + r(3) * 2).toFixed(1)} 14 ${(3.4 + r(4)).toFixed(1)} T26 ${(3.2 + r(5)).toFixed(1)}`;
};

// Un cercle griffonné vite autour d'une inspiration : jamais tout à fait rond, le trait croise son départ
export function scribblePath(seed: string) {
  const R = rng(seed);
  const t0 = R() * 6.283;
  const turns = 1.08 + R() * 0.04;
  const dir = R() < 0.5 ? 1 : -1;
  const w1 = R() * 6.283;
  const w2 = R() * 6.283;
  const sx = 1 + (R() - 0.5) * 0.08;
  const sy = 1 + (R() - 0.5) * 0.08;
  let d = '';
  const n = Math.round(turns * 64);
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const t = t0 + dir * u * turns * 2 * Math.PI;
    const c = Math.cos(t);
    const si = Math.sin(t);
    const r =
      47 * Math.pow(Math.abs(c) ** 4 + Math.abs(si) ** 4, -0.25) +
      2 * Math.sin(3 * t + w1) +
      1.2 * Math.sin(7 * t + w2) +
      4 * Math.max(0, 1 - u / 0.07) ** 2 +
      6 * Math.max(0, (u - 0.86) / 0.14) ** 1.5;
    d += `${i ? ' L' : 'M'}${(50 + r * c * sx).toFixed(1)} ${(50 + r * si * sy).toFixed(1)}`;
  }
  return d;
}

// Trait de séparation entre deux mois : une ondulation douce, avec un ou deux petits trous
export function rulePath(k: number) {
  let s = ((k + 1) * 2654435761) >>> 0;
  const R = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let z = s;
    z = Math.imul(z ^ (z >>> 15), z | 1);
    z ^= z + Math.imul(z ^ (z >>> 7), z | 61);
    return ((z ^ (z >>> 14)) >>> 0) / 4294967296;
  };
  const f1 = 1.5 + R() * 2.5;
  const f2 = 6 + R() * 6;
  const p1 = R() * 6.3;
  const p2 = R() * 6.3;
  const a1 = 1.2 + R();
  const a2 = 0.3 + R() * 0.5;
  const holes: [number, number][] = [];
  const want = R() < 0.5 ? 1 : 2;
  for (let j = 0; holes.length < want && j < 30; j++) {
    const at = 60 + R() * 880;
    const wd = 6 + R() * 9;
    if (holes.every(([h]) => Math.abs(h - at) > 180)) holes.push([at, at + wd]);
  }
  let d = '';
  let pen = false;
  for (let x = 0; x <= 1000; x += 8) {
    if (holes.some(([h0, h1]) => x > h0 && x < h1)) {
      pen = false;
      continue;
    }
    const y = 5 + a1 * Math.sin((x / 1000) * 6.283 * f1 + p1) + a2 * Math.sin((x / 1000) * 6.283 * f2 + p2);
    d += `${pen ? ' L' : ' M'}${x} ${y.toFixed(2)}`;
    pen = true;
  }
  return d.trim();
}

/* ---------- couleurs : l'encre de chaque page, calculée depuis le fond du dessin ---------- */

type RGB = [number, number, number];
const rgbOf = (h: string): RGB => {
  const n = parseInt(h.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
};
const hexOf = (rgb: number[]) => `#${rgb.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
const relLum = (rgb: number[]) => {
  const [r, g, b] = rgb.map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrastRgb = (a: number[], b: number[]) => {
  const x = relLum(a);
  const y = relLum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
export const contrast = (a: string, b: string) => contrastRgb(rgbOf(a), rgbOf(b));

function toHsl([r, g, b]: number[]): RGB {
  r /= 255;
  g /= 255;
  b /= 255;
  const mx = Math.max(r, g, b);
  const mn = Math.min(r, g, b);
  const l = (mx + mn) / 2;
  const d = mx - mn;
  if (!d) return [0, 0, l];
  const h = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, d / (1 - Math.abs(2 * l - 1)), l];
}
function fromHsl(h: number, s: number, l: number): RGB {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const [r, g, b] =
    h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [r, g, b].map((v) => Math.round((v + m) * 255)) as RGB;
}
// la teinte foncée du fond la plus claire qui atteint le contraste voulu (un peu plus saturée pour rester colorée)
function lightestDark(bg: RGB, target: number) {
  const [h, s, l] = toHsl(bg);
  const sMax = Math.min(1, s * 1.5 + 0.05);
  let best: { c: RGB; l: number } | null = null;
  for (let ss = s; ss <= sMax + 1e-9; ss += 0.02)
    for (let ll = l; ll > 0; ll -= 0.004) {
      const c = fromHsl(h, ss, ll);
      if (contrastRgb(bg, c) >= target) {
        if (!best || ll > best.l) best = { c, l: ll };
        break;
      }
    }
  return best;
}
const inkGoesDown = (bg: RGB) => contrastRgb(bg, [0, 0, 0]) >= contrastRgb(bg, [255, 255, 255]);

// L'encre d'une page : toujours la teinte du fond, plus foncée ou plus claire (le sens qui contraste le plus)
export function inkFor(bgHex: string) {
  const bg = rgbOf(bgHex);
  const [h, s, l] = toHsl(bg);
  const down = inkGoesDown(bg);
  if (down) {
    let ink = lightestDark(bg, 5.5);
    if (!ink || ink.l < 0.12) ink = lightestDark(bg, 4.5) || ink;
    return ink ? hexOf(ink.c) : '#000000';
  }
  const tone = (k: number) => fromHsl(h, s, l + ((1 - l) * k) / 200);
  const find = (target: number) => {
    for (let k = 1; k < 200; k++) {
      const c = tone(k);
      if (contrastRgb(bg, c) >= target) return c;
    }
    return null;
  };
  const aaa = find(7);
  if (aaa) return hexOf(aaa);
  const aa = find(4.5);
  return aa ? hexOf(aa) : '#ffffff';
}

// Les traits (contours, icônes) : plus clairs que le texte sous une encre foncée, pour ne pas faire noir
export function edgeFor(bgHex: string, target = 2.4) {
  const bg = rgbOf(bgHex);
  if (!inkGoesDown(bg)) return inkFor(bgHex);
  const e = lightestDark(bg, target);
  return e ? hexOf(e.c) : inkFor(bgHex);
}

// Icônes des listes de la page projet (« Ce que j'ai appris »), reprises de l'app
export const ITEM_ICONS: Record<string, { viewBox: string; paths: string }> = {
  figma: { viewBox: '0 0 32 32', paths: TOOLS[1].paths },
  palette: { viewBox: '0 0 24 24', paths: STEP_ICONS[1] },
  share: { viewBox: '0 0 32 32', paths: SHARE },
  heart: DOODLES.heart,
  music: { viewBox: '0 0 24 24', paths: STEP_ICONS[3] },
  spiral: DOODLES.spiral,
};
