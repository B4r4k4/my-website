/* M.ELMUBARAK · PHOSPHOR theme. Page logic: loader, hero dive, CRT stage, 3D computer, selected work.
   A classic script (not a module) so the page also runs when index.html is opened straight from disk. */
(() => {
'use strict';
const { gsap, ScrollTrigger, ScrambleTextPlugin, Lenis, Flickity } = window;
gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);
window.__booted = true;
document.documentElement.classList.replace('no-js', 'js'); // booted after the 7 s fallback on a slow network: restore the full page

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const easeInOutQuart = (x) => (x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const now = () => performance.now();

history.scrollRestoration = 'manual';
scrollTo(0, 0);
const setVh = () => document.documentElement.style.setProperty('--vh', innerHeight * 0.01 + 'px');
setVh();
addEventListener('resize', setVh);

/* ---------------- text splitting + binary decode ---------------- */
// Arabic letters join, so an Arabic word decodes as one unit; Latin decodes letter by letter.
const ARABIC = /[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]/;
function split(el) {
  if (el._chars) return el._chars;
  const chars = [];
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span');
          w.className = 'w';
          for (const ch of ARABIC.test(p) ? [p] : p) {
            const c = document.createElement('span');
            c.className = 'c';
            c.dataset.o = ch;
            c.textContent = ch;
            w.appendChild(c);
            chars.push(c);
          }
          frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.classList.contains('w')) chars.push(...n.children); // already split
      else if (n.nodeType === 1 && !(n instanceof SVGElement) && n.tagName !== 'BR') walk(n);
    });
  };
  walk(el);
  el._chars = chars;
  return chars;
}
$$('[data-d],[data-split]').forEach(split);

const SCR = { speed: 0, chars: '01', tweenLength: false };
function showAll(chars) {
  gsap.killTweensOf(chars);
  chars.forEach((c) => (c.textContent = c.dataset.o));
  gsap.set(chars, { opacity: 1 });
}
function decode(el, S = +el.dataset.d || 0.02, o = {}) {
  const chars = split(el);
  el._shown = true;
  if (reduced) return showAll(chars);
  gsap.killTweensOf(chars);
  gsap.set(chars, { opacity: 0 });
  gsap.to(chars, { duration: o.dur ?? 0.3, stagger: S, scrambleText: { text: '{original}', ...SCR, revealDelay: o.rd ?? 0.2 } });
  gsap.set(chars, { opacity: 1, stagger: S });
}
function rescramble(chars, delay = 0) {
  return chars.map((c, i) => setTimeout(() => {
    gsap.set(c, { opacity: 1 });
    gsap.to(c, { duration: 0.3, scrambleText: { text: c.dataset.o, ...SCR, revealDelay: 0.2 } });
  }, delay + 20 * i));
}
$$('[data-hover-scramble]').forEach((el) => {
  el.addEventListener('mouseenter', () => { if (!reduced && el._shown) rescramble(split(el)); });
});

/* ---------------- smooth scroll ---------------- */
const lenis = new Lenis({ duration: 1 });
window.__lenis = lenis; // cases.js pauses smooth scroll while a case study is open
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
lenis.stop();

/* ---------------- cursor bubble ---------------- */
const bubble = $('.bubble'), bubbleT = $('.bubble-t');
let mx = -200, my = -200, bx = -200, by = -200, bubbleText = null, bubbleOff = false, dragging = false;
addEventListener('pointermove', (e) => {
  mx = e.clientX; my = e.clientY;
  const t = e.target.closest && e.target.closest('[data-cursor-bubble-text]');
  const off = t && t.id === 'carousel' && !t.classList.contains('flickity-enabled'); // narrow window: plain list, nothing to drag
  setBubble(t && !t.hidden && !off ? t.dataset.cursorBubbleText : null);
}, { passive: true });
function setBubble(text) {
  if (bubbleOff) text = null;
  if (text === bubbleText) return;
  bubbleText = text;
  if (!text) { bubble.classList.remove('on'); return; }
  bubbleT.textContent = text;
  bubble.classList.add('on');
  if (!reduced) gsap.fromTo(bubbleT, { scrambleText: { text: '' } }, { duration: 0.8, delay: 0.4, scrambleText: { text, speed: 0.8, chars: '01' } });
}
gsap.ticker.add((time, dt) => {
  const k = 1 - Math.pow(1 - (dragging ? 0.75 : 0.15), dt / 16.67);
  bx += (mx - bx) * k; by += (my - by) * k;
  bubble.style.transform = `translate(${bx + 18}px, ${by + 18}px)`;
});

/* ---------------- menu ---------------- */
const menu = $('#menu'), tab = $('.menu-tab'), list = $('#menu-list');
let menuOpen = false, menuTimers = [];
function openMenu() {
  if (menuOpen) return;
  menuOpen = true;
  autoDive && autoDive.pause();
  menu.classList.add('open');
  tab.setAttribute('aria-expanded', 'true');
  const chars = $$('.c', list);
  menuTimers.forEach(clearTimeout);
  if (reduced) { showAll(chars); return; }
  gsap.set(chars, { opacity: 0 });
  menuTimers = rescramble(chars, 400);
}
function closeMenu() {
  if (!menuOpen) return;
  menuOpen = false;
  if (autoDive && heroState === 'idle') autoDive.restart(true);
  menu.classList.remove('open');
  tab.setAttribute('aria-expanded', 'false');
  menuTimers.forEach(clearTimeout);
}
if (matchMedia('(hover: hover)').matches) {
  menu.addEventListener('mouseenter', openMenu);
  menu.addEventListener('mouseleave', closeMenu);
}
tab.addEventListener('click', () => (menuOpen ? closeMenu() : openMenu()));
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

/* ---------------- CRT boot text ---------------- */
const hero = $('#hero'), boot = $('#boot');
function placeBoot() {
  const vw = hero.clientWidth, vh = hero.clientHeight;
  if (!vw || !vh) return; // not laid out yet (slow phone load): the observer below places it once it is
  const s = Math.max(vw / 1920, vh / 1080);
  const ox = (vw - 1920 * s) / 2, oy = (vh - 1080 * s) / 2;
  const rtl = document.documentElement.dir === 'rtl'; // Arabic lines hang from the screen's right edge
  Object.assign(boot.style, {
    left: ox + (rtl ? 1125 : 790 + 30) * s + 'px',
    transform: rtl ? 'translateX(-100%)' : '',
    top: oy + (368 + 40) * s + 'px',
    fontSize: Math.max(7, 19 * s) + 'px',
  });
}
placeBoot();
addEventListener('resize', placeBoot);
if ('ResizeObserver' in window) new ResizeObserver(placeBoot).observe(hero);
const T = (k, fallback) => (window.I18N && I18N.s(k)) || fallback;
let bootGen = 0;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function renderBoot(lines) {
  boot.innerHTML = lines.map((l) => (l.startsWith('>') ? '<span class="pr">&gt;</span>' + esc(l.slice(1)) : esc(l))).join('\n') + '<span class="cur">_</span>';
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function typeBoot() {
  const g = ++bootGen;
  const BOOT_LINES = T('boot', ['> booting secure ai...', '> loading m.elmubarak...', '> ready.']);
  if (reduced) { renderBoot(BOOT_LINES); return; }
  const done = [];
  for (const line of BOOT_LINES) {
    done.push('');
    for (let i = 1; i <= line.length; i++) {
      if (g !== bootGen) return;
      done[done.length - 1] = line.slice(0, i);
      renderBoot(done);
      await sleep(34);
    }
    await sleep(260);
  }
}

/* ---------------- hero: dive in, come back ---------------- */
const loopWrap = $('.loop'), loopV = $('.loop-v'), diveWrap = $('.dive'), diveV = $('.dive-v'), retV = $('.ret-v'), shade = $('.shade');
const clickL = $('.click-layer'), lines = $$('.hl-line'), corner = $('.corner'), skip = $('.skip'), hair = $('.hairline');
const aboutT = $('.about-t'), aboutChars = () => split(aboutT); // re-split after a language switch
let heroState = 'loading'; // loading | idle | diving | landing | done | returning
let timers = [], autoDive = null, doneAt = 0, landFast = false;
const later = (s, fn) => { const t = gsap.delayedCall(Math.max(0, s), fn); timers.push(t); return t; };
const clearTimers = () => { timers.forEach((t) => t.kill()); timers = []; };
const play = (v) => { const p = v.play(); if (p) p.catch(() => {}); };
// The dive video starts downloading only once the hero loop can play (or after 2.5 s), so the first screen gets the bandwidth.
function preloadDive() {
  if (diveV.preload !== 'none') return;
  diveV.preload = 'auto';
  diveV.load();
}
if (loopV.readyState >= 4) preloadDive();
else { loopV.addEventListener('canplaythrough', preloadDive, { once: true }); setTimeout(preloadDive, 2500); }

function startScroll(delay = 0) {
  later(delay, () => { lenis.start(); doneAt = now(); heroState = 'done'; });
  if (retV.preload === 'none') { retV.preload = 'auto'; retV.load(); }
  gsap.delayedCall(delay + 0.3, load3D);
}
function startDive() {
  if (heroState !== 'idle') return;
  heroState = 'diving';
  try { sessionStorage.setItem('mx-seen', '1'); } catch (e) {}
  autoDive && autoDive.kill();
  prefetch3D();
  clickL.hidden = true;
  bubbleOff = true; setBubble(null);
  gsap.set(aboutChars(), { opacity: 0 });
  if (reduced) {
    gsap.to(hero, { autoAlpha: 0, duration: 0.6, onComplete: hideHero });
    later(0.6, () => { showAll(aboutChars()); });
    startScroll(0.6);
    return;
  }
  diveV.style.visibility = 'visible';
  retV.style.visibility = 'hidden';
  gsap.set(shade, { opacity: 1 });
  diveV.currentTime = 0;
  play(diveV);
  gsap.to(diveWrap, { opacity: 1, duration: 0.45, ease: 'sine.inOut', onComplete: () => later(0.6, () => { loopWrap.style.visibility = 'hidden'; loopV.pause(); }) });
  gsap.to(shade, { opacity: 0, duration: 1.8, delay: 0.35, ease: 'sine.inOut' });
  gsap.to(boot, { autoAlpha: 0, duration: 0.35 });
  gsap.to(lines[0], { xPercent: -100, duration: 1.5, ease: 'power4.in' });
  gsap.to(lines[1], { xPercent: 100, duration: 1.5, ease: 'power4.in' });
  gsap.to([corner, hair, skip], { autoAlpha: 0, duration: 1.5, ease: 'power4.in' });
  const dur = isFinite(diveV.duration) && diveV.duration ? diveV.duration : 6.16;
  later(dur - 1, () => land(false));
}
function land(fast) {
  if (heroState !== 'diving') return;
  heroState = 'landing';
  clearTimers();
  if (fast) {
    showAll(aboutChars());
    gsap.to(hero, { autoAlpha: 0, duration: 0.8, ease: 'power2.inOut', onComplete: hideHero });
    startScroll(0);
  } else {
    decode(aboutT, 0.015, { dur: 0.15, rd: 0.15 });
    gsap.to(hero, { autoAlpha: 0, duration: 2, ease: 'none', delay: 0.5, onComplete: hideHero });
    startScroll(1.5);
  }
}
function hideHero() {
  hero.style.display = 'none';
  bubbleOff = false;
  diveV.pause(); retV.pause(); loopV.pause();
}
function skipIntro() {
  if (heroState !== 'idle') return;
  heroState = 'landing';
  try { sessionStorage.setItem('mx-seen', '1'); } catch (e) {}
  autoDive && autoDive.kill();
  clickL.hidden = true;
  bubbleOff = true; setBubble(null);
  gsap.to([loopWrap, ...lines, corner, skip, hair, boot], { autoAlpha: 0, duration: 1, ease: 'power4.inOut' });
  gsap.to(hero, { autoAlpha: 0, duration: 1, ease: 'power4.inOut', onComplete: hideHero });
  showAll(aboutChars());
  gsap.fromTo(aboutT, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1, ease: 'power4.inOut' });
  startScroll(0);
}
function toIdle() {
  clickL.hidden = false;
  bubbleOff = false;
  heroState = 'idle';
}
function returnToHero() {
  if (heroState !== 'done') return;
  heroState = 'returning';
  lenis.stop();
  lenis.scrollTo(0, { immediate: true, force: true });
  clearTimers();
  const parts = [hero, diveWrap, shade, loopWrap, ...lines, corner, skip, hair, boot, aboutT];
  gsap.killTweensOf(parts);
  gsap.set(aboutT, { autoAlpha: 1 });
  hero.style.display = '';
  gsap.fromTo(hero, { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.6 : 0.5, ease: 'sine.inOut' });
  gsap.set(loopWrap, { autoAlpha: 1 });
  loopWrap.style.visibility = 'visible';
  loopV.pause();
  loopV.currentTime = 0;
  gsap.set(lines, { autoAlpha: 1 });
  gsap.set(lines[0], { xPercent: -100 });
  gsap.set(lines[1], { xPercent: 100 });
  gsap.set([corner, skip, hair, boot], { autoAlpha: 0 });
  const arrive = () => {
    play(loopV);
    gsap.to(lines, { xPercent: 0, duration: reduced ? 0 : 1.5, ease: 'power4.out' });
    gsap.to([corner, skip, hair], { autoAlpha: 1, duration: 0.8 });
    decode(corner);
    placeBoot();
    gsap.to(boot, { autoAlpha: 1, duration: 0.4 });
    typeBoot();
    toIdle();
  };
  if (reduced) { gsap.set(diveWrap, { opacity: 0 }); arrive(); return; }
  gsap.set(diveWrap, { opacity: 1 });
  diveV.style.visibility = 'hidden';
  retV.style.visibility = 'visible';
  gsap.set(shade, { opacity: 0 });
  retV.playbackRate = 1.4;
  retV.currentTime = 1.0;
  play(retV);
  const rd = ((isFinite(retV.duration) && retV.duration ? retV.duration : 6.16) - 1) / 1.4;
  later(rd - 1.7, () => gsap.to(shade, { opacity: 1, duration: 1.6, ease: 'sine.inOut' }));
  later(rd - 0.55, arrive);
  later(rd - 0.45, () => gsap.to(diveWrap, { opacity: 0, duration: 0.45, ease: 'sine.inOut', onComplete: () => retV.pause() }));
}

clickL.addEventListener('click', startDive);
skip.addEventListener('click', (e) => { e.preventDefault(); skipIntro(); });

/* intent: wheel / swipe / keys */
const atTop = () => (lenis.scroll ?? scrollY) <= 2;
const canGoBack = () => heroState === 'done' && now() - doneAt > 700 && atTop();
function intent(dir) {
  if (dir > 0) {
    if (heroState === 'idle') startDive();
    else if (heroState === 'diving' && diveV.currentTime > 3.2) land(true);
  } else if (dir < 0 && canGoBack()) returnToHero();
}
addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) > 2) intent(Math.sign(e.deltaY)); }, { passive: true });
let ty = null;
addEventListener('touchstart', (e) => { ty = e.touches[0].clientY; }, { passive: true });
addEventListener('touchmove', (e) => {
  if (ty === null) return;
  const dy = e.touches[0].clientY - ty;
  if (Math.abs(dy) > 30) { intent(dy < 0 ? 1 : -1); ty = null; }
}, { passive: true });
addEventListener('keydown', (e) => {
  if (e.target.closest && e.target.closest('input,textarea')) return;
  if (['ArrowDown', 'PageDown', ' '].includes(e.key) && heroState === 'idle' && e.target === document.body) intent(1);
  if (['ArrowUp', 'PageUp', 'Home'].includes(e.key)) intent(-1);
});

/* ---------------- anchors ---------------- */
const how = $('#offer');
const howTop = () => how.getBoundingClientRect().top + (lenis.scroll ?? scrollY);
const seg = () => how.offsetHeight / 5;
function finishHeroThen(fn) {
  if (heroState === 'idle') { skipIntro(); setTimeout(fn, 150); }
  else if (heroState === 'diving') { land(true); setTimeout(fn, 150); }
  else if (heroState === 'loading' || heroState === 'returning') return;
  else fn();
}
function go(target, onComplete) {
  closeMenu();
  finishHeroThen(() => lenis.scrollTo(target, { duration: 1, easing: easeInOutQuart, force: true, onComplete }));
}
$$('[data-go]').forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault();
  const k = a.dataset.go;
  if (k === 'top') {
    if (heroState === 'idle') { closeMenu(); return; }
    go(0, () => { if (heroState === 'done') { doneAt = 0; returnToHero(); } });
  } else if (k === 'offer') go(howTop() + seg());
  else go('#' + k);
}));
$$('[data-next]').forEach((b) => b.addEventListener('click', () => {
  const n = b.dataset.next;
  go(n === 'work' ? '#work' : howTop() + seg() * +n);
}));

/* ---------------- loader + page enter ---------------- */
const loader = $('#loader');
const bar = $('.ld-bar');
for (let i = 0; i < 25; i++) bar.appendChild(document.createElement('i'));
let returning = false;
try { returning = sessionStorage.getItem('mx-seen') === '1'; } catch (e) {}

function enterPage() {
  lenis.scrollTo(0, { immediate: true, force: true });
  const enterEls = $$('[data-enter]');
  const reveal = () => {
    enterEls.forEach((el) => { decode(el); el._shown = true; });
    later(0.7, typeBoot);
    heroState = 'idle';
    autoDive = gsap.delayedCall(reduced ? 3 : 3.2, startDive);
  };
  if (reduced) reveal(); else gsap.delayedCall(returning ? 0.1 : 0.4, reveal);
}
(function runLoader() {
  const ld = $('.ld'), num = $('.ld-num'), word = $('.ld-word'), segs = $$('i', bar);
  if (reduced || returning) {
    gsap.set(ld, { opacity: 1 });
    num.textContent = '100%';
    gsap.set(segs, { opacity: 1 });
    gsap.to(loader, { autoAlpha: 0, duration: 0.3, delay: 0.2, onComplete: () => loader.remove() });
    gsap.delayedCall(0.2, enterPage);
    return;
  }
  const n = { v: 0 };
  gsap.timeline({ onComplete: () => loader.remove() })
    .to(ld, { opacity: 1, duration: 0.3 }, 0)
    .to(n, { v: 100, duration: 0.95, ease: 'power1.inOut', onUpdate: () => (num.textContent = Math.round(n.v) + '%') }, 0.05)
    .to(segs, { opacity: 1, duration: 0.001, stagger: 0.034 }, 0.12)
    .to(word, { duration: 0.5, scrambleText: { text: T('loading', 'Booting secure AI ...'), speed: 0.8 } }, 0.5)
    .to(ld, { scale: 0.5, duration: 0.5, ease: 'power4.in' }, 1.0)
    .to(loader, { autoAlpha: 0, duration: 0.45, ease: 'power2.inOut' }, 1.2)
    .add(enterPage, 1.2);
})();

/* ---------------- stage: entry + panels ---------------- */
const panels = $$('.panel'), slots = $$('.slot'), sceneEl = $('#scene'), track = $('#track'), trackIn = $('#track-in'), about = $('#about');
let mobile = false;
const mm = gsap.matchMedia();
const entryTrigger = { trigger: how, start: '0% 0%', end: '0% -100%', scrub: 0 };
mm.add('(min-width: 991px)', () => {
  gsap.timeline({ scrollTrigger: entryTrigger })
    .fromTo(panels[0], { xPercent: 110 }, { xPercent: 0, ease: 'power1.out', duration: 1 }, 0)
    .fromTo(about, { autoAlpha: 1, filter: 'blur(0em)', scale: 1 }, { autoAlpha: 0, filter: 'blur(0.5em)', scale: 0.8, ease: 'none', duration: 0.75 }, 0)
    .fromTo(sceneEl, { xPercent: -100 }, { xPercent: 0, ease: 'power1.out', duration: 1 }, 0);
});
mm.add('(max-width: 990px)', () => {
  mobile = true;
  panels.forEach((p) => trackIn.appendChild(p));
  gsap.timeline({ scrollTrigger: entryTrigger })
    .fromTo(track, { yPercent: 100 }, { yPercent: 0, ease: 'power1.out', duration: 1 }, 0)
    // No blur on phones: blurring a full-screen glowing text layer on every scroll frame is the costliest step there.
    .fromTo(about, { autoAlpha: 1, scale: 1, yPercent: 0 }, { autoAlpha: 0, scale: 0.8, yPercent: -6, ease: 'none', duration: 0.75 }, 0)
    .fromTo(sceneEl, { xPercent: -100 }, { xPercent: 0, ease: 'power1.out', duration: 1 }, 0);
  return () => {
    mobile = false;
    panels.forEach((p, i) => slots[i].appendChild(p));
    gsap.set(trackIn, { clearProps: 'transform' });
  };
});

const decoded = new Set();
function decodePanel(i) {
  if (decoded.has(i)) return;
  decoded.add(i);
  $$('[data-p]', panels[i]).forEach((el) => decode(el));
}
let P = -1, trackPos = 0;
const getP = () => -how.getBoundingClientRect().top / seg();
gsap.ticker.add((time, dt) => {
  P = getP();
  if (mobile) {
    const s = Math.floor(P - 1), f = P - 1 - s;
    const target = clamp(s + smooth((f - 0.18) / 0.64), 0, 3);
    trackPos += (target - trackPos) * (1 - Math.pow(0.88, dt / 16.7));
    trackIn.style.transform = `translate3d(${-trackPos * 100}%,0,0)`;
    if (P > 0.5) decodePanel(Math.round(trackPos));
  } else {
    if (P > 0.35) decodePanel(0);
    for (let i = 1; i < 4; i++) if (P > i - 0.8) decodePanel(i);
  }
});

$$('[data-scroll]').forEach((el) => ScrollTrigger.create({ trigger: el, start: '0% 90%', once: true, onEnter: () => { decode(el); el._shown = true; } }));

/* ---------------- selected work: marquee ---------------- */
const mq = $('.marquee'), mqIn = $('.mq-in'), mqC = $('.mq-c');
mqIn.appendChild(mqC.cloneNode(true));
const copies = $$('.mq-c', mqIn);
let mqLoop = null, mqVisible = false;
function buildMarquee() {
  const p = mqLoop ? mqLoop.totalProgress() : 0.5;
  mqLoop && mqLoop.kill();
  let d = (22 * mqC.offsetWidth) / innerWidth;
  if (innerWidth <= 540) d *= 0.25; else if (innerWidth <= 1024) d *= 0.5;
  mqLoop = gsap.fromTo(copies, { xPercent: 0 }, { xPercent: -100, ease: 'none', duration: d, repeat: -1, paused: true });
  mqLoop.totalProgress(p);
  if (mqVisible && !reduced) mqLoop.play();
}
buildMarquee();
ScrollTrigger.create({
  trigger: mq, start: 'top bottom', end: 'bottom top',
  onToggle: (self) => { mqVisible = self.isActive; if (reduced) return; self.isActive ? mqLoop.play() : mqLoop.pause(); },
  onUpdate: (self) => mqLoop.timeScale(self.direction),
});
gsap.fromTo(mqIn, { x: () => innerWidth * 0.1 }, { x: () => -innerWidth * 0.1, ease: 'none', scrollTrigger: { trigger: mq, start: 'top bottom', end: 'bottom top', scrub: 0, invalidateOnRefresh: true } });
let rT;
addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(buildMarquee, 200); });

/* ---------------- selected work: carousel ---------------- */
const car = $('#carousel');
const flk = new Flickity(car, {
  watchCSS: true, contain: false, wrapAround: false, dragThreshold: 10, prevNextButtons: false, pageDots: false,
  cellAlign: 'center', selectedAttraction: 0.015, friction: 0.25, percentPosition: true, initialIndex: 1,
});
const map3 = (x, W, a, b) => (x <= 0 ? lerp(b, a, clamp(-x / W)) : lerp(b, a, clamp(x / W)));
function transformCells() {
  if (!flk.slides || !flk.isActive) return;
  const W = innerWidth;
  flk.slides.forEach((slide) => {
    const x = flk.x < 0 ? slide.target - Math.abs(flk.x) : slide.target + flk.x;
    const s = map3(x, W, 0.5, 1);
    const r = clamp((x / W) * 45, -45, 45);
    slide.cells[0].element.firstElementChild.style.transform = `scale(${s}) perspective(${W}px) rotateY(${r}deg)`;
  });
}
flk.on('scroll', transformCells);
flk.on('dragStart', () => (dragging = true));
flk.on('dragEnd', () => (dragging = false));
flk.on('staticClick', (e, p, el, i) => { if (typeof i === 'number') flk.select(i); });
addEventListener('resize', () => requestAnimationFrame(transformCells));
requestAnimationFrame(transformCells);
let lastSwitch = 0, queued = 0;
car.addEventListener('wheel', (e) => {
  if (!flk.isActive || Math.abs(e.deltaY) < Math.abs(e.deltaX) || Math.abs(e.deltaY) < 2) return;
  const dir = e.deltaY > 0 ? 1 : -1;
  const idx = flk.selectedIndex;
  if (!queued && ((dir > 0 && idx >= flk.slides.length - 1) || (dir < 0 && idx <= 0))) return; // let the page scroll
  e.preventDefault();
  e.stopPropagation();
  const t = now();
  if (t - lastSwitch >= 500) { flk.select(idx + dir); lastSwitch = t; }
  else if (!queued) {
    queued = dir;
    setTimeout(() => { flk.select(flk.selectedIndex + queued); queued = 0; lastSwitch = now(); }, 500 - (t - lastSwitch));
  }
}, { passive: false });

/* phones: the carousel is off (CSS), the cards stack vertically. Each card tips up from the
   floor as it scrolls in (the vertical twin of the desktop rotateY), its screen powers on like a CRT,
   and its title decodes. Transforms and clip-path only, so it stays cheap on a phone. */
mm.add('(max-width: 700px)', () => {
  $$('.card', car).forEach((c) => (c.style.transform = ''));
  if (reduced) return;
  $$('.cell', car).forEach((cell) => {
    const card = cell.firstElementChild, img = $('.poster img', cell), tag = $('.tag', cell), meta = $$('.meta span', cell);
    gsap.fromTo(card,
      { rotateX: 38, scale: 0.84, yPercent: 10, transformPerspective: 800 },
      { rotateX: 0, scale: 1, yPercent: 0, ease: 'none', scrollTrigger: { trigger: cell, start: 'top bottom', end: 'top 45%', scrub: true } });
    gsap.set([img, tag], { clipPath: 'inset(49.5% 0% 49.5% 0%)', filter: 'brightness(2.6)' });
    ScrollTrigger.create({
      trigger: cell, start: 'top 80%', once: true,
      onEnter: () => {
        gsap.timeline()
          .to([img, tag], { clipPath: 'inset(49.5% 0% 49.5% 0%)', duration: 0.12 })
          .to([img, tag], { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.55, ease: 'expo.out' })
          .to([img, tag], { filter: 'brightness(1)', duration: 0.6, ease: 'power2.out', clearProps: 'filter,clipPath' }, '<0.1');
        meta.forEach((m) => decode(m, 0.02));
      },
    });
  });
});

/* ---------------- 3D computer (loaded separately so the page works without it) ---------------- */
// The files download in the background during the dive (network only, no parsing),
// and the scene is built after landing, when no video is playing, so nothing freezes mid-animation.
let prefetched3D = false;
function prefetch3D() {
  if (prefetched3D) return;
  prefetched3D = true;
  const cdn = 'https://cdn.jsdelivr.net/npm/three@0.169.0/';
  [cdn + 'build/three.module.js', cdn + 'examples/jsm/loaders/GLTFLoader.js', cdn + 'examples/jsm/libs/meshopt_decoder.module.js', 'assets/pc.glb']
    .forEach((href) => {
      const l = document.createElement('link');
      l.rel = 'prefetch'; l.href = href; l.crossOrigin = 'anonymous';
      document.head.appendChild(l);
    });
}
let loaded3D = false;
function load3D() {
  if (loaded3D) return;
  loaded3D = true;
  const run = () => import('./scene3d.js?v=7')
    .then((m) => m.initScene({ canvas: $('#gl'), stage: $('#stage'), getP: () => P, isMobile: () => mobile, reduced }))
    .catch((err) => console.warn('3D scene unavailable:', err));
  if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 1500 }); else setTimeout(run, 200);
}
/* ---------------- language switch (English / Arabic, in place) ----------------
   Swaps the copy, then re-splits what changed: text already on screen decodes from binary into
   the new language; text not reached yet stays hidden and decodes when it scrolls in, as before. */
const ROOTS = '[data-d],[data-split]';
function setLang(to) {
  if (!window.I18N || I18N.lang === to) return;
  const roots = new Map();
  I18N.nodes().forEach((el) => {
    const r = el.closest(ROOTS);
    if (!r || roots.has(r)) return;
    const c = r._chars && r._chars[0];
    roots.set(r, !!c && c.isConnected && +getComputedStyle(c).opacity > 0.5);
  });
  I18N.apply(to);
  roots.forEach((wasShown, r) => {
    gsap.killTweensOf(r._chars || []);
    r._chars = null;
    r._shown = false;
    split(r);
    if (wasShown) decode(r);
  });
  try { localStorage.setItem('lang', to); } catch (e) {}
  try { const u = new URL(location.href); u.searchParams.set('lang', to); history.replaceState(null, '', u); } catch (e) {}
  setBubble(null); // the next pointer move shows the bubble in the new language
  placeBoot();
  if (heroState === 'idle') typeBoot();
  buildMarquee();
  document.dispatchEvent(new Event('langchange'));
  if (flk.isActive) { flk.resize(); transformCells(); }
  ScrollTrigger.refresh();
}
$('#lang').addEventListener('click', () => setLang(I18N.lang === 'ar' ? 'en' : 'ar'));

ScrollTrigger.create({ trigger: '#work', start: 'top top+=80', end: 'max', toggleClass: { targets: '.nav', className: 'solid' } });

addEventListener('load', () => ScrollTrigger.refresh());
})();
