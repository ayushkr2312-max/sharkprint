import { rng } from '@/lib/env';

// Where everything sits in the home page's charts. Each chart is 800 × 800 units with the
// page's one line running through its middle (x = 400). The markup (Scenes.tsx) draws each
// chart finished from these; the motion (play.ts) plays it from the start.

export const round = (n: number) => Math.round(n * 100) / 100;
export const polar = (r: number, deg: number, cx = 0, cy = 0) =>
  [round(cx + r * Math.cos((deg * Math.PI) / 180)), round(cy + r * Math.sin((deg * Math.PI) / 180))] as const;

/* Scales: you on the left, the big org on the right. */
export const SEESAW = { apex: [400, 540] as const, arm: 250, rise: 62, slabH: 40, slabGap: 5, ball: 118, foot: 30 };

/* Sources: six in, five out. */
export const SRC_X = [150, 250, 350, 450, 550, 650];
export const OUT_X = [160, 280, 400, 520, 640];

/* Analyst: three teams, each player's score sets how far they sit from the middle. */
export const TEAMS = [
  { name: 'Orbit', total: 61, x: 190, scores: [0.5, 0.9, 0.35, 0.7, 0.45] },
  { name: 'Vanta', total: 94, x: 400, scores: [0.96, 0.88, 1, 0.92, 0.98] },
  { name: 'Halcyon', total: 58, x: 610, scores: [0.8, 0.4, 0.62, 0.3, 0.75] },
];
export const PICK = 1;
export const RING = 54, REACH = 88, PICKED = 208;

/* HQ: tiles on a 4 × 3 grid inside one screen, and where each lies before it's gathered. */
export const SCREEN = { x: 110, y: 170, w: 580, h: 380 };
const CELL = { w: 128, h: 108, gap: 12, pad: 16 };
const tile = (id: string, c: number, r: number, cw: number, rh: number, from: [number, number, number]) => ({
  id, from,
  w: cw * CELL.w + (cw - 1) * CELL.gap, h: rh * CELL.h + (rh - 1) * CELL.gap,
  x: SCREEN.x + CELL.pad + c * (CELL.w + CELL.gap), y: SCREEN.y + CELL.pad + r * (CELL.h + CELL.gap),
});
export const TILES = [
  tile('chart', 0, 0, 2, 2, [-190, 210, -13]),
  tile('youtube', 2, 0, 1, 1, [-330, -60, 16]),
  tile('tiktok', 3, 0, 1, 1, [150, 330, -20]),
  tile('twitch', 2, 1, 1, 1, [40, 250, 12]),
  tile('x', 3, 1, 1, 1, [230, -130, 24]),
  tile('bars', 0, 2, 1, 1, [-230, -160, 20]),
  tile('trophy', 1, 2, 1, 1, [96, -310, -14]),
  tile('partners', 2, 2, 2, 1, [150, 130, 9]),
];

/* Content: one long broadcast, five moments. */
const r = rng(11);
export const BAR = 14;
export const CUT_X = [148, 274, 400, 526, 652];
export const WAVE = Array.from({ length: 191 }, (_, k) => {
  const x = 400 + (k - 95) * BAR;
  const hit = CUT_X.findIndex((c) => Math.abs(c - x) < BAR * 1.5);
  return { x, hit, h: round(hit >= 0 ? 118 + r() * 36 : 14 + r() * 52) };
});

/* Creators: five whose fans are yours, four whose aren't. */
export const ORBIT = 232;
const c = rng(5);
const fans = Array.from({ length: 11 }, (_, k) => polar(40 + c() * 14, k * (360 / 11) + c() * 14));
export const CREATORS = [
  ...[-54, 18, 90, 162, 234].map((deg, k) => ({ yes: true, deg, fit: [91, 88, 94, 86, 90][k], from: [[230, -250], [340, 40], [-60, 262], [-330, 130], [-200, -190]][k] as [number, number], fans })),
  ...[[96, -226], [180, 230], [-215, 300], [-420, -60], [470, -170], [480, 110]].map((from, k) => ({ yes: false, fit: [22, 31, 14, 27, 18, 35][k], deg: 0, from: from as [number, number], fans })),
];
export const CROWD = Array.from({ length: 55 }, (_, k) => polar(k % 2 ? 96 : 116, k * (360 / 55) - 90, 400, 400));

/* Platforms: the site's blocks, then what hangs off it (back to front). */
export const BLOCKS: [number, number][] = [[400, 194], [400, 288], ...[0, 1, 2, 3, 4].map((k): [number, number] => [190 + k * 105, 410]), [400, 490]];
export const EXTRAS: [number, number][] = [[170, 590], [640, 580], [626, 146]];

/* Checked: drafts on a belt, through one person. */
export const BELT = { gap: 190, n: 9, y: 400 };

/* Match week: a dial of seven days and five pillars. */
export const DIAL = { r0: 122, step: 42, w: 24, out: 322, label: 362 };
export const arc = (radius: number, a: number, b: number, cx = 400, cy = 400) => {
  const [x0, y0] = polar(radius, a, cx, cy), [x1, y1] = polar(radius, b, cx, cy);
  return `M${x0} ${y0}A${radius} ${radius} 0 0 1 ${x1} ${y1}`;
};
export const DAY = 360 / 7;
