import type { Pillar } from '@/components/ui/Icon';
import type { GlyphId } from '@/components/minimal/home/glyphs';

// The home page's words. The charts do the explaining, so each scene gets a name, one line on
// what the org gets, and a few single-word beats whose few-word detail shows while that beat is
// playing. `alt` says in full what the chart shows, for anyone who can't see it.

export type SceneId = Pillar | 'sources' | 'check' | 'week';
export const SCENES: Record<SceneId, { name: string; line: string; beats: [string, string][]; alt: string }> = {
  sources: {
    name: 'Public data',
    line: 'Everything we build starts from what’s already public about your org and your scene.',
    beats: [['Collect', 'Private data only if you add it'], ['Connect', 'One set of numbers'], ['Deliver', 'Five parts of your org, covered']],
    alt: 'Match results, VODs, streams, socials and scene news flow into Sharkprint, with your private data only if you add it. Five things flow out: Sightline, HQ, Content, Creators and Platforms.',
  },
  intel: {
    name: 'Sightline',
    line: 'Reports on any roster, player, coach or opponent, before you commit.',
    beats: [['Compare', 'Rosters you could sign'], ['Score', 'Results, form and fit'], ['Sign', 'With a clear recommendation']],
    alt: 'Three rosters are compared. Each player is scored, the strongest team stands out, and that is the one to sign.',
  },
  command: {
    name: 'HQ',
    line: 'Every public number about your org on one live screen.',
    beats: [['Scattered', 'Six apps and a spreadsheet'], ['One screen', 'Always current'], ['Report', 'Ready before a partner asks']],
    alt: 'Numbers scattered across socials, streams and results come together on one live screen, and a finished report comes out of it.',
  },
  engine: {
    name: 'Content',
    line: 'Every match and stream cut into posts for every channel you run.',
    beats: [['Stream', 'Matches, scrims and streams'], ['Find', 'Software flags, editors pick'], ['Cut', 'Subtitled, in your colours'], ['Post', 'Captions written for you']],
    alt: 'A long broadcast is searched for its best moments. Each one is cut into a vertical clip and posted to a different platform.',
  },
  studio: {
    name: 'Creators',
    line: 'We find creators your fans would watch, then help you sign and run them.',
    beats: [['Find', 'Creators across your scene'], ['Match', 'Whose audience fits yours'], ['Grow', 'Their fans meet your org']],
    alt: 'Out of many creators, the ones whose audience looks like your fans are picked out. They join your org and their fans gather around it.',
  },
  forge: {
    name: 'Platforms',
    line: 'Your website, store and tools, built in accounts you own.',
    beats: [['Site', 'Updates as you play'], ['Store', 'Drops, sizes and checkout'], ['Brackets', 'Run your own tournaments'], ['Bots', 'Match alerts in your Discord']],
    alt: 'A website is put together piece by piece, then joined by a merch store, a tournament bracket and a Discord bot.',
  },
  check: {
    name: 'Human checked',
    line: 'Someone who has worked inside an esports org signs off every piece.',
    beats: [['Software', 'Writes the first draft'], ['Insider', 'Fixes what’s off'], ['You', 'Get it signed']],
    alt: 'Drafts made by software pass one at a time through a person who has worked inside an esports org. They fix what is off and sign each piece before it reaches you.',
  },
  week: {
    name: 'Match week',
    line: 'What lands on your desk around a Saturday match.',
    beats: [],
    alt: 'One sample week as a dial, with a match on Saturday. Each ring is a pillar and each mark is something it hands over that day.',
  },
};

export const SOURCES_IN: [string, GlyphId][] = [
  ['Results', 'trophy'], ['VODs', 'film'], ['Streams', 'signal'], ['Socials', 'heart'], ['Scene', 'people'], ['Private', 'lock'],
];

// What each pillar hands back, in a word or two.
export const JOBS: Record<Pillar, string> = { intel: 'Reports', command: 'Live numbers', engine: 'Clips', studio: 'Signings', forge: 'Sites' };
// What each pillar is, beside its block on the scales.
export const WEIGHTS: Record<Pillar, string> = { intel: 'Scouting and match prep', command: 'Numbers and reports', engine: 'Clips and posts', studio: 'Creator program', forge: 'Site, store and tools' };
export const SCALES = { name: 'Outweigh bigger orgs', line: 'Sharkprint runs five parts of your org, so a small staff can do the work of a big one.' };

export const START: [string, GlyphId, string][] = [
  ['Talk', 'talk', 'About your org and next season'],
  ['Plan', 'plan', 'In writing, with the cost'],
  ['Build', 'build', 'Insiders check every piece'],
  ['Launch', 'launch', 'Your staff trained on it'],
  ['Improve', 'loop', 'A report every month'],
];

// The questions orgs ask first, each as a switch: on for yes, off for no. Opening one gives the
// answer. Nothing here commits to a price, a turnaround or a sponsor.
export const SWITCHES: { q: string; on: boolean; a: string }[] = [
  { q: 'Works for small orgs', on: true, a: 'Most start with one pillar sized to what they need now, and add the rest when it pays off.' },
  { q: 'You own everything', on: true, a: 'Anything we build is set up in your accounts, with the documentation.' },
  { q: 'Keep your own tools', on: true, a: 'We work alongside what you already use. Replacing something is always your decision.' },
  { q: 'Price before we build', on: true, a: 'You get a written plan with the cost before any work starts.' },
  { q: 'Just AI', on: false, a: 'Software does the repetitive part. People who have worked inside esports orgs check and sign off every piece.' },
  { q: 'Private data needed', on: false, a: 'Most of what we work from is already public. If you share more, it stays yours and is used only for your work.' },
  { q: 'Sponsors guaranteed', on: false, a: 'We can’t promise a sponsor. You get the live numbers, pitch decks and recaps they ask for.' },
];
