'use client';

import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap-core';
import { c01, player, scales } from './home/play';

const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s));
const smooth = (x: number) => x * x * (3 - 2 * x);

/** Where the hero's "o" has its hole: the centre of the counter and the radii halfway through
 *  the letter's stroke, in the hero stage's own pixels (offsets, so transforms don't move them).
 *  Read off the real glyph, drawn once to a scratch canvas: from the middle outwards it's empty
 *  counter, then stroke, then outside the letter. */
function measureO(stage: HTMLElement, o: HTMLElement, base: HTMLElement) {
  const cs = getComputedStyle(o);
  const size = parseFloat(cs.fontSize);
  // Nothing to measure while the letter isn't laid out (detached mid re-render, or hidden).
  if (!o.isConnected || !(size > 0)) return null;
  const pad = Math.ceil(size * 0.4);
  const c = document.createElement('canvas');
  c.width = c.height = Math.ceil(size * 1.2) + pad * 2;
  const ctx = c.getContext('2d', { willReadFrequently: true })!;
  ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${size}px ${cs.fontFamily}`;
  // The letter as shown: an "O" when the heading is set in capitals.
  const ch = cs.textTransform === 'uppercase' ? 'O' : 'o';
  const m = ctx.measureText(ch);
  const by = pad + Math.ceil(m.actualBoundingBoxAscent);
  ctx.fillText(ch, pad, by);
  const { data, width } = ctx.getImageData(0, 0, c.width, c.height);
  const ink = (x: number, y: number) => x >= 0 && y >= 0 && x < width && y < width && data[(y * width + x) * 4 + 3] > 127;
  const gx = Math.round(pad + (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2);
  const gy = Math.round(by - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
  const walk = (dx: number, dy: number) => {
    let x = gx, y = gy;
    while (!ink(x, y) && Math.abs(x - gx) + Math.abs(y - gy) < size) { x += dx; y += dy; }
    const inner = Math.abs(x - gx) + Math.abs(y - gy);
    while (ink(x, y)) { x += dx; y += dy; }
    return { inner, outer: Math.abs(x - gx) + Math.abs(y - gy) };
  };
  const r = walk(1, 0), l = walk(-1, 0), d = walk(0, 1), u = walk(0, -1);
  const at = (el: HTMLElement) => {
    let x = 0, y = 0, n: HTMLElement | null = el;
    while (n && n !== stage) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent as HTMLElement | null; }
    return { x, y };
  };
  return {
    // The glyph's origin is the span's left edge; its baseline is the marker's top.
    cx: at(o).x + gx + (r.inner - l.inner) / 2 - pad,
    cy: at(base).y + gy + (d.inner - u.inner) / 2 - by,
    rx: (r.inner + r.outer + l.inner + l.outer) / 4,
    ry: (d.inner + d.outer + u.inner + u.outer) / 4,
    // The hole itself, which is what has to cover the screen at the end.
    hx: (r.inner + l.inner) / 2,
    hy: (d.inner + u.inner) / 2,
  };
}

/** Every scroll behaviour on the home page, in one place.
 *  - Leaving the hero, you zoom through the "o" of its headline and land on the scales, which
 *    tip as the five pillars slide in under the shark; only then does the page move on.
 *  - Each [data-scene] holds still while the scroll plays its chart (home/play.ts), with the
 *    page's one line running from one to the next.
 *  - The start's line fills past its five steps, and the switches flip as they come in.
 *  - In the nav, four corner marks lock onto the chapter you're in, or the one under the pointer.
 *  - At the end the page lifts off the footer. */
export function Motion() {
  useGSAP(() => {
    // The portal, first, so everything below is measured with its scroll room in place.
    // The hero and the statement are stacked and pinned together. Scrolling zooms the headline
    // into the "o" of its first line, whose hole shows light blue and the shark from the start.
    // The hole is a window onto a scene held still on screen:
    // the statement's blue, its ribs (fading in early) and the black Finishers shark, which
    // glides to the very spot the scales' own shark sits. When the hole fills the
    // screen the scene is the statement, pixel for pixel, so the hero simply lifts away. You
    // land on a page at rest; the scales tip; only then does the page move on.
    const portal = document.querySelector<HTMLElement>('.portal');
    const hero = portal?.querySelector<HTMLElement>('.hero');
    const next = portal?.querySelector<HTMLElement>('.statement');
    const stage = hero?.querySelector<HTMLElement>('.hero__in');
    const o = hero?.querySelector<HTMLElement>('.hero__o');
    const base = hero?.querySelector<HTMLElement>('.hero__base');
    const win = hero?.querySelector<HTMLElement>('.hero__window');
    const scene = hero?.querySelector<HTMLElement>('.portal__scene');
    const ribs = hero?.querySelector<HTMLElement>('.portal__ribs');
    const shark = hero?.querySelector<SVGSVGElement>('.portal__shark');
    const foot = hero?.querySelector<HTMLElement>('.hero__foot');
    const mark = next?.querySelector<SVGGElement>('.scales__shark');
    const nextRibs = next?.querySelector<HTMLElement>(':scope > .texture--own');
    const nav = document.querySelector<HTMLElement>('.nav');
    let unPortal = () => {};
    if (portal && hero && next && stage && o && base && win && scene && ribs && shark && foot && mark && nextRibs && nav) {
      const weigh = scales(next);
      // Along the pin: the zoom ends and you land at LAND; the scales tip from there to DONE;
      // the rest is a beat at rest before the page moves on.
      const LAND = 0.32, DONE = 0.95, FADE = 0.012;
      const inOut = gsap.parseEase('power2.inOut'), accel = gsap.parseEase('power3.in');
      type Geo = { ax: number; ay: number; nav: number; dx: number; dy: number; s1: number; hx: number; lx: number; ly: number; lw: number; lh: number; ribs: number };
      let G: Geo | null = null;

      const place = () => {
        const doc = document.documentElement;
        const navH = nav.offsetHeight, w = doc.clientWidth, vh = doc.clientHeight, h = vh - navH;
        const m = measureO(stage, o, base);
        if (!m) return;
        // The shark is measured where you land on it: up on the light side.
        weigh(0);
        // While pinned, the hero sits right under the nav: the stage's corner and the hole's
        // centre on screen.
        const sx = stage.offsetLeft, sy = navH + stage.offsetTop;
        const ax = sx + m.cx, ay = sy + m.cy;
        Object.assign(win.style, { left: `${m.cx - m.rx}px`, top: `${m.cy - m.ry}px`, width: `${m.rx * 2}px`, height: `${m.ry * 2}px` });
        stage.style.transformOrigin = `${m.cx}px ${m.cy}px`;
        // The scene covers the screen below the nav, which is exactly where the statement sits.
        Object.assign(scene.style, {
          left: `${-(sx + m.cx - m.rx)}px`, top: `${navH - (sy + m.cy - m.ry)}px`, width: `${w}px`, height: `${h}px`,
          transformOrigin: `${ax}px ${ay - navH}px`,
        });
        // Its ribs copy the statement's own texture: as wide as the section, 12% beyond its
        // top and bottom.
        const hs = next.offsetHeight;
        Object.assign(ribs.style, { top: `${-0.12 * hs}px`, height: `${1.24 * hs}px` });
        // The shark is laid out where the statement's own shark sits.
        const nr = next.getBoundingClientRect(), mr = mark.getBoundingClientRect();
        const lx = mr.left - nr.left, ly = mr.top - nr.top;
        Object.assign(shark.style, { left: `${lx}px`, top: `${ly}px`, width: `${mr.width}px` });
        G = {
          ax, ay, nav: navH, dx: w / 2 - ax, dy: navH + h / 2 - ay,
          // Big enough that the hole itself covers every corner.
          s1: 1.12 * Math.hypot(w / 2 / m.hx, h / 2 / m.hy), hx: m.hx,
          lx, ly, lw: mr.width, lh: mr.height,
          ribs: parseFloat(getComputedStyle(nextRibs).opacity) || 0.1,
        };
      };

      const render = (p: number) => {
        if (!G) return;
        const q = c01(p / LAND);
        // Towards the "o": it slides to the middle of the screen while the zoom builds, slowly
        // at first and faster as you near it.
        const tp = inOut(c01(q / 0.5)), s = 1 + (G.s1 - 1) * accel(q);
        const tx = G.dx * tp, ty = G.dy * tp;
        stage.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
        // The scene undoes the stage's move, so it stays put on screen behind the hole.
        scene.style.transform = `translate3d(${(-tx / s).toFixed(3)}px, ${(-ty / s).toFixed(3)}px, 0) scale(${(1 / s).toFixed(5)})`;
        const f = c01(q / 0.15);
        foot.style.opacity = (1 - f).toFixed(3);
        foot.style.transform = `translate3d(0, ${(f * 40).toFixed(1)}%, 0)`;
        win.style.opacity = '1';
        // The next section's ribs come in early, through the window.
        ribs.style.opacity = (G.ribs * smooth(c01((q - 0.1) / 0.35))).toFixed(3);
        // The shark: small and centred in the hole, then growing and gliding to its place.
        const k = smooth(c01((q - 0.58) / 0.42));
        const fit = s * G.hx;
        const cw = fit + (G.lw - fit) * k;
        const hcx = G.ax + tx, hcy = G.ay + ty - G.nav;
        const ccx = hcx + (G.lx + G.lw / 2 - hcx) * k, ccy = hcy + (G.ly + G.lh / 2 - hcy) * k;
        const sc = cw / G.lw;
        shark.style.transform = `translate3d(${(ccx - cw / 2 - G.lx).toFixed(2)}px, ${(ccy - (G.lh * sc) / 2 - G.ly).toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
        shark.style.opacity = '1';
        // Through: the statement takes over from the identical scene, and the hero lifts away.
        const landed = p >= LAND;
        next.style.opacity = landed ? '1' : '0';
        hero.style.opacity = (1 - c01((p - LAND) / FADE)).toFixed(3);
        hero.style.visibility = p >= LAND + FADE ? 'hidden' : 'visible';
        // Landed: the scales play.
        weigh(c01((p - LAND) / (DONE - LAND)));
      };

      const pin = { p: 0 };
      const refresh = () => render(pin.p);
      place();
      render(0);
      ScrollTrigger.addEventListener('refreshInit', place);
      ScrollTrigger.addEventListener('refresh', refresh);
      unPortal = () => {
        ScrollTrigger.removeEventListener('refreshInit', place);
        ScrollTrigger.removeEventListener('refresh', refresh);
      };
      gsap.to(pin, {
        p: 1, ease: 'none', onUpdate: refresh,
        scrollTrigger: {
          trigger: portal, start: () => `top ${nav.offsetHeight}px`, end: '+=330%',
          pin: true, anticipatePin: 1, scrub: 0.5, refreshPriority: 10,
        },
      });
    }

    // Reveals
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    }), { rootMargin: '0px 0px -12%' });
    $$('[data-reveal]').forEach((el) => io.observe(el));

    // Diagrams draw once, when a quarter of them is in view
    const drawIo = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-drawn');
      drawIo.unobserve(e.target);
    }), { threshold: 0.25 });
    $$('[data-draw]').forEach((el) => drawIo.observe(el));

    // The scenes: measured after the portal above them has added its scroll room.
    $$('[data-scene]').forEach((el) => {
      const s = player(el), at = { v: 0 };
      // The first screen of scroll brings the scene in; the rest plays while it holds still.
      let rise = 0.4;
      const measure = () => { s.measure(); rise = Math.min(innerHeight / Math.max(el.offsetHeight, 1), 0.9); };
      const draw = () => s.draw(c01(at.v / rise), c01((at.v - rise) / (1 - rise)));
      measure();
      draw();
      gsap.to(at, {
        v: 1, ease: 'none', onUpdate: draw,
        scrollTrigger: {
          trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: 0.5, refreshPriority: -1,
          onRefresh: () => { measure(); draw(); },
        },
      });
      // Its running dots only run while it's on screen.
      ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', refreshPriority: -1, onToggle: (t) => el.toggleAttribute('data-live', t.isActive) });
    });

    // The start: the line fills down past each step.
    const start = document.querySelector<HTMLElement>('.go');
    if (start) {
      const fill = start.querySelector<HTMLElement>('.go__fill')!, steps = $$('.go__step', start);
      let marks: number[] = [];
      const measure = () => { const h = fill.offsetHeight || 1; marks = steps.map((li) => (li.offsetTop + li.offsetHeight / 2) / h); };
      const o = { p: 0 };
      const draw = () => {
        fill.style.transform = `scaleY(${o.p.toFixed(4)})`;
        steps.forEach((li, n) => li.toggleAttribute('data-on', o.p >= marks[n] - 0.04));
      };
      measure();
      draw();
      gsap.to(o, { p: 1, ease: 'none', onUpdate: draw, scrollTrigger: { trigger: start, start: 'top 60%', end: 'bottom 60%', scrub: 0.4, refreshPriority: -1, onRefresh: () => { measure(); draw(); } } });
    }

    // The nav (and the phone menu) marks the chapter you're in. In the nav, four corner marks
    // lock onto it like a sight: they glide over, land a touch wide and close in. Hovering or
    // tabbing along the chapters moves them too; leaving puts them back on the chapter.
    const navLinks = $$<HTMLAnchorElement>('.nav__links a, .menu__sheet a');
    const deck = document.querySelector<HTMLElement>('.nav__deck');
    const ticks = deck ? $$('.nav__lock i', deck) : [];
    const TICK = 10, WIDE = 5;
    let aimed: HTMLElement | null = null, lockTl: gsap.core.Timeline | null = null;
    const corners = (a: HTMLElement, w: number) => {
      const x0 = a.offsetLeft - w, y0 = a.offsetTop - w, x1 = a.offsetLeft + a.offsetWidth - TICK + w, y1 = a.offsetTop + a.offsetHeight - TICK + w;
      return [[x0, y0], [x1, y0], [x0, y1], [x1, y1]];
    };
    const aim = (a: HTMLElement | null, snap = false) => {
      if (ticks.length !== 4 || (a === aimed && !snap)) return;
      const from = aimed;
      aimed = a;
      lockTl?.kill();
      gsap.killTweensOf(ticks);
      if (!a) { gsap.to(ticks, { opacity: 0, duration: 0.3, ease: 'power2.out' }); return; }
      const at = corners(a, 0), wide = corners(a, WIDE);
      if (snap) { gsap.set(ticks, { x: (i) => at[i][0], y: (i) => at[i][1], opacity: 1 }); return; }
      if (!from) { const far = corners(a, WIDE * 3); gsap.set(ticks, { x: (i) => far[i][0], y: (i) => far[i][1] }); }
      lockTl = gsap.timeline()
        .to(ticks, { x: (i) => wide[i][0], y: (i) => wide[i][1], opacity: 1, duration: from ? 0.42 : 0.3, ease: 'power3.out' })
        .to(ticks, { x: (i) => at[i][0], y: (i) => at[i][1], duration: 0.24, ease: 'power2.inOut' });
    };
    const current = () => deck?.querySelector<HTMLElement>('a[aria-current]') ?? null;
    // Several chapters toggle in one scroll step (one leaves, the next arrives): aim once, after.
    let aimFrame = 0;
    const aimCurrent = () => {
      cancelAnimationFrame(aimFrame);
      aimFrame = requestAnimationFrame(() => { if (!deck?.matches(':hover, :focus-within')) aim(current()); });
    };
    new Set(navLinks.map((a) => a.getAttribute('href')!)).forEach((href) => {
      const target = document.querySelector(href);
      if (!target) return;
      const mine = navLinks.filter((a) => a.getAttribute('href') === href);
      ScrollTrigger.create({
        trigger: target, start: 'top 45%', end: 'bottom 45%', refreshPriority: -1,
        onToggle: (s) => {
          mine.forEach((a) => { if (s.isActive) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
          aimCurrent();
        },
      });
    });
    const onOver = (e: Event) => { const a = (e.target as Element).closest<HTMLElement>('a'); if (a) aim(a); };
    const onOut = (e: FocusEvent) => { if (!deck?.contains(e.relatedTarget as Node | null)) aim(current()); };
    const onLeave = () => { if (!deck?.matches(':focus-within')) aim(current()); };
    const reaim = () => { if (aimed) aim(aimed, true); };
    if (deck) {
      deck.addEventListener('pointerover', onOver);
      deck.addEventListener('focusin', onOver);
      deck.addEventListener('focusout', onOut);
      deck.addEventListener('pointerleave', onLeave);
      ScrollTrigger.addEventListener('refresh', reaim);
      document.fonts?.ready.then(reaim);
    }
    const unNav = () => {
      cancelAnimationFrame(aimFrame);
      lockTl?.kill();
      if (!deck) return;
      deck.removeEventListener('pointerover', onOver);
      deck.removeEventListener('focusin', onOver);
      deck.removeEventListener('focusout', onOut);
      deck.removeEventListener('pointerleave', onLeave);
      ScrollTrigger.removeEventListener('refresh', reaim);
    };

    // A hairline under the nav once the page has moved.
    if (nav) ScrollTrigger.create({ start: 8, end: 'max', onToggle: (s) => nav.toggleAttribute('data-scrolled', s.isActive) });

    // The blue sinks back like a card set down while the first scene slides over it.
    const vh = () => document.documentElement.clientHeight;
    const tie = (trigger: Element, startAt: string, endAt: string | (() => string), draw: (p: number) => void) => {
      const o = { p: 0 };
      draw(0);
      gsap.to(o, { p: 1, ease: 'none', onUpdate: () => draw(o.p), scrollTrigger: { trigger, start: startAt, end: endAt, scrub: true, refreshPriority: -1, invalidateOnRefresh: true } });
    };
    const first = document.querySelector<HTMLElement>('#sources');
    if (next && first && nav) {
      tie(first, 'top bottom', () => `top ${nav.offsetHeight}px`, (p) => {
        next.style.transform = p > 0 ? `translate3d(0, ${(p * (vh() - nav.offsetHeight) * 0.6).toFixed(1)}px, 0) scale(${(1 - 0.1 * smooth(p)).toFixed(4)})` : '';
      });
    }

    // Questions into the footer: the page lifts off a footer that was waiting underneath.
    const footer = document.querySelector<HTMLElement>('.footer'), footIn = footer?.querySelector<HTMLElement>(':scope > .container');
    if (footer && footIn) {
      tie(footer, 'top bottom', 'bottom bottom', (p) => {
        footer.style.transform = p < 1 ? `translate3d(0, ${(-(1 - p) * footer.offsetHeight).toFixed(1)}px, 0)` : '';
        const e = smooth(p);
        footIn.style.opacity = (0.3 + 0.7 * e).toFixed(3);
        footIn.style.transform = e < 1 ? `scale(${(0.96 + 0.04 * e).toFixed(4)})` : '';
      });
    }

    return () => { io.disconnect(); drawIo.disconnect(); unPortal(); unNav(); };
  });
  return null;
}
