import { REACTIONS, INK, FILL, DARK_INK, DIRECTIONS } from './marks.js';

const dark = () => document.documentElement.classList.contains('dark');
const inkOf = (k) => (dark() ? DARK_INK[k] : INK[k]);

const ICON = {
  folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3.5 7.2a1.7 1.7 0 0 1 1.7-1.7h3.4l1.9 2.3h8.3a1.7 1.7 0 0 1 1.7 1.7v7.8a1.7 1.7 0 0 1-1.7 1.7H5.2a1.7 1.7 0 0 1-1.7-1.7Z"/></svg>',
  video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8.6"/><path d="M10.4 9.2 15 12l-4.6 2.8Z" stroke-linejoin="round"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2.6 12S6 6.4 12 6.4 21.4 12 21.4 12 18 17.6 12 17.6 2.6 12 2.6 12Z"/><circle cx="12" cy="12" r="2.6"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="8.6" y="8.6" width="11" height="11" rx="2.2"/><path d="M15.4 5.4H6.6a1.2 1.2 0 0 0-1.2 1.2v8.8"/></svg>',
  ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4.6h5.4V10M19.4 4.6 12 12"/><path d="M18.2 14.4v4.2a1.4 1.4 0 0 1-1.4 1.4H5.6a1.4 1.4 0 0 1-1.4-1.4V7.4A1.4 1.4 0 0 1 5.6 6h4.2"/></svg>',
};

function markSvg(dir, key, cls) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24');
  s.setAttribute('aria-hidden', 'true');
  if (cls) s.setAttribute('class', cls);
  s.innerHTML = dir.render(key, {
    ink: inkOf(key),
    fill: FILL[key],
    surface: dark() ? '#1A1A1A' : '#FFFFFF',
    id: dir.id,
  });
  return s;
}

function card(dir, mode) {
  const el = document.createElement('article');
  el.className = 'card';

  const head = document.createElement('div');
  head.className = 'card-top';
  head.innerHTML = `
    <span class="chip">${ICON.folder}Data Engineering</span>
    <span class="chip mono">${ICON.video}VIDEO</span>
    <span class="card-icons">${ICON.eye}${ICON.copy}${ICON.ext}</span>`;

  const title = document.createElement('h3');
  title.textContent = 'Installing Hadoop - Part 2';

  const desc = document.createElement('p');
  desc.className = 'desc';
  desc.textContent = 'Configuring core-site.xml configuration files and user permission management.';

  const thread = document.createElement('div');
  thread.className = 'thread';
  thread.innerHTML = `
    <span class="thread-badge">5</span>
    <div>
      <div class="thread-meta">Thread of 12 steps • Step 5 of 12</div>
      <div class="thread-link">Linked to: Installing Hadoop Part 1 | بلّي نسّخ داكشي</div>
    </div>`;

  const author = document.createElement('div');
  author.className = 'author';
  author.innerHTML = `
    <span class="ava">A</span>
    <span class="name">ADMIN</span>
    <span>·</span>
    <span class="src">youtube.com</span>
    <span class="date">Sep 3</span>`;

  const foot = document.createElement('div');
  foot.className = 'foot';
  if (mode === 'dock') foot.classList.add('roomy');

  const lw = document.createElement('div');
  lw.className = 'lw';

  const pill = document.createElement('button');
  pill.className = 'pill';
  pill.type = 'button';

  const dock = document.createElement('div');
  dock.className = 'dock';

  let previewKey = 'like';
  const paintPill = (key) => {
    pill.innerHTML = '';
    pill.style.setProperty('--ac-ink', inkOf(key));
    pill.style.setProperty('--ac-fill', FILL[key]);
    pill.appendChild(markSvg(dir, key));
    const lb = document.createElement('span');
    lb.className = 'label';
    lb.textContent = REACTIONS.find(r => r.key === key).label;
    pill.appendChild(lb);
  };

  REACTIONS.forEach((r) => {
    const b = document.createElement('button');
    b.className = 'rx';
    b.type = 'button';
    b.setAttribute('aria-label', r.label);
    b.appendChild(markSvg(dir, r.key));
    b.addEventListener('mouseenter', () => {
      dock.querySelectorAll('.rx').forEach(x => x.classList.remove('hv'));
      b.classList.add('hv');
      tip.textContent = r.label;
      const rect = b.getBoundingClientRect();
      const dockRect = dock.getBoundingClientRect();
      tip.style.left = (rect.left - dockRect.left + rect.width / 2) + 'px';
      tip.style.opacity = '1';
      if (mode === 'dock') { previewKey = r.key; paintPill(r.key); }
    });
    dock.appendChild(b);
  });

  const tip = document.createElement('span');
  tip.className = 'tip';
  tip.textContent = 'Like';
  tip.style.left = '24px';

  paintPill('like');

  if (mode === 'dock') {
    dock.appendChild(tip);
    const hovered = dock.querySelectorAll('.rx')[1];
    hovered.classList.add('hv');
    tip.textContent = 'Love';
    tip.style.left = (18 + 36 + 2 + 18) + 'px';
    previewKey = 'love';
    paintPill('love');
    tip.style.opacity = '1';
    lw.appendChild(dock);

  }

  const hint = document.createElement('span');
  hint.className = 'hint';
  hint.textContent = 'Be the first to react';

  const sum = document.createElement('span');
  sum.className = 'sum';
  const tile = document.createElement('span');
  tile.className = 'tile';
  tile.style.setProperty('--ac-fill', FILL['love']);
  tile.appendChild(markSvg(dir, 'love'));
  sum.appendChild(tile);
  sum.append('2 reactions');

  lw.appendChild(pill);
  foot.appendChild(lw);
  foot.appendChild(mode === 'dock' ? hint : hint);

  el.append(head, title, desc, thread, author, foot);
  return el;
}

function compare() {
  const box = document.createElement('section');
  box.className = 'compare-wrap';
  box.innerHTML = '<h2 class="compare-h">All four, one line each</h2><p class="compare-sub">The same seven marks at 26px, every direction in the same row order, so the sets can be judged against each other before scrolling.</p>';
  const grid = document.createElement('div');
  grid.className = 'compare';
  const corner = document.createElement('div');
  corner.className = 'cell corner';
  grid.appendChild(corner);
  REACTIONS.forEach((r) => {
    const h = document.createElement('div');
    h.className = 'cell rh';
    h.textContent = r.label;
    grid.appendChild(h);
  });
  DIRECTIONS.forEach((dir, i) => {
    const n = document.createElement('div');
    n.className = 'cell dir-name';
    n.innerHTML = '<span class="idx">' + String(i + 1).padStart(2, '0') + '</span>' + dir.name + (dir.pick ? '<span class="tag pick">my pick</span>' : '');
    grid.appendChild(n);
    REACTIONS.forEach((r) => {
      const c = document.createElement('div');
      c.className = 'cell';
      c.appendChild(markSvg(dir, r.key));
      grid.appendChild(c);
    });
  });
  box.appendChild(grid);
  return box;
}

function render() {
  const out = document.getElementById('out');
  out.innerHTML = '';
  out.appendChild(compare());
  DIRECTIONS.forEach((dir, i) => {
    const sec = document.createElement('section');
    sec.className = 'dir';
    sec.id = 'dir-' + dir.id;

    const head = document.createElement('div');
    head.className = 'dir-head';
    head.innerHTML = `
      <span class="idx">${String(i + 1).padStart(2, '0')}</span>
      <h2>${dir.name}</h2>
      <span class="tag">${dir.short}</span>${dir.pick ? '<span class="tag pick">my pick</span>' : ''}
      <p class="note">${dir.note}</p>`;

    const strip = document.createElement('div');
    strip.className = 'strip';
    REACTIONS.forEach((r) => {
      const m = document.createElement('div');
      m.className = 'mark';
      m.appendChild(markSvg(dir, r.key));
      const s = document.createElement('span');
      s.textContent = r.label;
      m.appendChild(s);
      strip.appendChild(m);
    });

    const specimens = document.createElement('div');
    specimens.className = 'specimens';

    const s1 = document.createElement('div');
    s1.className = 'spec';
    s1.innerHTML = '<p class="spec-label">Pill, at rest</p>';
    s1.appendChild(card(dir, 'pill'));

    const s2 = document.createElement('div');
    s2.className = 'spec';
    s2.innerHTML = '<p class="spec-label">Dock, open</p>';
    s2.appendChild(card(dir, 'dock'));

    specimens.append(s1, s2);
    sec.append(head, strip, specimens);
    out.appendChild(sec);
  });
}

/* theme */
function setTheme(t) {
  document.documentElement.className = t;
  try { localStorage.setItem('shareit-reactions-theme', t); } catch (e) {}
  document.getElementById('t-light').setAttribute('aria-pressed', String(t === 'light'));
  document.getElementById('t-dark').setAttribute('aria-pressed', String(t === 'dark'));
  render();
}

document.getElementById('t-light').addEventListener('click', () => setTheme('light'));
document.getElementById('t-dark').addEventListener('click', () => setTheme('dark'));

setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
