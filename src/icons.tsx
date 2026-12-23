import type { ReactNode } from "react";

const glyph = (path: ReactNode) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{path}</svg>
);

export const GLYPH = {
  calendar: glyph(<><rect x="2.25" y="2.75" width="11.5" height="11" rx="2" /><path d="M2.5 6.25h11M5.5 1.5v2.25M10.5 1.5v2.25" /></>),
  chat: glyph(<path d="M8 2.5c3.3 0 5.75 2.1 5.75 5s-2.45 5-5.75 5c-.7 0-1.37-.1-2-.27L3 13.75l.75-2.6C2.8 10.25 2.25 9 2.25 7.5c0-2.9 2.45-5 5.75-5z" />),
  check: glyph(<path d="M3.75 7.75L7 11.25l5.25-6.5" strokeWidth="1.5" />),
  clock: glyph(<><circle cx="8" cy="8" r="5.75" /><path d="M8 5v3.25l2 1.25" /></>),
  close: glyph(<path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />),
  dark: glyph(<path d="M13 9.6A5.5 5.5 0 0 1 6.4 3a5.5 5.5 0 1 0 6.6 6.6z" />),
  down: glyph(<path d="M4 6l4 4 4-4" />),
  left: glyph(<path d="M10 4l-4 4 4 4" />),
  light: glyph(<><circle cx="8" cy="8" r="2.75" /><path d="M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5M3.6 3.6l1.05 1.05M11.35 11.35l1.05 1.05M3.6 12.4l1.05-1.05M11.35 4.65l1.05-1.05" /></>),
  pencil: glyph(<path d="M10.5 2.75l2.75 2.75L6 12.75H3.25V10zM9 4.25L11.75 7" />),
  plus: glyph(<path d="M8 3.5v9M3.5 8h9" />),
  right: glyph(<path d="M6 4l4 4-4 4" />),
  search: glyph(<><circle cx="7" cy="7" r="4.25" /><path d="M10.25 10.25l3.25 3.25" /></>),
  sliders: glyph(<path d="M2.5 4.5h3M9.5 4.5h4M2.5 11.5h6M12.5 11.5h1M7.5 3v3M10.5 10v3" />),
  system: glyph(<><rect x="2" y="3" width="12" height="8.5" rx="1.5" /><path d="M6 14h4M8 11.5V14" /></>),
  tag: glyph(<><path d="M2.5 3.5a1 1 0 0 1 1-1h4.1c.27 0 .52.1.7.3l5 5a1 1 0 0 1 0 1.4l-4.1 4.1a1 1 0 0 1-1.4 0l-5-5a1 1 0 0 1-.3-.7z" /><path d="M5.5 5.5h.01" strokeWidth="1.8" /></>),
  trash: glyph(<path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5" />),
  up: glyph(<path d="M4 10l4-4 4 4" />),
};
