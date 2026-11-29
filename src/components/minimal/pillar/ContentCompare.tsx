import { Rise } from '@/components/minimal/Brand';
import { i } from './Shell';

// What keeping the feeds going costs your staff today, row by row, beside what happens with
// Content. Each row lands as it scrolls in: the chore on the left greys out and the answer on
// the right lights up (PillarMotion marks the row [data-on]).

const ROWS: [string, string][] = [
  ['Sit through three hours of VOD to find the good bits.', 'Software flags the moments and an editor picks the ones worth posting.'],
  ['Type out the comms by hand for subtitles.', 'Every word is transcribed, and the subtitles come burned in.'],
  ['Wait days for a freelancer to send the edit back.', 'Clips are ready to review within a day of the match, while people are still talking about it.'],
  ['Re-cut the same clip for every app’s size.', 'Each platform gets its own cut, vertical or wide.'],
  ['Drag the logo, facecam and sponsor into place on every clip.', 'Your layout is set once, and every clip follows it.'],
  ['Chase the editor on Discord to find out what’s done.', 'Every clip’s status sits on one review page: waiting, approved or sent back.'],
  ['Write a new caption and pick hashtags for every app.', 'Captions and hashtags come written for each platform, ready for you to tweak.'],
  ['Download each file, then upload it again, app by app.', 'You approve a clip and post it everywhere from one page.'],
  ['Guess when to post and keep the calendar by hand.', 'Posting is planned around your match schedule, so the feeds never go quiet.'],
  ['Open every app separately to see what did well.', 'One monthly report covers every platform, and next month’s plan changes with it.'],
  ['Start over with the style and old files every time an editor leaves.', 'Your layout, captions and every past clip stay on file, so nothing resets when people change.'],
  ['Share your account passwords with whoever does the editing.', 'Posts go out through each platform’s official connection, so your passwords stay with you.'],
];

export function ContentCompare() {
  return (
    <section className="section band cmp" aria-labelledby="cmp-title">
      <div className="container">
        <div className="head head--split">
          <Rise id="cmp-title" className="display" text="More clips, out faster." />
          <p className="lead" data-reveal="" style={i(1)}>Here’s what your staff do today to keep the feeds going, and what they no longer have to do with Content.</p>
        </div>
        <div className="cmp__table" role="table" aria-label="Without Content and with Content">
          <div className="cmp__row cmp__row--head" role="row">
            <span role="columnheader" className="cmp__col-a">Without Content</span>
            <span aria-hidden="true" />
            <span role="columnheader" className="cmp__col-b">With Content</span>
          </div>
          {ROWS.map(([before, after], n) => (
            <div key={before} className="cmp__row" role="row" data-cmp="" style={i(n)}>
              <span role="cell" className="cmp__a"><i className="cmp__box" aria-hidden="true" />{before}</span>
              <span className="cmp__to" aria-hidden="true" />
              <span role="cell" className="cmp__b">
                <i className="cmp__tick" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3 8.5 6.5 12 13 4.5" /></svg></i>
                {after}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
