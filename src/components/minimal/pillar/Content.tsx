import type { CSSProperties } from 'react';
import { Rise } from '@/components/minimal/Brand';
import type { PillarPage as Page } from '@/content/pillarPages';
import { Clip } from './Clip';
import { ContentFlow } from './ContentFlow';
import { PlatformIcon, type PlatformId } from './PlatformIcons';
import { Faq, Pairs, Sources, Wall } from './Common';
import { ContentCompare } from './ContentCompare';
import { ContentPerks } from './ContentPerks';
import { i, pad, pillarOf, PillarShell } from './Shell';

// Content: the hero sums up one match's run (a VOD in, moments flagged, shorts cut, posts out),
// every platform gets its own cut, and the whole run, VOD to post, goes down one spine.

const RUN: [string, string, string, PlatformId[]][] = [
  ['Sent in', '1', 'VOD of Saturday against Team Vision, 3h 12m long', ['twitch']],
  ['Flagged', '9', 'moments from the comms, casters and chat', []],
  ['Cut', '6', 'shorts with your logo and subtitles', []],
  ['Posted', '4', 'platforms, in one click', ['tiktok', 'instagram', 'youtube', 'x']],
];
const MARKS = [0.07, 0.16, 0.27, 0.39, 0.5, 0.62, 0.74, 0.86, 0.95];

export function ContentPage({ page }: { page: Page }) {
  const p = pillarOf(page);
  return (
    <PillarShell page={page}>
      {/* The name, and one match's run in four numbers beneath it. */}
      <section id="top" className="ct-hero band" aria-labelledby="ct-title">
        <div className="container ct-hero__grid">
          <div>
            <p className="ct-kind"><span>{pad(3)}</span>{p.kind}</p>
            <h1 id="ct-title" className="ct-name">{p.name}</h1>
          </div>
          <div className="ct-hero__side">
            <p className="ct-head">{page.headline}</p>
            <p className="ct-lead">{page.lead}</p>
          </div>
        </div>
        <div className="container">
          <ol className="ct-run" aria-label="One match, start to finish">
            {RUN.map(([label, big, small, icons], n) => (
              <li key={label} className="ct-run__step" style={i(n)} data-last={n === RUN.length - 1 ? '' : undefined}>
                <p className="ct-run__label"><span>{pad(n + 1)}</span>{label}</p>
                <p className="ct-run__big">{big}</p>
                <p className="ct-run__small">{small}</p>
                {n === 1 && (
                  <span className="ct-run__tape" aria-hidden="true">
                    {MARKS.map((m, k) => <i key={m} style={{ '--at': m, '--i': k } as CSSProperties} />)}
                  </span>
                )}
                {icons.length > 0 && <span className="ct-run__icons" aria-hidden="true">{icons.map((id) => <PlatformIcon key={id} id={id} />)}</span>}
                {n === 2 && <span className="ct-run__bars" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map((k) => <i key={k} style={i(k)} />)}</span>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Every platform, its own cut. */}
      <section className="section band field ct-cuts" aria-labelledby="ct-cuts-title">
        <span aria-hidden="true" className="texture" />
        <div className="container">
          <div className="head head--split">
            <Rise id="ct-cuts-title" className="display" text="Every platform gets its own cut." />
            <p className="lead" data-reveal="" style={i(1)}>{page.gains[1]}</p>
          </div>
          <div className="ct-cuts__row">
            <figure className="ct-cut" data-reveal="" style={i(0)}>
              <Clip t="0:28" cap="1v3 to close out map two" />
              <figcaption><b>Vertical</b>TikTok, Reels and Shorts, with subtitles</figcaption>
            </figure>
            <figure className="ct-cut ct-cut--wide" data-reveal="" style={i(1)}>
              <Clip t="8:12" cap="Highlights: 2:1 against Team Vision" wide />
              <figcaption><b>Full highlights</b>YouTube, the match told in minutes</figcaption>
            </figure>
            <figure className="ct-cut" data-reveal="" style={i(2)}>
              <Clip t="0:19" cap="Kai calls the final round" on handle="@kai" />
              <figcaption><b>Player channels</b>{page.gains[2]}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* The whole run, from the VOD you send to the post going out. */}
      <ContentFlow />

      <Wall page={page} />
      <ContentCompare />
      <ContentPerks />
      <Sources page={page} title="Built from what’s already out there." />
      <Pairs page={page} />
      <Faq page={page} />
    </PillarShell>
  );
}
