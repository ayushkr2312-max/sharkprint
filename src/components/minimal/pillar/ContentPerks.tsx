import type { CSSProperties } from 'react';
import { Rise } from '@/components/minimal/Brand';
import { PlatformIcon } from './PlatformIcons';
import { i } from './Shell';

// What comes with Content, as a board of cards: the clip count that never hits a cap, the
// editors you can talk to, every channel it covers, files you keep, numbers for sponsors, and
// any game from any source. Each card carries a small working picture of its point.

const HANDLES: [string, string][] = [['@yourteam', 'Org'], ['@kai', 'Player'], ['@lumi', 'Creator'], ['@rexplays', 'Streamer']];
const FILES: [string, string][] = [['1v3 to close out map two', '0:28'], ['The ace nobody saw coming', '0:24'], ['Highlights: 2:1 against Team Vision', '8:12']];
const WEEKS: [string, number][] = [['Wk 1', 0.42], ['Wk 2', 0.58], ['Wk 3', 0.5], ['Wk 4', 0.86]];

export function ContentPerks() {
  return (
    <section className="section band invert pk" aria-labelledby="pk-title">
      <span aria-hidden="true" className="texture" />
      <div className="container">
        <div className="head head--split">
          <Rise id="pk-title" className="display" text="What you get with Content." />
          <p className="lead" data-reveal="" style={i(1)}>All of this comes as standard, for the org and for everyone who posts on its behalf.</p>
        </div>
        <div className="pk-grid">
          <article className="pk-card pk-card--cap" data-reveal="" style={i(0)}>
            <p className="pk-label">No monthly cap</p>
            <h3>Every clip worth posting gets made.</h3>
            <p>There’s no limit on how many clips you get in a month. A busy match week gets as many as it needs.</p>
            <div className="pk-count" aria-hidden="true">
              <span className="pk-count__n" data-tally="143">143</span>
              <span className="pk-count__l">clips this month<b>and counting</b></span>
            </div>
          </article>

          <article className="pk-card pk-card--edit" data-reveal="" style={i(1)}>
            <p className="pk-label">Real editors</p>
            <h3>People you can talk to.</h3>
            <p>Editors who follow your scene cut every clip. Leave a note on anything you want changed and they redo it until you’re happy with it.</p>
            <div className="pk-thread" aria-hidden="true">
              <p className="pk-msg pk-msg--you"><b>You</b>Start on the second kill, and make the logo smaller.</p>
              <p className="pk-msg pk-msg--ed"><b>Editor</b>Done. The new cut is up for review.</p>
            </div>
          </article>

          <article className="pk-card" data-reveal="" style={i(2)}>
            <p className="pk-label">Every channel</p>
            <h3>The org, your players, creators and streamers.</h3>
            <p>Clips go out on the org’s accounts and on the channels of everyone who represents you, each in their own style.</p>
            <ul className="pk-handles" aria-hidden="true">
              {HANDLES.map(([h, who]) => <li key={h}><i>{h[1].toUpperCase()}</i><b>{h}</b><span>{who}</span></li>)}
            </ul>
          </article>

          <article className="pk-card" data-reveal="" style={i(3)}>
            <p className="pk-label">Yours to keep</p>
            <h3>Every file stays yours.</h3>
            <p>Download any cut or raw clip whenever you like, and keep all of it if you ever leave.</p>
            <ul className="pk-files" aria-hidden="true">
              {FILES.map(([name, t]) => (
                <li key={name}><span className="pk-files__ext">MP4</span><b>{name}</b><span className="pk-files__t">{t}</span><svg viewBox="0 0 24 24"><path d="M11 3h2v10.2l3.6-3.6 1.4 1.4-6 6-6-6 1.4-1.4 3.6 3.6zM4 19h16v2H4z" /></svg></li>
              ))}
            </ul>
          </article>

          <article className="pk-card" data-reveal="" style={i(4)}>
            <p className="pk-label">For sponsors</p>
            <h3>Numbers to show your partners.</h3>
            <p>Every sponsor tag is tracked, so you can show a partner how many people saw their name each month.</p>
            <div className="pk-bars" aria-hidden="true">
              <p><span>Sponsor tag views</span><b>412K</b></p>
              <ol>{WEEKS.map(([w, h], k) => <li key={w} style={{ '--h': h, '--i': k } as CSSProperties}><i /><span>{w}</span></li>)}</ol>
            </div>
          </article>

          <article className="pk-card pk-card--src" data-reveal="" style={i(5)}>
            <div>
              <p className="pk-label">Any game, any source</p>
              <h3>Wherever your matches live.</h3>
              <p>Any title you compete in, from Twitch, YouTube, Kick, a Drive folder or a file you upload. The posts go to TikTok, Instagram, YouTube, X and Facebook.</p>
            </div>
            <div className="pk-src" aria-hidden="true">
              <span>{(['twitch', 'youtube', 'kick', 'drive', 'dropbox'] as const).map((id) => <PlatformIcon key={id} id={id} />)}</span>
              <span className="pk-src__to"><svg viewBox="0 0 24 24"><path d="M4 11h12.2l-4.6-4.6L13 5l7 7-7 7-1.4-1.4 4.6-4.6H4z" /></svg></span>
              <span>{(['tiktok', 'instagram', 'youtube', 'x', 'facebook'] as const).map((id) => <PlatformIcon key={id} id={id} />)}</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
