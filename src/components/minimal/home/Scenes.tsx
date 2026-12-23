import type { CSSProperties, ReactNode } from 'react';
import { Icon, type Pillar } from '@/components/ui/Icon';
import { PlatformIcon, type PlatformId } from '@/components/minimal/pillar/PlatformIcons';
import { DAYS, MATCH_DAY, PILLARS, WEEK } from '@/content/minimal';
import { JOBS, SCALES, SCENES, SOURCES_IN, WEIGHTS, type SceneId } from '@/content/home';
import {
  arc, BELT, BLOCKS, CREATORS, CROWD, CUT_X, DAY, DIAL, EXTRAS, ORBIT, OUT_X, PICK, PICKED, polar, REACH, SCREEN, SEESAW, SRC_X, TEAMS, TILES, WAVE,
} from './geometry';
import { Glyph, Person, Shark, Tick, type GlyphId } from './glyphs';

const at = (x: number, y: number, s = 1) => `translate(${x} ${y})${s === 1 ? '' : ` scale(${s})`}`;
/** A line that can draw itself: its length counts as 1. */
const Line = ({ d, k, className = 'ln-ink' }: { d: string; k?: string; className?: string }) => <path d={d} pathLength={1} data-draw-k={k} className={`draw ${className}`} />;
/** The platforms' own marks and the pillar icons, placed inside a chart. */
const Brand = ({ id, s = 32 }: { id: PlatformId; s?: number }) => <svg x={-s / 2} y={-s / 2} width={s} height={s} className="g-fill"><PlatformIcon id={id} /></svg>;
const PillarIcon = ({ id, s = 36 }: { id: Pillar; s?: number }) => <svg x={-s / 2} y={-s / 2} width={s} height={s}><Icon name={id} strokeWidth={6.5} /></svg>;

/** One screen of the chart. The stage holds still while its chart plays; the page's one line
 *  comes in at the top (down to `from`) and leaves at the bottom (from `to`). */
export function Scene({ id, anchor, href, tone = '', len, from, to, children }: {
  id: SceneId; anchor: string; href?: string; tone?: string; len: number; from?: number; to: number; children: ReactNode;
}) {
  const { name, line, beats, alt } = SCENES[id];
  return (
    <section id={anchor} className={`fs band ${tone}`} data-scene={id} aria-labelledby={`${anchor}-name`} style={{ '--len': len } as CSSProperties}>
      <div className="fs__stage">
        <svg className="fs__art" viewBox="0 0 800 800" role="img" aria-label={alt}>
          {from !== undefined && <line className="thread" data-in={from} x1="400" x2="400" y1="-900" y2={from} />}
          <line className="thread" data-out={to} x1="400" x2="400" y1={to} y2="1700" />
          <g className="fs__chart">{children}</g>
        </svg>
        <div className="fs__head">
          <h2 id={`${anchor}-name`} className="fs__name">{name}</h2>
          <p className="fs__line">{line}</p>
        </div>
        {beats.length > 0 && <ol className="fs__beats">{beats.map(([b, d]) => <li key={b} data-beat=""><b>{b}</b><span><i>{d}</i></span></li>)}</ol>}
        {id === 'week' && <ul className="fs__beats">{PILLARS.map((p) => <li key={p.id} data-beat=""><b>{p.name}</b><span><i data-item="" /></span></li>)}</ul>}
        {href && (
          <a className="fs__go" href={href} aria-label={`Know more about ${name}`}>
            <span>Know more</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
        )}
      </div>
    </section>
  );
}

/** The scales: a small shark against a big org. The five pillars slide in under the shark one
 *  by one until the beam tips. */
export function Scales() {
  const { apex: [ax, ay], arm, rise, slabH, slabGap, ball, foot } = SEESAW;
  return (
    <section className="statement scales band field" aria-label="What we do">
      <span aria-hidden="true" className="texture texture--own" />
      <div className="fs__head scales__head" data-k="words">
        <h2 className="fs__name">{SCALES.name}</h2>
        <p className="fs__line">{SCALES.line}</p>
      </div>
      <svg className="scales__art" viewBox="0 0 800 800" role="img" aria-label="Scales: a small shark standing on five blocks, Sightline, HQ, Content, Creators and Platforms, outweighs a much bigger org.">
        <g data-k="post">
          <path className="f-ink" d={`M${ax} ${ay}L${ax + 62} ${ay + 128}H${ax - 62}Z`} />
          <path className="ln-ink" d="M200 669H600" />
        </g>
        <line data-k="beam" className="ln-ink ln-thick" x1={ax - arm} y1={ay + rise} x2={ax + arm} y2={ay - rise} />
        <g data-k="them" transform={at(ax + arm, ay - rise)}>
          <circle cy={-ball - 4} r={ball} className="f-ink" />
          <g className="on-ink" transform={at(0, -ball - 4)}><Glyph id="crown" s={84} /></g>
        </g>
        <g data-k="us" transform={at(ax - arm, ay + rise)}>
          <path data-k="pan" className="ln-ink ln-thick" d={`M0 0V${-foot}M-98 ${-foot}H98`} />
          {PILLARS.map((p, n) => (
            <g key={p.id} data-k="slab" transform={at(0, -foot - 9 - (PILLARS.length - n) * (slabH + slabGap) + slabGap)}>
              <rect x="-98" width="196" height={slabH} rx="10" className="f-ink" />
              <text x="0" y="28" className="tx tx-on" textAnchor="middle">{p.name}</text>
              <text x="-118" y="27" textAnchor="end" className="tx tx-s wide">{WEIGHTS[p.id]}</text>
            </g>
          ))}
          <g data-k="shark" transform={at(0, -foot - 9 - PILLARS.length * (slabH + slabGap) - 58)}><g className="scales__shark"><Shark w={184} /></g></g>
        </g>
        <line className="thread" data-out="669" x1="400" x2="400" y1="669" y2="1700" />
      </svg>
    </section>
  );
}

/** Six public sources into one mark, five jobs out. */
export function Sources() {
  return (
    <Scene id="sources" anchor="sources" tone="invert" len={1.3} to={746}>
      {SRC_X.map((x, n) => {
        const d = `M${x} 212C${x} 300 400 250 400 338`;
        return (
          <g key={x}>
            <Line d={d} k="in" className={n === 5 ? 'ln-rule' : 'ln-ink'} />
            <path d={d} data-k="flow" className="flow" />
          </g>
        );
      })}
      {OUT_X.map((x) => {
        const d = `M400 462C400 550 ${x} 510 ${x} 590`;
        return <g key={x}><Line d={d} k="out" /><path d={d} data-k="flow" className="flow" /></g>;
      })}
      {SOURCES_IN.map(([name, g], n) => (
        <g key={name} data-k="src" transform={at(SRC_X[n], 178)}>
          <rect x="-34" y="-34" width="68" height="68" rx="18" className={n === 5 ? 'box box--dash' : 'box'} />
          <Glyph id={g} s={34} />
          <text y="-52" textAnchor="middle" className="tx">{name}</text>
        </g>
      ))}
      <g data-k="hub" transform={at(400, 400)}>
        <circle r="62" className="f-blue" />
        <g className="on-blue"><Shark w={86} /></g>
      </g>
      {PILLARS.map((p, n) => (
        <g key={p.id} data-k="job" transform={at(OUT_X[n], 626)}>
          <circle r="36" className="f-ink" />
          <g className="on-ink"><PillarIcon id={p.id} /></g>
          <text y="70" textAnchor="middle" className="tx">{p.name}</text>
          <text y="96" textAnchor="middle" className="tx tx-s dim">{JOBS[p.id]}</text>
        </g>
      ))}
    </Scene>
  );
}

const penta = (r: number) => [0, 1, 2, 3, 4].map((k) => polar(r, k * 72 - 90).join(' ')).join(' ');

/** Three rosters. Each player moves out by their score, so the best team makes the biggest shape. */
export function Analyst({ href }: { href: string }) {
  return (
    <Scene id="intel" anchor="analyst" href={href} len={1.45} from={112} to={574}>
      <g data-k="bus" opacity="0">
        <Line k="bus" d="M400 112H208Q190 112 190 130V288" />
        <Line k="bus" d="M400 112V288" />
        <Line k="bus" d="M400 112H592Q610 112 610 130V288" />
      </g>
      <g data-k="pickline"><path className="ln-ink" d="M400 112V170" /></g>
      {TEAMS.map((t, n) => {
        const won = n === PICK, big = PICKED / REACH;
        return (
          <g key={t.x} data-k="team" transform={at(won ? 400 : t.x, 400)} opacity={won ? 1 : 0}>
            {[1, 0.5].map((s) => <polygon key={s} data-k="scale" data-r={s * REACH} points={penta(s * REACH * (won ? big : 1))} className="ln-rule" />)}
            <polygon data-k="shape" points={t.scores.map((s, k) => polar(s * REACH * (won ? big : 1), k * 72 - 90).join(' ')).join(' ')} className={won ? 'f-blue' : 'f-soft'} />
            {t.scores.map((s, k) => {
              const [x, y] = polar(s * REACH * (won ? big : 1), k * 72 - 90);
              return <g key={k} data-k="player" transform={at(x, y, won ? 1.5 : 1)}><Person r={20} /></g>;
            })}
          </g>
        );
      })}
      {TEAMS.map((t) => (
        <g key={t.name} data-k="label" transform={at(t.x, 400 + REACH + 58)} opacity="0">
          <text textAnchor="middle" className="tx">{t.name}</text>
          <text data-k="score" data-to={t.total} y="42" textAnchor="middle" className="tx tx-num">{t.total}</text>
        </g>
      ))}
      <g data-k="tick" transform={at(400, 362)} className="on-blue"><Tick s={112} /></g>
      <g data-k="verdict" transform={at(400, 476)}><text textAnchor="middle" className="tx tx-black">{TEAMS[PICK].name}</text><text y="30" textAnchor="middle" className="tx tx-s tx-black">Score {TEAMS[PICK].total} of 100</text></g>
    </Scene>
  );
}

const TREND = [156, 144, 148, 120, 126, 84, 72, 26];
const FOLLOWERS: Record<string, [number, string]> = { youtube: [48, 'K'], tiktok: [121, 'K'], twitch: [19, 'K'], x: [31, 'K'] };

/** Tiles from everywhere, gathered onto one live screen; a report slides out of it. */
export function Hq({ href }: { href: string }) {
  const inside = (id: string, w: number, h: number) => {
    if (id === 'chart') {
      const pts = TREND.map((y, k) => `${24 + (k * (w - 48)) / 7} ${y + 36}`).join('L');
      return <><text x="24" y="38" className="tx tx-s tx-black">Reach</text><text data-k="count" data-to="412" data-unit="K" x="24" y="78" className="tx tx-num tx-black">412K</text><Line k="trend" d={`M${pts}`} className="ln-black ln-thick" /><circle data-k="tip" cx={w - 24} cy={TREND[7] + 36} r="9" className="f-black" /></>;
    }
    if (id === 'bars') return [0.35, 0.55, 0.45, 0.8, 1].map((s, k) => <rect key={k} data-k="bar" x={26 + k * 16.5} y={h - 26 - 56 * s} width="10" height={56 * s} data-h={56 * s} rx="3" className="f-ink" />);
    if (id === 'trophy') return <><Glyph id="trophy" s={38} x={w / 2} y={h / 2 - 16} /><text x={w / 2} y={h - 18} textAnchor="middle" className="tx">14 : 5</text></>;
    if (id === 'partners') {
      return [0, 1, 2].map((k) => (
        <g key={k} transform={at(44, 28 + k * 26)}>
          <circle r="7" className="f-ink" />
          <rect x="22" y="-4" width="150" height="8" rx="4" className="f-rule" />
          <rect data-k="meter" x="22" y="-4" width={[150, 118, 136][k]} data-w={[150, 118, 136][k]} height="8" rx="4" className="f-ink" />
          <g transform={at(196, 0)}><Tick s={16} /></g>
        </g>
      ));
    }
    const [n, unit] = FOLLOWERS[id];
    return <><g transform={at(w / 2, h / 2 - 16)}><Brand id={id as PlatformId} s={36} /></g><text data-k="count" data-to={n} data-unit={unit} x={w / 2} y={h - 18} textAnchor="middle" className="tx">{n}{unit}</text></>;
  };
  const cx = SCREEN.x + SCREEN.w / 2, bottom = SCREEN.y + SCREEN.h;
  return (
    <Scene id="command" anchor="hq" href={href} len={1.45} from={SCREEN.y} to={738}>
      <g data-k="doc" transform={at(cx, bottom + 38)}>
        <path className="ln-ink" d="M0 -38V0" />
        <rect x="-56" width="112" height="150" rx="14" className="box" />
        <text y="32" textAnchor="middle" className="tx tx-s">Report</text>
        <path className="ln-rule" d="M-32 50H32M-32 68H8" />
        <circle cy="110" r="21" className="f-blue" />
        <g transform={at(0, 110)} className="on-blue"><Tick s={22} /></g>
      </g>
      <rect data-k="glass" x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} rx="26" className="f-paper" />
      <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} rx="26" pathLength={1} data-draw-k="screen" className="draw ln-ink" />
      {TILES.map((t) => (
        <g key={t.id} data-k="tile" transform={at(t.x, t.y)}>
          <rect width={t.w} height={t.h} rx="16" className={t.id === 'chart' ? 'f-blue' : 'f-well'} />
          {inside(t.id, t.w, t.h)}
        </g>
      ))}
    </Scene>
  );
}

const POSTS: PlatformId[] = ['youtube', 'tiktok', 'instagram', 'x', 'facebook'];
const MOMENTS: [GlyphId, string][] = [['aim', 'Ace'], ['people', 'Comms'], ['trophy', 'Win'], ['crown', 'MVP'], ['heart', 'Fans']];

/** One long broadcast across the whole screen: moments found, cut and posted. */
export function Content({ href }: { href: string }) {
  return (
    <Scene id="engine" anchor="content" href={href} len={1.6} from={118} to={744}>
      <g data-k="wave">
        {WAVE.map((b) => <rect key={b.x} data-k={b.hit >= 0 ? 'hit' : undefined} data-hit={b.hit >= 0 ? b.hit : undefined} x={b.x - 3.5} y={200 - b.h / 2} width="7" height={b.h} rx="3.5" className={b.hit >= 0 ? 'wv is-hit' : 'wv'} />)}
      </g>
      <line data-k="head" x1="400" x2="400" y1="104" y2="296" className="ln-blue ln-thick" opacity="0" />
      <text data-k="time" x="400" y="322" textAnchor="middle" className="tx tx-s" opacity="0">0:00:00</text>
      {CUT_X.map((x, n) => (
        <g key={x}>
          <Line k="cut" d={`M${x} 288V346`} />
          <g data-k="clip" transform={at(x, 434)}>
            <rect x="-49" y="-87" width="98" height="174" rx="16" className="f-ink" />
            <g className="on-ink"><Glyph id={MOMENTS[n][0]} s={40} y={-30} /><text y="22" textAnchor="middle" className="tx tx-s">{MOMENTS[n][1]}</text></g>
            <rect x="-28" y="40" width="56" height="8" rx="4" className="f-blue" />
            <rect x="-18" y="56" width="36" height="8" rx="4" className="f-blue" />
          </g>
          <Line k="send" d={`M${x} 523V572`} />
          <g data-k="post" transform={at(x, 602)}>
            <circle r="30" className="f-blue" />
            <g className="on-blue"><Brand id={POSTS[n]} s={28} /></g>
          </g>
          <Line k="join" d={x === 400 ? 'M400 634V744' : `M${x} 634V${680}Q${x} 706 ${x + Math.sign(400 - x) * 26} 706H${400 - Math.sign(400 - x) * 26}Q400 706 400 732V744`} />
        </g>
      ))}
    </Scene>
  );
}

/** Creators with your kind of fans come into orbit, and their fans gather round you. */
export function Creators({ href }: { href: string }) {
  let yes = 0;
  return (
    <Scene id="studio" anchor="creators" href={href} len={1.45} from={338} to={462}>
      <circle cx="400" cy="400" r={ORBIT} data-k="orbit" className="ln-rule" />
      {CROWD.map(([x, y], k) => <circle key={k} data-k="crowd" cx={x} cy={y} r="5" className="f-blue" />)}
      <g data-k="hub" transform={at(400, 400)}><circle r="62" className="f-ink" /><g className="hub-mark"><Shark w={84} /></g></g>
      {CREATORS.map((c, n) => {
        const [x, y] = c.yes ? polar(ORBIT, c.deg, 400, 400) : [400 + c.from[0], 400 + c.from[1]];
        if (c.yes) yes++;
        return (
          <g key={n} data-k={c.yes ? 'match' : 'other'} data-n={c.yes ? yes - 1 : undefined} transform={at(x, y)} opacity={c.yes ? 1 : 0}>
            {c.fans.map(([fx, fy], k) => <circle key={k} data-k="fan" cx={fx} cy={fy} r="5" className={c.yes ? 'fan is-ours' : 'fan'} />)}
            <Person r={24} />
            <g data-k="fit" transform={at(34, -30)}><rect x="-31" y="-16" width="62" height="32" rx="16" className={c.yes ? 'f-blue' : 'f-well'} /><text y="6" textAnchor="middle" className={c.yes ? 'tx tx-s tx-black' : 'tx tx-s'}>{c.fit}%</text></g>
          </g>
        );
      })}
    </Scene>
  );
}

/** A site built block by block, then the store, bracket and bot that hang off it. */
export function Platforms({ href }: { href: string }) {
  return (
    <Scene id="forge" anchor="platforms" href={href} len={1.6} from={168} to={536}>
      <g data-k="extra" transform={at(...EXTRAS[0])}>
        <rect x="-110" y="-96" width="220" height="192" rx="20" className="box" />
        <path className="ln-ink" d="M-78 -56H-30V-16H-78M-78 16H-30V56H-78M-30 -36H26V36H-30M26 0H60" />
        <circle cx="70" cy="0" r="13" className="f-blue" />
      </g>
      <rect data-k="glass" x="120" y="168" width="560" height="368" rx="24" className="f-paper" />
      <rect x="120" y="168" width="560" height="368" rx="24" pathLength={1} data-draw-k="browser" className="draw ln-ink" />
      <g data-k="block" transform={at(...BLOCKS[0])}>
        <circle cx="-252" r="5" className="f-ink" /><circle cx="-234" r="5" className="f-ink" /><circle cx="-216" r="5" className="f-ink" />
        <rect x="-120" y="-13" width="240" height="26" rx="13" className="f-well" />
        <text y="5" textAnchor="middle" className="tx tx-xs">yourorg.gg</text>
      </g>
      <g data-k="block" transform={at(...BLOCKS[1])}>
        <rect x="-256" y="-68" width="512" height="136" rx="14" className="f-blue" />
        <g className="on-blue"><Shark w={150} /></g>
      </g>
      {[0, 1, 2, 3, 4].map((k) => (
        <g key={k} data-k="block" transform={at(...BLOCKS[2 + k])}>
          <rect x="-46" y="-40" width="92" height="80" rx="14" className="f-well" />
          <Person r={22} />
        </g>
      ))}
      <g data-k="block" transform={at(...BLOCKS[7])}>
        <rect x="-256" y="-26" width="512" height="52" rx="14" className="f-ink" />
        <text y="9" textAnchor="middle" className="tx tx-score">You 2 : 1 Them</text>
      </g>
      <g data-k="extra" transform={at(...EXTRAS[1])}>
        <rect x="-68" y="-116" width="136" height="232" rx="24" className="box" />
        <rect x="-48" y="-92" width="96" height="112" rx="14" className="f-blue" />
        <g className="on-blue"><Glyph id="bag" s={56} y={-36} /></g>
        <rect x="-48" y="40" width="96" height="10" rx="5" className="f-rule" />
        <rect x="-48" y="62" width="96" height="36" rx="18" className="f-ink" />
        <text y="86" textAnchor="middle" className="tx tx-s tx-paper">Buy</text>
      </g>
      <g data-k="extra" transform={at(...EXTRAS[2])}>
        <path className="f-ink" d="M-94 -34H94A18 18 0 0 1 112 -16V16A18 18 0 0 1 94 34H-58L-84 56V34H-94A18 18 0 0 1 -112 16V-16A18 18 0 0 1 -94 -34Z" />
        <g className="on-ink" transform={at(-78, 0)}><Brand id="discord" s={34} /></g>
        <text x="16" y="7" textAnchor="middle" className="tx tx-s tx-paper">Match in 1 hour</text>
      </g>
    </Scene>
  );
}

const DRAFTS: GlyphId[] = ['plan', 'film', 'signal'];

/** A belt of drafts through one person. Dashed on the way in, signed on the way out. */
export function Check() {
  return (
    <Scene id="check" anchor="checked" tone="invert" len={1.3} from={312} to={488}>
      <path className="ln-rule" d="M-1400 506H312M488 506H2200" />
      {Array.from({ length: BELT.n }, (_, n) => (
        <g key={n} data-k="doc" transform={at(400 + (n - 2) * BELT.gap, BELT.y)}>
          <g data-k="turn">
            <rect x="-56" y="-74" width="112" height="148" rx="14" className="box draft" />
            <Glyph id={DRAFTS[n % 3]} s={30} x={-28} y={-44} />
            <path className="ln-ink" d="M2 -44H32M-36 -14H32M-36 6H8" />
            {n % 3 === 1 && <g className="flagged"><circle cy="42" r="20" className="f-ink" /><path className="ln-paper" d="M0 32V43M0 51V51.5" /></g>}
            <g className="signed"><circle cy="38" r="20" className="f-blue" /><g transform={at(0, 38)} className="on-blue"><Tick s={20} /></g></g>
          </g>
        </g>
      ))}
      <text x="190" y="556" textAnchor="middle" className="tx dim">Drafts</text>
      <text x="610" y="556" textAnchor="middle" className="tx dim">Signed off</text>
      <g data-k="gate" transform={at(400, 400)}>
        <circle r="88" className="box" />
        <circle data-k="pulse" r="88" className="ln-blue" opacity="0" />
        <Person r={60} blue />
      </g>
    </Scene>
  );
}

/** The match week as a dial: a ring for each pillar, a slice for each day, Saturday in blue. */
export function Week() {
  const { r0, step, w, out, label } = DIAL;
  const edge = (r: number, n: number) => polar(r, n * DAY - 90, 400, 400).join(' ');
  return (
    <Scene id="week" anchor="week" len={1.6} from={70} to={782}>
      <path data-k="sat" className="f-blue" d={`M${edge(92, MATCH_DAY)}L${edge(out + 6, MATCH_DAY)}A${out + 6} ${out + 6} 0 0 1 ${edge(out + 6, MATCH_DAY + 1)}L${edge(92, MATCH_DAY + 1)}A92 92 0 0 0 ${edge(92, MATCH_DAY)}Z`} />
      {PILLARS.map((p, k) => <circle key={p.id} cx="400" cy="400" r={r0 + k * step} className="dial__ring" />)}
      {PILLARS.map((p, k) => WEEK[p.id].map(([day, what]) => (
        <path key={what} data-k="item" data-day={day} data-ring={k} className={day === MATCH_DAY ? 'dial__item is-sat' : 'dial__item'} strokeWidth={w} d={arc(r0 + k * step, day * DAY - 90 + 8 + (4 - k) * 1.5, (day + 1) * DAY - 90 - 8 - (4 - k) * 1.5)}>
          <title>{`${DAYS[day]}, ${p.name}: ${what}`}</title>
        </path>
      )))}
      {DAYS.map((d, n) => {
        const [x, y] = polar(label, (n + 0.5) * DAY - 90, 400, 408);
        return <text key={d} data-k="day" x={x} y={y} textAnchor="middle" className="tx">{d}</text>;
      })}
      <g data-k="hand"><line x1="400" x2="400" y1="312" y2={400 - out - 4} className="ln-ink ln-thick" /><circle cx="400" cy={400 - out - 4} r="8" className="f-ink" /></g>
      <text data-k="now" x="400" y="416" textAnchor="middle" className="tx tx-now">Sun</text>
    </Scene>
  );
}
