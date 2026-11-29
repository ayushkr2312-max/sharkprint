import type { CSSProperties } from 'react';
import { Rise } from '@/components/minimal/Brand';
import { Clip, Frame } from './Clip';
import { PlatformIcon, type PlatformId } from './PlatformIcons';
import { i, pad } from './Shell';

// The whole run, top to bottom, on one spine: the org sends a VOD, software scans and transcribes
// it, each short is built in layers to the org's own rules, the org approves it, and it goes out
// to every platform from one screen. The spine fills as you read, and each stage's picture plays
// its part as it reaches the middle of the screen (PillarMotion).

const v = (o: Record<string, number | string>) => o as CSSProperties;

const SOURCES: [PlatformId, string][] = [
  ['twitch', 'Twitch'], ['youtube', 'YouTube'], ['kick', 'Kick'],
  ['tiktok', 'TikTok Live'], ['facebook', 'Facebook'], ['x', 'X'],
  ['drive', 'Google Drive'], ['dropbox', 'Dropbox'], ['upload', 'Upload a file'],
];

// Three signals the scan reads, as bars along the VOD. Peaks are where a moment gets flagged.
const BARS = 64;
const PEAKS: [number, number][] = [[0, 0.16], [1, 0.16], [2, 0.27], [0, 0.39], [1, 0.39], [2, 0.5], [1, 0.62], [0, 0.74], [0, 0.86], [1, 0.86], [2, 0.86]];
const FLAGS: [number, number][] = [[0, 0.07], [1, 0.16], [2, 0.27], [0, 0.39], [2, 0.5], [1, 0.62], [0, 0.74], [1, 0.86], [2, 0.95]];
const TRACKS = ['Kill feed', 'Voices', 'Chat'];
const noise = (t: number, k: number) => {
  const x = Math.sin((k + 1) * 12.9898 + t * 78.233 * (k + 2)) * 43758.5453;
  return x - Math.floor(x);
};
const height = (t: number, k: number) => {
  const x = (k + 0.5) / BARS;
  let h = 0.14 + noise(t, k) * 0.26;
  PEAKS.forEach(([tr, at]) => { if (tr === t) h = Math.max(h, 1 - Math.abs(x - at) * 26); });
  return Math.min(1, Math.max(0.1, h));
};
const LINES: [number, string, string, string][] = [
  [0.16, '0:31:05', 'Kai', 'One left, three on him. Stay off the site.'],
  [0.39, '1:14:40', 'Caster', 'That’s five! He’s taken the whole team!'],
  [0.62, '1:58:12', 'Kai', 'We’re still in this. Two rounds, let’s go.'],
  [0.86, '2:45:30', 'Kai', 'Everyone on B. Hold. Hold. Go!'],
];

// The layers of one short, top of the stack first, and where the org has asked for each one.
const LAYERS: [string, string, string][] = [
  ['logo', 'Your logo', 'Top right, at 80%'],
  ['subs', 'Subtitles', 'Centre, key word in your blue'],
  ['cam', 'Facecam', 'Top third, rounded'],
  ['sponsor', 'Sponsor tag', 'Bottom, last 3 seconds'],
  ['game', 'Gameplay', 'Full frame, cropped to 9:16'],
];

const REVIEW: [string, string, number, string?][] = [
  ['1v3 to close out map two', '0:28', 0],
  ['The ace nobody saw coming', '0:24', 1],
  ['Kai calls the final round', '0:19', 4, 'At 0:03, start on the second kill.'],
  ['Comms from the deciding round', '0:33', 2],
  ['The opening duel, slowed down', '0:22', 5],
  ['Highlights: 2:1 against Team Vision', '8:12', 3],
];

const POST_TO: [PlatformId, string, boolean][] = [
  ['tiktok', 'TikTok', true], ['instagram', 'Reels', true], ['youtube', 'Shorts', true], ['x', 'X', true], ['facebook', 'Facebook', false],
];

const STAGES: [string, string, string][] = [
  ['You send the VOD', 'Paste a link to the match or the stream, wherever it’s hosted, or share the folder it sits in. Raw footage and comms recordings work too.', '1 VOD, 3h 12m'],
  ['We scan and transcribe it', 'Software goes through the whole VOD and writes down every word said: your players’ comms, the casters, the streamer. It flags moments from the kill feed, voices getting louder and the chat speeding up, and our editors pick the ones worth posting.', '9 moments flagged, 6 picked'],
  ['We cut it in your style', 'Each short is built in layers, and you choose what goes on it and where: your logo, your colours, the facecam, the subtitles, a sponsor’s tag. You set it up once and every clip after that follows it.', '6 shorts, cut and subtitled'],
  ['You approve it', 'Every clip comes to a review page for your staff. Approve it, or leave a note on the second you want changed and we send back a new cut.', '5 approved, 1 sent back'],
  ['You post it in one click', 'Approved clips wait on your dashboard with a caption and hashtags already written for each platform. Change them if you want, pick where the clip goes and press post. You never download a file or upload it again.', 'Live on 4 platforms'],
];

function Intake() {
  return (
    <div className="fl-card fl-in">
      <div className="fl-in__field">
        <PlatformIcon id="link" className="fl-in__link" />
        <span className="fl-in__url">twitch.tv/videos/2281940377</span>
        <span className="fl-in__go">Send</span>
      </div>
      <div className="fl-in__got">
        <PlatformIcon id="twitch" className="fl-in__src" />
        <span><b>Saturday, against Team Vision</b><small>3h 12m · 1080p · comms on a second track</small></span>
        <span className="fl-pill fl-pill--ok"><Tick />Received</span>
      </div>
      <p className="fl-label">Works with</p>
      <ul className="fl-in__grid">
        {SOURCES.map(([id, name], n) => (
          <li key={id} data-reveal="" style={i(n)}><PlatformIcon id={id} /><span>{name}</span></li>
        ))}
      </ul>
    </div>
  );
}

function Scan() {
  return (
    <div className="fl-card fl-scan" data-scan="">
      <div className="fl-scan__meta">
        <span><b>Scanning</b> Saturday, against Team Vision</span>
        <span className="fl-scan__count">Moments flagged <b data-flags="">0</b></span>
      </div>
      <div className="fl-scan__tracks">
        {TRACKS.map((name, t) => (
          <div key={name} className="fl-track">
            <span className="fl-track__name">{name}</span>
            <div className="fl-track__bars">
              <div className="fl-track__row">{Array.from({ length: BARS }, (_, k) => <i key={k} style={v({ '--h': height(t, k).toFixed(3) })} />)}</div>
              <div className="fl-track__row fl-track__row--read" aria-hidden="true">{Array.from({ length: BARS }, (_, k) => <i key={k} style={v({ '--h': height(t, k).toFixed(3) })} />)}</div>
              {FLAGS.filter(([tr]) => tr === t).map(([, at]) => <b key={at} className="fl-flag" data-at={at} style={v({ '--at': at })} />)}
            </div>
          </div>
        ))}
        <span className="fl-scan__head" aria-hidden="true" />
      </div>
      <div className="fl-scan__words">
        <p className="fl-label">Transcript <span><b data-words="">0</b> words</span></p>
        <ol>
          {LINES.map(([at, ts, who, said]) => (
            <li key={ts} data-at={at}><small>{ts}</small><b>{who}</b><span>{said}</span></li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function Layer({ id }: { id: string }) {
  if (id === 'game') return <Frame k={0} />;
  if (id === 'cam') return <span className="fl-l-cam"><i /><b /></span>;
  if (id === 'subs') return <span className="fl-l-subs">One left, <mark>three</mark> on him</span>;
  if (id === 'logo') return <span className="fl-l-logo"><svg viewBox="0 0 24 24"><path d="M12 2 21 5.5v6.2c0 5-3.8 8.8-9 10.3-5.2-1.5-9-5.3-9-10.3V5.5z" /></svg></span>;
  return <span className="fl-l-sponsor">With <b>Your sponsor</b></span>;
}

function Layers() {
  return (
    <div className="fl-card fl-cut">
      <div className="fl-stack" data-stack="" aria-hidden="true">
        <div className="fl-stack__rig">
          {LAYERS.map(([id], n) => (
            <div key={id} className="fl-layer" data-layer={id} style={v({ '--k': LAYERS.length - 1 - n })}><Layer id={id} /></div>
          ))}
        </div>
      </div>
      <div className="fl-cut__rules">
        <p className="fl-label">Your rules, set once</p>
        <ol>
          {LAYERS.map(([id, name, where], n) => (
            <li key={id} data-reveal="" style={i(n)}>
              <span className="fl-cut__n">{pad(LAYERS.length - n)}</span>
              <b>{name}</b>
              <span>{where}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function Review() {
  return (
    <div className="fl-card fl-rev" data-review="">
      <div className="fl-rev__top">
        <span><b>Review</b> 6 clips from Saturday</span>
        <span className="fl-rev__count"><b data-approved="">0</b> of 6 approved</span>
      </div>
      <ol className="fl-rev__list">
        {REVIEW.map(([cap, t, scene, note]) => (
          <li key={cap} data-note={note ? '' : undefined}>
            <span className="fl-rev__thumb" data-wide={t === '8:12' ? '' : undefined}><Frame k={scene} wide={t === '8:12'} /></span>
            <span className="fl-rev__cap"><b>{cap}</b><small>{t}</small></span>
            <span className="fl-rev__state">
              <span className="fl-pill fl-pill--wait">Waiting</span>
              {note
                ? <span className="fl-pill fl-pill--ask">Change asked</span>
                : <span className="fl-pill fl-pill--ok"><Tick />Approved</span>}
            </span>
            {note && (
              <span className="fl-rev__note">
                <span className="fl-rev__bar"><i style={v({ '--at': 3 / 19 })} /></span>
                <span><b>Your note</b>{note}</span>
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Post() {
  return (
    <div className="fl-card fl-post" data-post="">
      <div className="fl-post__clip"><Clip t="0:28" cap="1v3 to close out map two" /></div>
      <div className="fl-post__form">
        <p className="fl-label">Post to</p>
        <ul className="fl-post__to">
          {POST_TO.map(([id, name, on]) => (
            <li key={id} data-on={on ? '' : undefined}>
              <PlatformIcon id={id} />
              <span>{name}</span>
              <span className="fl-post__sent"><Tick />Posted</span>
            </li>
          ))}
        </ul>
        <p className="fl-label">Suggested caption <span>Written for TikTok</span></p>
        <p className="fl-post__caption">One left, three on him. Kai closes out map two against Team Vision.</p>
        <p className="fl-post__tags">{['#esports', '#clutch', '#1v3', '#yourteam'].map((t) => <span key={t}>{t}</span>)}</p>
        <span className="fl-post__btn"><span className="fl-post__btn-a">Post to 4 platforms</span><span className="fl-post__btn-b"><Tick />Posted to 4 platforms</span></span>
        <p className="fl-post__note">The clip goes straight from us to each platform.</p>
      </div>
    </div>
  );
}

function Tick() {
  return <svg className="fl-tick" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5" /></svg>;
}

const PICTURES = [Intake, Scan, Layers, Review, Post];

export function ContentFlow() {
  return (
    <section className="section band fl" aria-labelledby="fl-title">
      <div className="container">
        <div className="head head--split">
          <Rise id="fl-title" className="display" text="From VOD to posted." />
          <p className="lead" data-reveal="" style={i(1)}>You send a link to the match. We find the moments, cut them in your style and send them to you to review, and once you approve a clip you post it from one page.</p>
        </div>
        <div className="fl-run" data-flow="">
          <span className="fl-spine" aria-hidden="true"><span className="fl-spine__fill" /></span>
          <ol className="fl-run__list">
          {STAGES.map(([title, body, out], n) => {
            const Picture = PICTURES[n];
            return (
              <li key={title} className="fl-stage" data-stage="">
                <span className="fl-node" aria-hidden="true">{pad(n + 1)}</span>
                <div className="fl-stage__text">
                  <p className="fl-stage__n">Step {pad(n + 1)} of 05</p>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <p className="fl-out"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" /></svg>{out}</p>
                </div>
                <div className="fl-stage__pic"><Picture /></div>
              </li>
            );
          })}
          </ol>
        </div>
        <p className="fl-after" data-reveal="">At the end of each month you see which posts worked, and next month’s plan changes with it.</p>
      </div>
    </section>
  );
}
