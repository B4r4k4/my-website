// Builds artifact/index.html (the claude.ai version) from index.html.
// Differences: Google Fonts instead of the local font, no CV download (the sandbox blocks downloads),
// and a claude:search description. Run from the phosphor folder: node tools/build-artifact.cjs
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
let h = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const rep = (a, b) => {
  if (!h.includes(a)) throw new Error('missing: ' + a.slice(0, 70));
  h = h.replace(a, b);
};
rep('<link rel="preload" href="assets/sometype-mono.woff2" as="font" type="font/woff2" crossorigin>',
  '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sometype+Mono:wght@400..700&display=block">');
rep('@font-face{font-family:"Sometype Mono";src:url(assets/sometype-mono.woff2) format("woff2");font-weight:400 700;font-display:block}\n', '');
// The Arabic font also comes from Google Fonts there (the artifact server does not serve .woff2).
h = h.replace(/@font-face\{font-family:"Plex Arabic"[^\n]*\n/g, '');
rep('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sometype+Mono:wght@400..700&display=block">',
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sometype+Mono:wght@400..700&display=block">\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&display=swap">');
h = h.split('"Plex Arabic"').join('"IBM Plex Sans Arabic"');
rep('<meta name="description"', '<meta name="claude:search" content="A dark retro-terminal portfolio for an AI engineer. The page opens on a workshop CRT, dives into its orange screen, then scrolls past a 3D retro computer, four headline figures, a draggable gallery of project screenshots, a career log and contact links. Text decodes from binary as it appears.">\n<meta name="description"');
h = h.replace(/\n\s*<a href="assets\/Mohammed-ElMubarak-CV\.pdf" download[^\n]*<\/a>/g, '');
if (h.includes('Mohammed-ElMubarak-CV')) throw new Error('CV link left');
fs.mkdirSync(path.join(root, 'artifact'), { recursive: true });
fs.writeFileSync(path.join(root, 'artifact', 'index.html'), h);
console.log('artifact/index.html written');
