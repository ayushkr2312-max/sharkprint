import type { ReactNode } from 'react';

// One-colour marks for the platforms and file hosts a VOD can come from or a clip can go to.
// Drawn on a 24 grid, filled with the text colour so they follow the band they sit on.

export type PlatformId = 'twitch' | 'youtube' | 'kick' | 'tiktok' | 'instagram' | 'facebook' | 'x' | 'discord' | 'drive' | 'dropbox' | 'upload' | 'link';

const ICONS: Record<PlatformId, ReactNode> = {
  twitch: <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0 1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z" />,
  youtube: <path fillRule="evenodd" d="M6 4.5h12a4.5 4.5 0 0 1 4.5 4.5v6a4.5 4.5 0 0 1-4.5 4.5H6A4.5 4.5 0 0 1 1.5 15V9A4.5 4.5 0 0 1 6 4.5zm4 3.6v7.8l6.4-3.9z" />,
  kick: <path d="M3 3h6v5h2V6h2V3h7v6h-2v2h-2v2h2v2h2v6h-7v-3h-2v-2H9v5H3z" />,
  tiktok: <path d="M13.6 2.5h3.3c.3 2.3 1.8 3.9 4.3 4.1v3.3c-1.6 0-3-.5-4.2-1.3v6.6a6.2 6.2 0 1 1-6.2-6.2c.3 0 .5 0 .8.1v3.4a2.9 2.9 0 1 0 2 2.7z" />,
  instagram: (
    <>
      <path fillRule="evenodd" d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2.1A3.4 3.4 0 0 0 4.1 7.5v9a3.4 3.4 0 0 0 3.4 3.4h9a3.4 3.4 0 0 0 3.4-3.4v-9a3.4 3.4 0 0 0-3.4-3.4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2.1a2.9 2.9 0 1 0 0 5.8 2.9 2.9 0 0 0 0-5.8z" />
      <circle cx="17.4" cy="6.6" r="1.25" />
    </>
  ),
  facebook: <path fillRule="evenodd" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm1.4 19.9v-7.4h2.5l.4-3h-2.9V9.7c0-.9.3-1.5 1.5-1.5h1.6V5.6a20 20 0 0 0-2.3-.1c-2.3 0-3.8 1.4-3.8 3.9v2.1H7.9v3h2.5v7.4z" />,
  x: <path d="M2.6 3h5.9l13 18h-5.9zm15.6 0h2.4l-6.9 7.9-1.3-1.8zM3.3 21h2.4l6.5-7.4-1.3-1.8z" />,
  discord: <path fillRule="evenodd" d="M19.3 5.2a17 17 0 0 0-4.2-1.3l-.6 1.1a15.6 15.6 0 0 0-5 0l-.6-1.1a17 17 0 0 0-4.2 1.3C2 9.2 1.3 13 1.6 16.8a17 17 0 0 0 5.2 2.6l1.1-1.7a11 11 0 0 1-1.7-.8l.4-.3a12.2 12.2 0 0 0 10.8 0l.4.3a11 11 0 0 1-1.7.8l1.1 1.7a17 17 0 0 0 5.2-2.6c.4-4.4-.7-8.2-3.1-11.6zM8.7 10.6a1.9 2 0 1 0 0 4 1.9 2 0 0 0 0-4zm6.6 0a1.9 2 0 1 0 0 4 1.9 2 0 0 0 0-4z" />,
  drive: (
    <>
      <path d="M8.4 2.6h7.2l7.6 13.1h-7.2z" />
      <path d="M7.4 3.5 11 9.7 3.6 22.5 0 16.3z" />
      <path d="M9.6 17.2h13.9l-3.6 6.2H6z" />
    </>
  ),
  dropbox: (
    <>
      <path d="m6.5 2.8 5.5 3.5-5.5 3.5L1 6.3z" />
      <path d="m17.5 2.8 5.5 3.5-5.5 3.5-5.5-3.5z" />
      <path d="m6.5 9.8 5.5 3.5-5.5 3.5L1 13.3z" />
      <path d="m17.5 9.8 5.5 3.5-5.5 3.5-5.5-3.5z" />
      <path d="m12 14.5 5.5 3.5-5.5 3.5L6.5 18z" />
    </>
  ),
  upload: <path d="M11 15V6.6L7.8 9.8 6.4 8.4 12 2.8l5.6 5.6-1.4 1.4L13 6.6V15zM3 14h2v5h14v-5h2v7H3z" />,
  link: <path d="M10.6 13.4a1 1 0 0 1 0-1.4l3.5-3.5a1 1 0 1 1 1.4 1.4L12 13.4a1 1 0 0 1-1.4 0zm-2.8 6.4a4.5 4.5 0 0 1-3.2-7.7l2.5-2.5 1.4 1.4L6 13.5a2.5 2.5 0 0 0 3.5 3.5l2.5-2.5 1.4 1.4-2.5 2.5a4.5 4.5 0 0 1-3.1 1.4zm9.1-5.9-1.4-1.4 2.5-2.5A2.5 2.5 0 0 0 14.5 6.5L12 9 10.6 7.6l2.5-2.5a4.5 4.5 0 0 1 6.4 6.4z" />,
};

export function PlatformIcon({ id, className }: { id: PlatformId; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {ICONS[id]}
    </svg>
  );
}
