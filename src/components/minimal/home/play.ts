import { clamp, lerp, rng } from '@/lib/env';
import type { SceneId } from '@/content/home';
import { PILLARS, WEEK } from '@/content/minimal';
import { BELT, BLOCKS, CREATORS, CROWD, CUT_X, DAY, EXTRAS, ORBIT, OUT_X, PICK, PICKED, polar, REACH, RING, SCREEN, SEESAW, SRC_X, TEAMS, TILES } from './geometry';

// How each chart plays. Every scene is one function of the scroll: `e` runs 0 to 1 while its
// screen comes up into place, `p` runs 0 to 1 while the screen holds still. The same numbers
// always draw the same picture, so scrolling back plays it in reverse.

type Draw = (e: number, p: number) => void;
export const c01 = (x: number) => clamp(x, 0, 1);
/** How far x is between a and b, 0 to 1. */
const seg = (x: number, a: number, b: number) => c01((x - a) / (b - a));
const inOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const out = (x: number) => 1 - (1 - x) ** 3;
const back = (x: number) => 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;
const f = (n: number) => n.toFixed(2);

const all = (root: Element, k: string) => Array.from(root.querySelectorAll<SVGGraphicsElement>(`[data-k="${k}"]`));
const lines = (root: Element, k: string) => Array.from(root.querySelectorAll<SVGPathElement>(`[data-draw-k="${k}"]`));
const move = (el: Element, x: number, y: number, s = 1, rot = 0) => el.setAttribute('transform', `translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${Math.max(s, 0.001).toFixed(4)})`);
const fade = (el: SVGElement, o: number) => { el.style.opacity = o.toFixed(3); };
/** A number counting up to its data-to, hidden until it starts. */
const count = (el: SVGElement, q: number) => { fade(el, c01(q * 6)); el.textContent = Math.round(+el.dataset.to! * out(c01(q))) + (el.dataset.unit ?? ''); };
const draw = (el: SVGElement, q: number) => { el.style.strokeDashoffset = (1 - q).toFixed(4); fade(el, q > 0.002 ? 1 : 0); };

/** The scales in the statement. q runs 0 to 1 once you've landed on it. */
export function scales(root: Element): (q: number) => void {
  const { apex: [ax, ay], arm, rise, slabH, slabGap, foot } = SEESAW;
  const [post] = all(root, 'post'), [beam] = all(root, 'beam'), [them] = all(root, 'them'), [us] = all(root, 'us'), [shark] = all(root, 'shark'), [pan] = all(root, 'pan'), [words] = all(root, 'words');
  const slabs = all(root, 'slab'), n = slabs.length, unit = slabH + slabGap;
  return (q) => {
    const come = out(seg(q, 0, 0.12));
    // Each slab is in by its own moment, and each one tips the beam a little further.
    const ins = slabs.map((_, k) => inOut(seg(q, 0.14 + k * 0.115, 0.3 + k * 0.115)));
    const load = ins.reduce((a, b) => a + b, 0) / n;
    const tip = inOut(seg(load, 0.35, 1)) + Math.sin(seg(q, 0.8, 1) * Math.PI * 2) * 0.05 * (1 - seg(q, 0.8, 1));
    const y = lerp(-rise, rise, tip);
    fade(post, come);
    fade(pan, come);
    fade(words, come);
    beam.setAttribute('x1', f(ax - arm * come)); beam.setAttribute('x2', f(ax + arm * come));
    beam.setAttribute('y1', f(ay + y * come)); beam.setAttribute('y2', f(ay - y * come));
    fade(beam, come);
    // The big org drops in on its end; the light side goes up.
    move(them, ax + arm, ay - y - (1 - come) * 700);
    move(us, ax - arm, ay + y);
    // Each new slab slides in at the bottom, and everything already standing there rides up a step.
    const lift = ins.reduce((a, b) => a + b, 0) * unit;
    slabs.forEach((el, k) => {
      const above = ins.slice(k + 1).reduce((a, b) => a + b, 0);
      move(el, -900 * (1 - ins[k]), -foot - 9 - (above + 1) * unit + slabGap);
      fade(el, ins[k] > 0 ? 1 : 0);
    });
    move(shark, 0, -foot - 9 - lift - 58);
  };
}

const SCENE: Record<SceneId, (root: Element) => Draw> = {
  sources: (root) => {
    const src = all(root, 'src'), job = all(root, 'job'), [hub] = all(root, 'hub');
    const ins = lines(root, 'in'), outs = lines(root, 'out'), flow = all(root, 'flow');
    return (e, p) => {
      src.forEach((el, k) => move(el, SRC_X[k], 178, back(seg(e, 0.45 + k * 0.05, 0.75 + k * 0.05))));
      ins.forEach((el, k) => draw(el, inOut(seg(p, 0.02 + k * 0.035, 0.26 + k * 0.035))));
      move(hub, 400, 400, back(seg(p, 0.2, 0.42)) * (1 + 0.06 * Math.sin(seg(p, 0.42, 0.62) * Math.PI)));
      outs.forEach((el, k) => draw(el, inOut(seg(p, 0.46 + Math.abs(k - 2) * 0.03, 0.7 + Math.abs(k - 2) * 0.03))));
      job.forEach((el, k) => move(el, OUT_X[k], 626, back(seg(p, 0.64 + Math.abs(k - 2) * 0.04, 0.82 + Math.abs(k - 2) * 0.04))));
      flow.forEach((el, k) => fade(el, k < 6 ? seg(p, 0.3, 0.42) : seg(p, 0.74, 0.86)));
    };
  },

  intel: (root) => {
    const [bus] = all(root, 'bus'), [pickline] = all(root, 'pickline'), [tick] = all(root, 'tick'), [verdict] = all(root, 'verdict');
    const labels = all(root, 'label'), scores = all(root, 'score');
    const busLines = lines(root, 'bus');
    const teams = all(root, 'team').map((el, n) => ({ el, ...TEAMS[n], players: all(el, 'player'), shape: all(el, 'shape')[0], grid: all(el, 'scale') }));
    return (e, p) => {
      const score = inOut(seg(p, 0.12, 0.42)), pick = inOut(seg(p, 0.52, 0.78));
      bus.setAttribute('opacity', '1');
      fade(bus, 1 - pick);
      busLines.forEach((el) => draw(el, inOut(seg(e, 0.55, 1))));
      fade(pickline, pick);
      teams.forEach((t, n) => {
        const won = n === PICK, k = won ? lerp(1, PICKED / REACH, pick) : 1;
        const come = back(seg(e, 0.6 + n * 0.08, 0.92 + n * 0.08));
        t.el.setAttribute('opacity', '1');
        fade(t.el, won ? 1 : 1 - pick);
        move(t.el, won ? 400 : t.x + Math.sign(t.x - 400) * 60 * pick, 400, come * (won ? 1 : 1 - 0.2 * pick));
        const pts = t.scores.map((s, i) => polar(lerp(RING, s * REACH, score) * k, i * 72 - 90));
        t.shape.setAttribute('points', pts.map((q) => q.join(' ')).join(' '));
        fade(t.shape, score);
        t.grid.forEach((g) => {
          g.setAttribute('points', [0, 1, 2, 3, 4].map((i) => polar(+g.dataset.r! * k, i * 72 - 90).join(' ')).join(' '));
          fade(g, score);
        });
        t.players.forEach((el, i) => move(el, pts[i][0], pts[i][1], won ? lerp(1, 1.5, pick) : 1));
      });
      labels.forEach((el, n) => {
        el.setAttribute('opacity', '1');
        fade(el, seg(e, 0.8, 1) * (1 - seg(pick, 0, 0.35)));
        count(scores[n], seg(p, 0.12, 0.44));
      });
      move(tick, 400, 362, back(seg(p, 0.76, 0.9)));
      fade(verdict, seg(p, 0.8, 0.9));
    };
  },

  command: (root) => {
    const tiles = all(root, 'tile'), [glass] = all(root, 'glass'), [doc] = all(root, 'doc'), [tip] = all(root, 'tip');
    const screen = lines(root, 'screen')[0], trend = lines(root, 'trend')[0];
    const counts = all(root, 'count');
    const bars = all(root, 'bar'), meters = all(root, 'meter');
    const barH = bars.map((b) => +b.dataset.h!), meterW = meters.map((m) => +m.dataset.w!);
    const floor = TILES.find((t) => t.id === 'bars')!.h - 26;
    return (e, p) => {
      tiles.forEach((el, k) => {
        const t = TILES[k], q = inOut(seg(p, 0.06 + k * 0.022, 0.4 + k * 0.022)), pop = back(seg(e, 0.4 + k * 0.05, 0.65 + k * 0.05));
        // Before they're gathered the tiles hang loose, each drifting on its own.
        const sway = (1 - q) * Math.sin(p * 14 + k * 1.7) * 5;
        const x = lerp(400 + t.from[0], t.x + t.w / 2, q), y = lerp(400 + t.from[1], t.y + t.h / 2, q) + sway;
        const rot = t.from[2] * (1 - q), s = pop * lerp(0.86, 1, q);
        el.setAttribute('transform', `translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${Math.max(s, 0.001).toFixed(4)}) translate(${-t.w / 2} ${-t.h / 2})`);
      });
      draw(screen, inOut(seg(p, 0.16, 0.52)));
      fade(glass, seg(p, 0.3, 0.5));
      const live = inOut(seg(p, 0.5, 0.72));
      draw(trend, live);
      counts.forEach((el, k) => count(el, seg(p, 0.42 + k * 0.02, 0.7 + k * 0.02)));
      const [tx, ty] = (() => { const at = (trend as SVGGeometryElement).getPointAtLength((trend as SVGGeometryElement).getTotalLength() * live); return [at.x, at.y]; })();
      tip.setAttribute('cx', f(tx)); tip.setAttribute('cy', f(ty)); fade(tip, live > 0 ? 1 : 0);
      bars.forEach((b, k) => { const h = barH[k] * lerp(0.25, 1, out(seg(p, 0.5 + k * 0.02, 0.66 + k * 0.02))); b.setAttribute('height', f(h)); b.setAttribute('y', f(floor - h)); });
      meters.forEach((m, k) => m.setAttribute('width', f(meterW[k] * lerp(0.2, 1, out(seg(p, 0.52 + k * 0.04, 0.7 + k * 0.04))))));
      // The report comes out from behind the screen.
      const sent = inOut(seg(p, 0.76, 0.94));
      move(doc, 400, SCREEN.y + SCREEN.h + lerp(-170, 38, sent));
      fade(doc, sent > 0 ? 1 : 0);
    };
  },

  engine: (root) => {
    const [wave] = all(root, 'wave'), hits = all(root, 'hit'), [head] = all(root, 'head'), [time] = all(root, 'time');
    const cut = lines(root, 'cut'), send = lines(root, 'send'), join = lines(root, 'join'), clips = all(root, 'clip'), posts = all(root, 'post');
    return (e, p) => {
      // The broadcast runs past while a playhead looks through it, and slows to a stop.
      const run = out(seg(p, 0, 0.34)), slide = 760 * (1 - run) + 240 * (1 - out(e));
      wave.setAttribute('transform', `translate(${f(slide)} 0)`);
      fade(wave, seg(e, 0.2, 0.6));
      const look = seg(p, 0.2, 0.44), hx = lerp(60, 740, look);
      head.setAttribute('x1', f(hx)); head.setAttribute('x2', f(hx));
      const looking = seg(p, 0.16, 0.2) * (1 - seg(p, 0.44, 0.48)), secs = Math.round(look * 11520);
      fade(head, looking);
      // The playhead reads out where it is in a three-hour broadcast.
      time.setAttribute('opacity', '1');
      time.setAttribute('x', f(hx));
      time.textContent = `${Math.floor(secs / 3600)}:${String(Math.floor(secs / 60) % 60).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
      fade(time, looking);
      hits.forEach((el) => el.classList.toggle('is-lit', look > 0 && hx > CUT_X[+el.dataset.hit!]));
      CUT_X.forEach((x, k) => {
        const d = k * 0.018;
        draw(cut[k], inOut(seg(p, 0.46 + d, 0.54 + d)));
        const q = back(seg(p, 0.5 + d, 0.64 + d));
        move(clips[k], x, lerp(350, 434, c01(q)), q);
        draw(send[k], inOut(seg(p, 0.68 + d, 0.76 + d)));
        move(posts[k], x, 602, back(seg(p, 0.72 + d, 0.84 + d)));
        draw(join[k], inOut(seg(p, 0.84, 0.97)));
      });
    };
  },

  studio: (root) => {
    const match = all(root, 'match'), other = all(root, 'other'), crowd = all(root, 'crowd'), [hub] = all(root, 'hub'), [orbit] = all(root, 'orbit');
    const fansOf = match.map((el) => all(el, 'fan')), fitYes = match.map((el) => all(el, 'fit')[0]), fitNo = other.map((el) => all(el, 'fit')[0]);
    const yes = CREATORS.filter((c) => c.yes), no = CREATORS.filter((c) => !c.yes);
    const start = [...yes, ...no].map((c) => polar(Math.hypot(...c.from), (Math.atan2(c.from[1], c.from[0]) * 180) / Math.PI, 400, 400));
    return (e, p) => {
      const near = inOut(seg(p, 0.4, 0.66)), grow = seg(p, 0.66, 0.94);
      move(hub, 400, 400, back(seg(e, 0.5, 0.8)) * lerp(1, 1.12, inOut(grow)));
      orbit.setAttribute('r', f(ORBIT * lerp(0.6, 1, near)));
      fade(orbit, near);
      match.forEach((el, k) => {
        const c = yes[k], pop = back(seg(e, 0.35 + k * 0.08, 0.65 + k * 0.08));
        const [ox, oy] = polar(ORBIT, c.deg - 50 * (1 - near) + 12 * (1 - grow), 400, 400);
        move(el, lerp(start[k][0], ox, near), lerp(start[k][1], oy, near), pop);
        el.setAttribute('opacity', '1');
        fansOf[k].forEach((d, i) => d.classList.toggle('is-ours', p > 0.16 + k * 0.03 + i * 0.006));
      });
      // Each creator's overlap with your fans pops up before the misses drop out.
      fitYes.forEach((el, k) => move(el, 34, -30, back(seg(p, 0.12 + k * 0.03, 0.22 + k * 0.03)) * (1 - inOut(seg(p, 0.62, 0.7)))));
      fitNo.forEach((el, k) => move(el, 34, -30, back(seg(p, 0.1 + k * 0.02, 0.2 + k * 0.02))));
      other.forEach((el, k) => {
        const pop = back(seg(e, 0.4 + k * 0.07, 0.7 + k * 0.07)), gone = seg(p, 0.28, 0.5);
        const [x, y] = start[yes.length + k];
        el.setAttribute('opacity', '1');
        move(el, 400 + (x - 400) * (1 + 0.3 * gone), 400 + (y - 400) * (1 + 0.3 * gone), pop);
        fade(el, 1 - gone);
      });
      // Their fans leave for the ring around you.
      crowd.forEach((el, k) => {
        const c = yes[k % 5], q = inOut(seg(p, 0.64 + (k % 11) * 0.012, 0.8 + (k % 11) * 0.012));
        const [ox, oy] = polar(ORBIT - 40, c.deg, 400, 400);
        const [x, y] = CROWD[(k * 11 + Math.floor(k / 5)) % CROWD.length];
        el.setAttribute('cx', f(lerp(ox, x, q))); el.setAttribute('cy', f(lerp(oy, y, q)));
        fade(el, seg(q, 0, 0.15));
      });
    };
  },

  forge: (root) => {
    const blocks = all(root, 'block'), extra = all(root, 'extra'), [glass] = all(root, 'glass'), frame = lines(root, 'browser')[0];
    const r = rng(3), from = blocks.map(() => [(r() - 0.5) * 500, -420 - r() * 260, (r() - 0.5) * 70]);
    // Back to front they are the bracket, the store, the bot; they arrive store first.
    const when = [0.64, 0.48, 0.8], side = [[260, -60], [-220, -40], [-60, 90]];
    return (e, p) => {
      draw(frame, inOut(seg(e, 0.4, 1)));
      fade(glass, 1);
      blocks.forEach((el, k) => {
        const q = out(seg(p, k * 0.036, 0.16 + k * 0.036));
        move(el, BLOCKS[k][0] + from[k][0] * (1 - q), BLOCKS[k][1] + from[k][1] * (1 - q), 1, from[k][2] * (1 - q));
        fade(el, seg(q, 0, 0.2));
      });
      extra.forEach((el, k) => {
        const q = seg(p, when[k], when[k] + 0.16), o = back(q);
        move(el, EXTRAS[k][0] + side[k][0] * (1 - o), EXTRAS[k][1] + side[k][1] * (1 - o), lerp(0.6, 1, o));
        fade(el, seg(q, 0, 0.25));
      });
    };
  },

  check: (root) => {
    const docs = all(root, 'doc'), turns = all(root, 'turn'), [gate] = all(root, 'gate'), [pulse] = all(root, 'pulse');
    // Drafts come in a little crooked; none leaves that way.
    const lean = docs.map((_, k) => [-7, 5, 13, -4, 9, -12, 4, -8, 6][k % 9]);
    return (e, p) => {
      const t = 3.2 + p * 4.1 - (1 - e) * 0.8;
      let hit = 0;
      docs.forEach((el, k) => {
        // The first in line leads, so later ones are further back on the belt.
        const x = (t - k) * BELT.gap - BELT.gap * 1.5, near = c01(1 - Math.abs(x) / 130);
        move(el, 400 + x, BELT.y, lerp(1, 0.35, near));
        el.classList.toggle('is-signed', x > 0);
        move(turns[k], 0, 0, 1, x > 0 ? 0 : lean[k] * c01(-x / 60));
        if (x > 0) hit = Math.max(hit, 1 - x / BELT.gap);
      });
      move(gate, 400, 400, back(seg(e, 0.5, 0.85)));
      pulse.setAttribute('r', f(88 + 60 * (1 - hit)));
      pulse.setAttribute('opacity', (hit * 0.9 * seg(p, 0.02, 0.06)).toFixed(3));
    };
  },

  week: (root) => {
    const items = all(root, 'item'), days = all(root, 'day'), [hand] = all(root, 'hand'), [now] = all(root, 'now'), [sat] = all(root, 'sat');
    const names = days.map((d) => d.textContent!);
    const beats = Array.from(root.querySelectorAll<HTMLElement>('[data-beat]')), notes = Array.from(root.querySelectorAll<HTMLElement>('[data-item]'));
    return (e, p) => {
      const d = seg(p, 0.05, 0.92) * 7, day = Math.min(6, Math.floor(d));
      hand.setAttribute('transform', `rotate(${f(d * DAY)} 400 400)`);
      fade(hand, seg(e, 0.6, 0.9));
      now.textContent = names[day];
      days.forEach((el, k) => el.classList.toggle('is-now', k === day));
      const lit = new Set<number>();
      items.forEach((el) => {
        const n = +el.dataset.day!;
        el.classList.toggle('is-on', d > n + 0.35);
        if (n === day && d > n + 0.35) lit.add(+el.dataset.ring!);
      });
      beats.forEach((b, k) => {
        b.toggleAttribute('data-on', lit.has(k));
        b.toggleAttribute('data-now', lit.has(k));
        const what = WEEK[PILLARS[k].id].find(([n]) => n === day)?.[1];
        if (what && lit.has(k)) notes[k].textContent = what;
      });
      fade(sat, lerp(0.35, 1, seg(d, 4.9, 5.4)));
    };
  },
};

/** Everything a scene needs to play: its chart, the page's line through it, and its beats. */
export function player(section: HTMLElement) {
  const id = section.dataset.scene as SceneId;
  const art = section.querySelector<SVGSVGElement>('.fs__art')!, stage = section.querySelector<HTMLElement>('.fs__stage')!;
  const play = SCENE[id](section);
  const lineIn = section.querySelector<SVGLineElement>('[data-in]'), lineOut = section.querySelector<SVGLineElement>('[data-out]');
  const beats = id === 'week' ? [] : Array.from(section.querySelectorAll<HTMLElement>('[data-beat]'));
  const at = BEATS[id] ?? [];
  let top = -900, bottom = 1700;
  return {
    /** Where the stage's own edges are, in the chart's units. */
    measure() {
      const a = art.getBoundingClientRect(), s = stage.getBoundingClientRect(), k = a.width / 800;
      if (!(k > 0)) return;
      top = (s.top - a.top) / k; bottom = (s.bottom - a.top) / k;
      lineIn?.setAttribute('y1', f(top));
    },
    draw(e: number, p: number) {
      play(e, p);
      if (lineIn) lineIn.setAttribute('y2', f(lerp(top, +lineIn.dataset.in!, inOut(seg(e, 0.1, 0.7)))));
      if (lineOut) {
        const q = inOut(seg(p, 0.9, 1)), y = +lineOut.dataset.out!;
        lineOut.setAttribute('y2', f(lerp(y, bottom + 2, q)));
        fade(lineOut, q > 0 ? 1 : 0);
      }
      const now = e > 0.7 ? at.findLastIndex((a) => p >= a) : -1;
      beats.forEach((b, k) => { b.toggleAttribute('data-on', k <= now); b.toggleAttribute('data-now', k === now); });
      section.toggleAttribute('data-done', p > 0.9);
    },
  };
}

/** When each beat's word lights up. */
const BEATS: Partial<Record<SceneId, number[]>> = {
  sources: [0, 0.24, 0.6],
  intel: [0, 0.14, 0.7],
  command: [0, 0.34, 0.8],
  engine: [0, 0.22, 0.5, 0.74],
  studio: [0, 0.18, 0.66],
  forge: [0, 0.5, 0.68, 0.84],
  check: [0, 0.12, 0.3],
};
