// All UI and diagram glyphs share a 24 × 24 coordinate system.
const glyphs = {
  expand: '<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
  shrink: '<path d="M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5"/>',
  info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.5"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .5a11.8 11.8 0 0 0-3.73 23c.59.11.8-.26.8-.57v-2.21c-3.29.71-3.98-1.4-3.98-1.4-.54-1.37-1.31-1.74-1.31-1.74-1.07-.73.08-.72.08-.72 1.19.09 1.81 1.22 1.81 1.22 1.06 1.81 2.78 1.29 3.46.98.11-.77.42-1.29.75-1.59-2.62-.3-5.38-1.31-5.38-5.83 0-1.29.46-2.35 1.21-3.18-.12-.3-.52-1.51.12-3.13 0 0 .99-.32 3.25 1.21a11.24 11.24 0 0 1 5.91 0c2.25-1.53 3.24-1.21 3.24-1.21.65 1.62.24 2.83.12 3.13.76.83 1.22 1.89 1.22 3.18 0 4.54-2.77 5.53-5.4 5.82.43.37.8 1.09.8 2.2v3.27c0 .32.21.69.81.57A11.8 11.8 0 0 0 12 .5Z"/>',
  moon: '<path d="M21 13a9 9 0 1 1-10-10 7.3 7.3 0 0 0 10 10Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.2"/><path d="m16 16 5 5"/>',
  close: '<path d="M5 5 19 19M5 19 19 5"/>',
  arrow: '<path d="M3 12h17m-6-6 6 6-6 6"/>',
  external: '<path d="M5 19 19 5M6 5h13v13"/>',
  up: '<path d="M12 21V3m-7 7 7-7 7 7"/>',
  link: '<path d="m8 12 5.5-5.5a4.95 4.95 0 0 1 7 7L17 17M16 12l-5.5 5.5a4.95 4.95 0 0 1-7-7L7 7" transform="rotate(-45 12 12)"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4M2 13.5h20"/>',
  server: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M6.5 6.5h.1m-.1 11h.1M10 6.5h1m-1 11h1"/>',
  wrench: '<path d="M21.6 6.8a6.4 6.4 0 0 1-8.2 8L6.9 21a2.8 2.8 0 0 1-4-4l6.4-6.4a6.4 6.4 0 0 1 8-8l-4.2 4.2.9 3.4 3.4.8z"/>',
  database: '<ellipse cx="12" cy="5.5" rx="8.5" ry="3.5"/><path d="M3.5 5.5v13a8.5 3.5 0 0 0 17 0v-13M3.5 12a8.5 3.5 0 0 0 17 0"/>',
  bot: '<rect x="3" y="6.5" width="18" height="14" rx="3.5"/><path d="M12 2v4M10 2h2M8.5 12v3m7-3v3M1 12v3m22-3v3"/>',
  user: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
  brain: '<path d="M12 5c0-4-6-4-6 0v1a4 4 0 0 0-2.4 6.9A4.1 4.1 0 0 0 6 19c1.5 4.9 6 2.5 6 .1zm0 0c0-4 6-4 6 0v1a4 4 0 0 1 2.4 6.9A4.1 4.1 0 0 1 18 19c-1.5 4.9-6 2.5-6 .1zM12 12c0-2-1-3-3-3m3 6c0-2 1-3 3-3M6 19v-3m12-10v2"/>',
  blocks: '<path d="M3 4h6a3 3 0 1 1 6 0h5v5a3 3 0 1 0 0 6v6h-6a3 3 0 1 0-6 0H3v-6a3 3 0 1 0 0-6z"/>',
  folder: '<path d="M2 6a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zM2 10h20"/>',
  file: '<path d="M4 4q0-2 2-2h8l6 6v12q0 2-2 2H6q-2 0-2-2zM14 2v6h6M8 12h8m-8 4h6"/>',
  code: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5m-3-14-4 18"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  braces: '<path d="M9 2H7a2 2 0 0 0-2 2v5l-3 3 3 3v5a2 2 0 0 0 2 2h2M15 2h2a2 2 0 0 1 2 2v5l3 3-3 3v5a2 2 0 0 1-2 2h-2"/>',
  route: '<path d="M2 12h6q4 0 4-4 0-3 3-3h7m-4-4 4 4-4 4M8 12q4 0 4 4 0 3 3 3h7m-4-4 4 4-4 4"/>',
  shield: '<path d="m12 2 9 4v5q0 7-9 11-9-4-9-11V6zM8 12l3 3 5-6"/>',
  boxes: '<path d="m12 2 5 3v6l-5 3-5-3V5zM7 5l5 3 5-3m-5 3v12M7 11l-5 3v6l5 3 5-3 5 3 5-3v-6l-5-3M2 14l5 3 5-3 5 3 5-3M7 17v6m10-6v6"/>',
  terminal: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m6 9 3 3-3 3m6 0h5"/>',
  box: '<path d="m12 2 10 5.5v10L12 23 2 17.5v-10zM2 7.5 12 13l10-5.5M12 13v10M7 5l10 5.5"/>'
};

function icon(name, size = 20) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"
    aria-hidden="true">${glyphs[name]}</svg>`;
}

function diagram({ kind, nodes, arrows, alt }) {
  const label = (x, y, text) => `<text class="annotation" x="${x}" y="${y}">${text}</text>`;
  const node = (x, i, width = 68) => `
    <g transform="translate(${x} 64)">
      <rect class="box" x="${-width/2}" y="-34" width="${width}" height="68" rx="10"/>
      <g transform="translate(-13 -23)">${icon(nodes[i][0], 26)}</g>
      <text y="22">${nodes[i][1]}</text>
    </g>`;
  const endpoint = (y, i) => `
    <g transform="translate(231 ${y})">
      <rect class="box" width="96" height="36" rx="8"/>
      <g transform="translate(9 9)">${icon(nodes[i][0], 18)}</g>
      <text x="60" y="22">${nodes[i][1]}</text>
    </g>`;
  const point = (x,y,dir=1) => `<path class="tip" transform="translate(${x} ${y}) scale(${dir} 1)" d="M-5-3.5 0 0l-5 3.5"/>`;
  const line = (x1, x2, y, text, both = false) => `
    <path class="wire" d="M${x1} ${y}H${x2}"/>
    ${point(x2,y,Math.sign(x2-x1))}${both ? point(x1,y,-1) : ''}
    ${label((x1+x2)/2, y-9, text)}`;

  let flow;
  if (kind === 'exchange') {
    flow = node(56,0,80) + node(276,1,80) +
      line(106,226,51,arrows[0]) + line(226,106,79,'') + label(166,100,arrows[1]);
  } else if (kind === 'chain') {
    flow = node(39,0) + node(166,1,84) + node(291,2,74) +
      line(78,119,64,arrows[0]) + line(213,249,64,arrows[1]);
  } else {
    flow = node(36,0,62) + node(155,1,74) + endpoint(20,2) + endpoint(72,3) +
      line(73,112,64,arrows[0],true) +
      '<path class="wire" d="M192 64h9q8 0 8-8V46q0-8 8-8h9m-25 26q8 0 8 8v10q0 8 8 8h9"/>' +
      point(226,38) + point(226,90);
  }
  return `<div class="diagram"><svg viewBox="0 0 332 128" role="img" aria-label="${alt}"
    text-anchor="middle" stroke-linecap="round" stroke-linejoin="round">${flow}</svg></div>`;
}
