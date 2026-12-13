/* ShareIt reaction marks — geometry shared by every direction.
   Viewbox 24. Silhouettes are drawn once; each direction renders them its own way. */

export const REACTIONS = [
  { key: 'like',  label: 'Like'  },
  { key: 'love',  label: 'Love'  },
  { key: 'fire',  label: 'Fire'  },
  { key: 'boost', label: 'Boost' },
  { key: 'haha',  label: 'Haha'  },
  { key: 'bravo', label: 'Bravo' },
  { key: 'nope',  label: 'Nope'  },
];

export const INK = {
  like:  '#3B68A3',
  love:  '#D9588F',
  fire:  '#E06F1F',
  boost: '#7B5BC9',
  haha:  '#C48600',
  bravo: '#5D7430',
  nope:  '#B6447C',
};

export const FILL = {
  like:  '#95BAE8',
  love:  '#F59CC0',
  fire:  '#FFA765',
  boost: '#B9A8F0',
  haha:  '#FFD36E',
  bravo: '#A8BC76',
  nope:  '#F0A4CC',
};

export const DARK_INK = {
  like:  '#95BAE8',
  love:  '#F59CC0',
  fire:  '#FFA765',
  boost: '#B9A8F0',
  haha:  '#FFD36E',
  bravo: '#A8BC76',
  nope:  '#F0A4CC',
};

/* ---------- silhouettes ---------- */
const HAND = 'M10 20.6V11.2l3.2-7.4a2.3 2.3 0 0 1 4.3 1.5l-.6 4h5a2.4 2.4 0 0 1 2.35 2.85l-1.2 6.5a3.2 3.2 0 0 1-3.15 2.55H10Z';
const FIST = 'M10 11.2H5.6a1.8 1.8 0 0 0-1.8 1.8v5.8a1.8 1.8 0 0 0 1.8 1.8H10Z';

const P = {
  like: { solid: HAND, fist: FIST },
  nope: { solid: HAND, fist: FIST },
  love: {
    solid: 'M12 20.6C5.4 15.9 2.9 12.5 2.9 9.2 2.9 6.4 5.1 4.3 7.8 4.3c1.8 0 3.4.9 4.2 2.4.8-1.5 2.4-2.4 4.2-2.4 2.7 0 4.9 2.1 4.9 4.9 0 3.3-2.5 6.7-9.1 11.4Z',
  },
  fire: {
    solid: 'M12.4 2.8c.4 2.8 1.8 4.4 3.2 5.9 1.4 1.5 2.1 3.2 2.1 5.1 0 3.2-2.6 5.8-5.7 5.8s-5.7-2.6-5.7-5.8c0-1.6.6-3 1.6-4.2.3 1.3 1 2.1 1.9 2.5-.5-3.6.4-6.7 2.6-9.3Z',
    inner: 'M12 12.9c.3 1.6 1.6 2.2 1.6 3.5 0 1-.7 1.7-1.6 1.7s-1.6-.7-1.6-1.7c0-1.3 1.3-1.9 1.6-3.5Z',
  },
  boost: {
    solid: 'M12 2.4c2.7 2.2 4 5.1 4 8.5v5H8v-5c0-3.4 1.3-6.3 4-8.5Z',
    finL: 'M8 12.4 5.2 15.6v3.1L8 17Z',
    finR: 'M16 12.4 18.8 15.6v3.1L16 17Z',
    flame: 'M12 16.9c.9.9.9 2.7 0 3.9-.9-1.2-.9-3 0-3.9Z',
    window: { cx: 12, cy: 8.4, r: 1.5 },
  },
  haha: {
    solid: 'M12 2.6a9.4 9.4 0 1 0 0 18.8 9.4 9.4 0 0 0 0-18.8Z',
    eyeL: 'M7.8 10.2q1.3-1.6 2.6 0',
    eyeR: 'M13.6 10.2q1.3-1.6 2.6 0',
    mouth: 'M7.4 13.4h9.2a4.6 4.6 0 0 1-9.2 0Z',
  },
  bravo: {
    ticks: ['M12 1.8v2.6', 'M7 3.2 8.5 5.4', 'M17 3.2 15.5 5.4'],
  },
};

/* one raised palm, centred on its own origin: 8.4 wide, ~15 tall */
const PALM = 'M-4.4 4.2c-1.2-.4-1.9-1.2-1.9-2.2 0-1 .7-1.7 1.7-1.7.5 0 .9.2 1.2.6v-4.3q0-1.5 1.5-1.5h.3v-1.9a1.45 1.45 0 0 1 2.9 0v1.9h.4v-2.3a1.45 1.45 0 0 1 2.9 0v2.3h.4v-1.9a1.45 1.45 0 0 1 2.9 0v1.9h.3q1.5 0 1.5 1.5v8.8q0 2.6-2.6 2.6H-1.8q-2.6 0-2.6-2.6Z';
const PALM_L = 'translate(8.3 15.2) rotate(24) scale(.62)';
const PALM_R = 'translate(15.7 15.2) rotate(-24) scale(.62)';

/* ---------- direction renderers ---------- */
export const DIRECTIONS = [
  {
    id: 'hairline',
    name: 'Hairline',
    short: 'Line',
    note: 'Single-weight line set at 1.75px with round caps: the app’s existing stroke language, redrawn with one optical size and tighter proportions.',
    render(key, { ink }) {
      const d = P[key];
      const S = `fill="none" stroke="${ink}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"`;
      switch (key) {
        case 'like':  return `<path ${S} d="${d.solid}"/><path ${S} d="${d.fist}"/>`;
        case 'nope':  return `<g transform="translate(0 24) scale(1 -1)"><path ${S} d="${d.solid}"/><path ${S} d="${d.fist}"/></g>`;
        case 'love':  return `<path ${S} d="${d.solid}"/>`;
        case 'fire':  return `<path ${S} d="${d.solid}"/><path ${S} stroke-width="1.5" d="${d.inner}"/>`;
        case 'boost': return `<path ${S} d="${d.solid}"/><path ${S} d="${d.finL}"/><path ${S} d="${d.finR}"/><path ${S} stroke-width="1.5" d="${d.flame}"/><circle ${S} stroke-width="1.6" cx="${d.window.cx}" cy="${d.window.cy}" r="${d.window.r}"/>`;
        case 'haha':  return `<circle ${S} cx="12" cy="12" r="9.2"/><path ${S} stroke-width="1.7" d="${d.eyeL}"/><path ${S} stroke-width="1.7" d="${d.eyeR}"/><path ${S} d="${d.mouth}"/>`;
        case 'bravo': return `<g ${S}><path d="${PALM}" transform="${PALM_L}"/><path d="${PALM}" transform="${PALM_R}"/>${d.ticks.map(t => `<path d="${t}" stroke-width="2"/>`).join('')}</g>`;
      }
      return '';
    },
  },
  {
    id: 'duotone',
    name: 'Duotone',
    short: 'Two-colour print',
    note: 'A solid ink silhouette over a tinted second impression offset beneath it. Hard edges, no gradients: depth from layering, like a two-pass screen print.',
    render(key, { ink, fill, surface }) {
      const d = P[key];
      const body = (fillAttr, accent) => {
        switch (key) {
          case 'like':  return `<path fill="${fillAttr}" d="${d.solid}"/><path fill="${fillAttr}" d="${d.fist}"/>`;
          case 'nope':  return `<g transform="translate(0 24) scale(1 -1)"><path fill="${fillAttr}" d="${d.solid}"/><path fill="${fillAttr}" d="${d.fist}"/></g>`;
          case 'love':  return `<path fill="${fillAttr}" d="${d.solid}"/>`;
          case 'fire':  return `<path fill="${fillAttr}" d="${d.solid}"/><path fill="${accent}" d="${d.inner}"/>`;
          case 'boost': return `<g fill="${fillAttr}"><path d="${d.solid}"/><path d="${d.finL}"/><path d="${d.finR}"/><path d="${d.flame}"/></g><circle fill="${accent}" cx="${d.window.cx}" cy="${d.window.cy}" r="${d.window.r}"/>`;
          case 'haha':  return `<path fill="${fillAttr}" d="${d.solid}"/><path fill="${accent}" d="${d.mouth}"/><g fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round"><path d="${d.eyeL}"/><path d="${d.eyeR}"/></g>`;
          case 'bravo': return `<g fill="${fillAttr}"><path d="${PALM}" transform="${PALM_L}"/><path d="${PALM}" transform="${PALM_R}"/></g><g fill="none" stroke="${accent}" stroke-width="2.6" stroke-linecap="round">${d.ticks.map(t => `<path d="${t}"/>`).join('')}</g>`;
        }
        return '';
      };
      return `<g transform="translate(0 1.8)">${body(fill, surface)}</g>${body(ink, surface)}`;
    },
  },
  {
    id: 'soft3d',
    pick: true,
    name: 'Soft depth',
    short: 'Volume',
    note: 'The restrained Facebook register: one volume per mark, a vertical ink gradient, a rim light on the upper edge, a soft floor shadow. No gloss, no cartoon faces.',
    render(key, { ink, fill, id }) {
      const d = P[key];
      const gid = `g-${id}-${key}`;
      const sid = `s-${id}-${key}`;
      const body = (fillAttr) => {
        switch (key) {
          case 'like':  return `<path fill="${fillAttr}" d="${d.solid}"/><path fill="${fillAttr}" d="${d.fist}"/>`;
          case 'nope':  return `<g transform="translate(0 24) scale(1 -1)"><path fill="${fillAttr}" d="${d.solid}"/><path fill="${fillAttr}" d="${d.fist}"/></g>`;
          case 'love':  return `<path fill="${fillAttr}" d="${d.solid}"/>`;
          case 'fire':  return `<path fill="${fillAttr}" d="${d.solid}"/><path fill="#fff" fill-opacity=".9" d="${d.inner}"/>`;
          case 'boost': return `<g fill="${fillAttr}"><path d="${d.solid}"/><path d="${d.finL}"/><path d="${d.finR}"/><path d="${d.flame}"/></g><circle fill="#fff" fill-opacity=".9" cx="${d.window.cx}" cy="${d.window.cy}" r="${d.window.r}"/>`;
          case 'haha':  return `<path fill="${fillAttr}" d="${d.solid}"/><path fill="#fff" fill-opacity=".9" d="${d.mouth}"/><g fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="2.6" stroke-linecap="round"><path d="${d.eyeL}"/><path d="${d.eyeR}"/></g>`;
          case 'bravo': return `<g fill="${fillAttr}"><path d="${PALM}" transform="${PALM_L}"/><path d="${PALM}" transform="${PALM_R}"/></g><g fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="2.6" stroke-linecap="round">${d.ticks.map(t => `<path d="${t}"/>`).join('')}</g>`;
        }
        return '';
      };
      return `<defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${lighten(ink, 0.24)}"/>
          <stop offset=".5" stop-color="${ink}"/>
          <stop offset="1" stop-color="${darken(ink, 0.2)}"/>
        </linearGradient>
        <filter id="${sid}" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="1.2" stdDeviation="1" flood-color="${darken(ink, 0.45)}" flood-opacity=".32"/>
        </filter></defs>
        <g filter="url(#${sid})">${body(`url(#${gid})`)}</g>
        <g fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1" stroke-linecap="round">${rim(key)}</g>`;
    },
  },
  {
    id: 'arch',
    name: 'Arch stamp',
    short: 'Product shape',
    note: 'Built from the product’s own shape: the arch that every reaction tile in ShareIt already uses. The pictogram is knocked out of a solid arch, so the mark is a stamp, not an icon.',
    render(key, { ink, surface }) {
      const d = P[key];
      const K = 'translate(12 12) scale(.72) translate(-12 -12)';
      const glyph = (fillAttr) => {
        switch (key) {
          case 'like':  return `<g transform="${K}"><path fill="${fillAttr}" d="${d.solid}"/><path fill="${fillAttr}" d="${d.fist}"/></g>`;
          case 'nope':  return `<g transform="${K}"><g transform="translate(0 24) scale(1 -1)"><path fill="${fillAttr}" d="${d.solid}"/><path fill="${fillAttr}" d="${d.fist}"/></g></g>`;
          case 'love':  return `<path fill="${fillAttr}" transform="${K}" d="${d.solid}"/>`;
          case 'fire':  return `<path fill="${fillAttr}" transform="${K}" d="${d.solid}"/>`;
          case 'boost': return `<g fill="${fillAttr}" transform="${K}"><path d="${d.solid}"/><path d="${d.finL}"/><path d="${d.finR}"/><path d="${d.flame}"/></g>`;
          case 'haha':  return `<path fill="${fillAttr}" transform="${K}" d="${d.solid}"/><path fill="${ink}" transform="${K}" d="${d.mouth}"/><g fill="none" stroke="${ink}" stroke-width="1.9" stroke-linecap="round" transform="${K}"><path d="${d.eyeL}"/><path d="${d.eyeR}"/></g>`;
          case 'bravo': return `<g fill="${fillAttr}" transform="${K}"><path d="${PALM}" transform="${PALM_L}"/><path d="${PALM}" transform="${PALM_R}"/></g><g fill="none" stroke="${fillAttr}" stroke-width="2.8" stroke-linecap="round" transform="${K}">${d.ticks.map(t => `<path d="${t}"/>`).join('')}</g>`;
        }
        return '';
      };
      return `<path fill="${ink}" d="M3.1 22.9V11.8a8.9 8.9 0 0 1 17.8 0v11.1Z"/>${glyph(surface)}`;
    },
  },
];

/* ---------- colour helpers ---------- */
function hexToRgb(h) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbToHex([r, g, b]) {
  return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
}
function lighten(h, amt) {
  const [r, g, b] = hexToRgb(h);
  return rgbToHex([r + (255 - r) * amt, g + (255 - g) * amt, b + (255 - b) * amt]);
}
function darken(h, amt) {
  const [r, g, b] = hexToRgb(h);
  return rgbToHex([r * (1 - amt), g * (1 - amt), b * (1 - amt)]);
}

function rim(key) {
  switch (key) {
    case 'love':  return `<path d="M5.6 9.4c.2-1.9 1.6-3.3 3.5-3.3"/>`;
    case 'fire':  return `<path d="M12.6 5.4c.6 2 1.6 3.1 2.5 4.2"/>`;
    case 'boost': return `<path d="M12 4.4c1.4 1.6 2.2 3.4 2.4 5.4"/>`;
    case 'haha':  return `<path d="M6.2 8.6A7.4 7.4 0 0 1 12 5.4"/>`;
    case 'like':  return `<path d="M13 6.4h1.8"/>`;
    case 'nope':  return `<path d="M13 17.6h1.8"/>`;
    case 'bravo': return `<path d="M7.6 6.2 8.2 7.5M16.4 6.2 15.8 7.5"/>`;
  }
  return '';
}
