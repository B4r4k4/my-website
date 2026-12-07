import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Screen placement in raw model coordinates (found by raycasting the glass).
export const SCREEN = { x: -0.015, y: 0.385, z: 0.01 };

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const FONT = '"Sometype Mono", ui-monospace, monospace';

const KEYS = [
  { p: 0, ry: -0.78, rx: 0.16, y: 0, s: 0.94 },
  { p: 1, ry: -0.55, rx: 0.2, y: 0, s: 1 },
  { p: 2, ry: 0.38, rx: 0.12, y: 0, s: 1 },
  { p: 3, ry: -0.22, rx: 0.42, y: -0.02, s: 1 },
  { p: 4.6, ry: -1.05, rx: 0.18, y: 0.2, s: 0.96 },
];
function sample(P) {
  if (P <= KEYS[0].p) return { ...KEYS[0] };
  for (let i = 0; i < KEYS.length - 1; i++) {
    const a = KEYS[i], b = KEYS[i + 1];
    if (P <= b.p) {
      const t = smooth((P - a.p) / (b.p - a.p));
      return { ry: lerp(a.ry, b.ry, t), rx: lerp(a.rx, b.rx, t), y: lerp(a.y, b.y, t), s: lerp(a.s, b.s, t) };
    }
  }
  return { ...KEYS[KEYS.length - 1] };
}
const floppyTarget = (P) => (P < 0.55 ? 0 : P < 1 ? lerp(0, 0.5, (P - 0.55) / 0.45) : P < 1.6 ? lerp(0.5, 1, (P - 1) / 0.6) : 1);
const coinTarget = (P) => clamp((P - 2.35) / 0.65);

/* ---------- live CRT screen ---------- */
function makeScreen() {
  const cv = document.createElement('canvas');
  cv.width = 640; cv.height = 400;
  const g = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  let mode = 'load', glitch = 0;

  // 14 x 13 pixel coin with a "M" mark
  const coin = [];
  for (let y = 0; y < 13; y++) for (let x = 0; x < 14; x++) {
    const d = ((x - 6.5) / 7) ** 2 + ((y - 6) / 6.5) ** 2;
    if (d > 1) continue;
    let col = d > 0.62 ? '#c2500e' : '#ffb347';
    if (d <= 0.62 && x < 6 && y < 4 && d > 0.25) col = '#fff0c9';
    coin.push([x, y, col]);
  }
  const mark = ['X...X', 'XX.XX', 'X.X.X', 'X...X', 'X...X'];
  mark.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === 'X') coin.push([4 + i, 4 + j, '#c2500e']); }));

  function draw(t) {
    g.save();
    g.clearRect(0, 0, 640, 400);
    g.beginPath();
    g.roundRect(6, 6, 628, 388, 46);
    g.clip();
    const bg = g.createRadialGradient(320, 200, 10, 320, 200, 380);
    bg.addColorStop(0, '#4a1a06');
    bg.addColorStop(1, '#120400');
    g.fillStyle = bg;
    g.fillRect(0, 0, 640, 400);
    g.fillStyle = '#ffb36b';
    g.shadowColor = '#ff5a10';
    g.shadowBlur = 14;
    if (mode === 'load') {
      g.textAlign = 'left';
      g.font = `700 42px ${FONT}`;
      g.fillText('> LOAD CV', 104, 140);
      g.fillText('> READY', 104, 200);
      if (Math.floor(t * 2) % 2 === 0) g.fillRect(106, 228, 24, 8);
      g.font = `500 20px ${FONT}`;
      g.globalAlpha = 0.7;
      g.fillText('DSK CV_2026  64K OK', 106, 318);
      g.globalAlpha = 1;
    } else if (mode === 'logo') {
      g.textAlign = 'center';
      g.font = `700 64px ${FONT}`;
      g.fillText('M.ELMUBARAK', 320, 205);
      g.font = `500 22px ${FONT}`;
      g.globalAlpha = 0.75;
      g.fillText('SECURE AI ENGINEER  v16.0', 320, 252);
      g.globalAlpha = 1;
      for (let i = 0; i < 4; i++) {
        g.save();
        g.translate(320 + (i - 1.5) * 34, 300);
        g.transform(1, 0, -0.5, 1, 0, 0);
        g.fillRect(-11, -13, 22, 26);
        g.restore();
      }
    } else {
      g.shadowBlur = 6;
      const cols = 22, cell = 13, x0 = 320 - (cols * cell) / 2, base = 318;
      for (let i = 0; i < cols; i++) {
        const d = (i - (cols - 1) / 2) / ((cols - 1) / 2);
        const n = Math.max(0, Math.round((1 - d * d) * (9 + 3 * Math.sin(9 * t + 1.7 * i) + 2 * Math.sin(13.3 * t + 0.6 * i))));
        for (let k = 0; k < n; k++) {
          g.fillStyle = k < n * 0.35 ? '#ffd27a' : k < n * 0.7 ? '#ff8a3d' : '#d8380c';
          g.fillRect(x0 + i * cell, base - (k + 1) * cell, cell - 1, cell - 1);
        }
      }
      const cx = 320 - 7 * 12, cy = 118 + 2 * Math.sin(t * 3);
      g.shadowBlur = 10;
      coin.forEach(([x, y, col]) => { g.fillStyle = col; g.fillRect(cx + x * 12, cy + y * 12, 12, 12); });
      g.fillStyle = '#ffb36b';
      g.shadowBlur = 14;
      g.textAlign = 'center';
      g.font = `700 26px ${FONT}`;
      g.fillText('1UP  HIRE ME', 320, 352);
    }
    g.shadowBlur = 0;
    g.fillStyle = 'rgba(0,0,0,.35)';
    const off = (t * 30) % 4;
    for (let y = off - 4; y < 400; y += 4) g.fillRect(0, y, 640, 1.6);
    const vg = g.createRadialGradient(320, 200, 120, 320, 200, 400);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,.6)');
    g.fillStyle = vg;
    g.fillRect(0, 0, 640, 400);
    if (glitch > 0.02) {
      for (let i = 0; i < 10; i++) {
        g.fillStyle = `rgba(255,${(100 + Math.random() * 80) | 0},30,${glitch * 0.6})`;
        g.fillRect(Math.random() * 640 - 100, Math.random() * 400, Math.random() * 300 + 60, Math.random() * 10 + 2);
      }
      glitch *= 0.9;
    }
    g.restore();
    tex.needsUpdate = true;
  }
  return {
    tex, draw,
    setMode(m) { if (m !== mode) { mode = m; glitch = 1; } },
    get glitch() { return glitch; },
  };
}

function floppyLabel() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 256;
  const g = cv.getContext('2d');
  g.fillStyle = '#1c1a19'; g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#9a958e'; g.fillRect(70, 0, 116, 78);       // metal shutter
  g.fillStyle = '#5c5853'; g.fillRect(150, 12, 22, 52);
  g.fillStyle = '#ff8a3d'; g.fillRect(22, 112, 212, 128);    // label
  g.fillStyle = '#f2ede6'; g.fillRect(22, 112, 212, 32);
  g.fillStyle = '#101010'; g.font = `700 20px ${FONT}`; g.textAlign = 'center';
  g.fillText('M.ELMUBARAK', 128, 135);
  g.font = `700 26px ${FONT}`; g.fillText('CV_2026', 128, 184);
  g.font = `500 16px ${FONT}`; g.fillText('64K  SECURE', 128, 220);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.center.set(0.5, 0.5);
  tex.rotation = Math.PI;
  return tex;
}

export async function initScene({ canvas, stage, getP, isMobile, reduced }) {
  await document.fonts.load(`700 42px ${FONT}`).catch(() => {});
  // Phones: render at 1.5x at most (a 3x screen would otherwise draw 4x the pixels), and skip MSAA on
  // dense screens where it is barely visible. If frames still run slow, the resolution steps down to 1x.
  const mob = isMobile();
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mob || devicePixelRatio < 2, alpha: true, powerPreference: 'high-performance' });
  let dpr = Math.min(devicePixelRatio, mob ? 1.5 : 2);
  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;

  const key = new THREE.DirectionalLight(0xffe1c4, 2.4); key.position.set(-1.6, 2.4, 2.2);
  const rim = new THREE.DirectionalLight(0xff8a3d, 2.2); rim.position.set(2.2, 1.2, -1.8);
  const fill = new THREE.DirectionalLight(0xff9d5c, 0.6); fill.position.set(1.5, -0.4, 2);
  scene.add(key, rim, fill, new THREE.AmbientLight(0x6b3a20, 0.6));

  const camera = new THREE.PerspectiveCamera(26, 1, 0.01, 50);
  const pc = new THREE.Group();
  pc.rotation.order = 'YXZ';
  const raw = new THREE.Group();
  raw.position.set(0.004, -0.2985, -0.045);
  pc.add(raw);
  scene.add(pc);

  // live screen
  const screenTex = makeScreen();
  const geo = new THREE.PlaneGeometry(0.43, 0.252, 24, 16);
  const v0 = -0.01;
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i), v = pos.getY(i);
    pos.setZ(i, 0.0958 - 0.66 * u * u - 0.87 * (v + v0 + 0.028) ** 2 + 0.0035);
  }
  geo.computeVertexNormals();
  const screen = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: screenTex.tex, transparent: true, toneMapped: false }));
  screen.position.set(SCREEN.x, SCREEN.y, SCREEN.z);
  screen.rotation.x = -0.199;
  screen.translateY(v0);
  const glow = new THREE.PointLight(0xff6a1a, 0.45, 1.4, 1.6);
  glow.position.set(SCREEN.x, SCREEN.y - 0.05, 0.35);
  raw.add(screen, glow);

  // floppy disk
  const floppy = new THREE.Mesh(
    new THREE.BoxGeometry(0.112, 0.0045, 0.116),
    (() => {
      const body = new THREE.MeshStandardMaterial({ color: 0x1c1a19, roughness: 0.55 });
      const top = new THREE.MeshStandardMaterial({ map: floppyLabel(), roughness: 0.55 });
      return [body, body, top, body, body, body];
    })()
  );
  raw.add(floppy);

  // coin + slot
  const coinG = new THREE.Group();
  const coin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.042, 0.008, 48),
    new THREE.MeshStandardMaterial({ color: 0xffb347, metalness: 1, roughness: 0.28, emissive: 0x3a1200 })
  );
  coin.rotation.x = Math.PI / 2;
  coinG.add(coin);
  coinG.visible = false;
  raw.add(coinG);
  let topY = 0.597;

  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const onModel = (gltf) => {
    raw.add(gltf.scene);
    scene.updateMatrixWorld(true);
    const o = raw.localToWorld(new THREE.Vector3(-0.02, 2, -0.12));
    const dir = raw.localToWorld(new THREE.Vector3(-0.02, 1, -0.12)).sub(o).normalize();
    const rc = new THREE.Raycaster(o, dir);
    const hit = rc.intersectObject(gltf.scene, true)[0];
    if (hit) topY = raw.worldToLocal(hit.point.clone()).y;
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.004, 0.03), new THREE.MeshStandardMaterial({ color: 0x8d877f, roughness: 0.6 }));
    bezel.position.set(-0.02, topY + 0.002, -0.12);
    const slotM = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.005, 0.011), new THREE.MeshBasicMaterial({ color: 0x050505 }));
    slotM.position.set(-0.02, topY + 0.0025, -0.12);
    raw.add(bezel, slotM);
    window.__pcModel = { THREE, raw, model: gltf.scene, screen, scene };
  };
  // The binary .glb is fetched directly. Hosts that do not serve .glb (the claude.ai artifact)
  // fall back to the base64 copy in pc-model.js, which is slower to decode.
  const loadBin = () => fetch('assets/pc.glb')
    .then((r) => { if (!r.ok) throw new Error('glb ' + r.status); return r.arrayBuffer(); })
    .catch(() => import('./assets/pc-model.js').then(({ default: b64 }) => Uint8Array.from(atob(b64), (ch) => ch.charCodeAt(0)).buffer));
  loadBin()
    .then((buf) => loader.parseAsync(buf, ''))
    .then(async (gltf) => {
      // Build the shaders off the main thread where the browser allows it, so the first frame does not stall.
      if (renderer.compileAsync) await renderer.compileAsync(gltf.scene, camera, scene).catch(() => {});
      onModel(gltf);
    })
    .catch((e) => console.warn('Model failed to load', e));

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    const a = w / h, mob = isMobile();
    const dist = mob ? (a >= 1 ? 2.75 : 3.0) : (a < 0.75 ? 3.45 : 3.05);
    camera.aspect = a;
    camera.position.set(0, 0.34 * dist, dist);
    camera.lookAt(0, mob ? -0.02 : -0.03, 0);
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(canvas);
  resize();

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(stage);

  const st = { ...sample(-1), f: 0, c: 0 };
  let last = performance.now(), drawAcc = 1, slowT = 0, slowN = 0;
  function frame(tNow) {
    requestAnimationFrame(frame);
    const dt = Math.min(64, tNow - last);
    last = tNow;
    if (!visible) return;
    const t = tNow / 1000;
    const P = getP();
    // The computer is still off-screen while the statement is shown (P < 0): draw nothing yet.
    if (P < -0.05) return;
    // Adaptive resolution: over each ~1.5 s of drawn frames, if they average slower than ~40 fps, lower it.
    slowT += dt; slowN++;
    if (slowT > 1500) {
      if (slowT / slowN > 25 && dpr > 1) { dpr = Math.max(1, dpr - 0.25); renderer.setPixelRatio(dpr); resize(); }
      slowT = 0; slowN = 0;
    }
    const k = 1 - Math.pow(1 - 0.085, dt / 16.7);
    const k2 = 1 - Math.pow(1 - 0.085 * 1.3, dt / 16.7);
    const tg = sample(P);
    st.ry += (tg.ry - st.ry) * k;
    st.rx += (tg.rx - st.rx) * k;
    st.y += (tg.y - st.y) * k;
    st.s += (tg.s - st.s) * k;
    st.f += (floppyTarget(P) - st.f) * k2;
    st.c += (coinTarget(P) - st.c) * k2;

    const idle = reduced ? 0 : 1;
    pc.rotation.set(st.rx, st.ry, 0.012 * Math.sin(0.9 * t) * idle);
    pc.position.y = st.y + 0.012 * Math.sin(1.4 * t) * idle;
    pc.scale.setScalar(st.s);

    // floppy
    const h = 1 - clamp(2 * st.f), ins = clamp(2 * (st.f - 0.5));
    floppy.visible = st.f < 0.995;
    floppy.position.set(0.205, 0.054 + 0.13 * h + 0.008 * Math.sin(2 * t) * h * idle, 0.43 + 0.058 + 0.16 * h - 0.136 * ins);
    floppy.rotation.set(0.55 * h, -0.35 * h, 0.12 * h);

    // coin
    const c = st.c;
    coinG.visible = c > 0.002 && c < 0.97;
    coinG.position.set(-0.02, topY + 0.3 - 0.34 * c * c, -0.12);
    coinG.rotation.y = 6 * (1 - c);

    screenTex.setMode(P < 1.55 ? 'load' : P < 2.6 ? 'logo' : 'coin');
    glow.intensity = 0.45 + 0.1 * Math.sin(7 * t) + screenTex.glitch * 0.8;

    drawAcc += dt;
    if (drawAcc > (mob ? 66 : 41)) { drawAcc = 0; screenTex.draw(t); } // each redraw re-uploads the screen texture
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
}
