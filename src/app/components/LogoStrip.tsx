import type { CSSProperties } from 'react';

const DIR = '/assets/logos/clients';

// `h` is the display height in px, set per logo so they look the same size.
const LOGOS = [
  { file: 'jaegersoft.svg', alt: 'Jaegersoft', h: 18 },
  { file: 'ada.png', alt: 'Ada Consulting Engineers', h: 48 },
  { file: 'hsp.png', alt: 'HSP Advisory', h: 56 },
  { file: 'solvesimple.avif', alt: 'SolveSimple', h: 24 },
  { file: 'mw.png', alt: 'MW Cyber', h: 32 },
  { file: 'jbc.png', alt: 'Julia Bucci Consulting', h: 46 },
  { file: 'tenhats.png', alt: 'Ten Hats', h: 56 },
  { file: 'marea.png', alt: 'Marea', h: 38 },
  { file: 'main-bureau.webp', alt: 'Main Bureau', h: 42 },
  { file: 'dbt.svg', alt: 'Dynamic Business Technologies', h: 32 },
  { file: 'lever.png', alt: 'Lever', h: 36 },
  { file: 'rad.svg', alt: 'RAD Electric Co', h: 32 },
  { file: 'mk.png', alt: 'M&K', h: 32 },
  { file: 'nrs.png', alt: 'New Resource Solutions', h: 36 },
  { file: 'chd.png', alt: 'CHD Partners', h: 50 },
  { file: 'apt.png', alt: 'APT Training', h: 42 },
];

// Four copies: the animation slides by half the track, so each half (two sets)
// has to be wider than the screen or a gap shows on very wide monitors.
const COPIES = [0, 1, 2, 3];

export default function LogoStrip() {
  return (
    <section className="logo-strip" aria-label="Businesses we work with">
      <div className="logo-track">
        {COPIES.map((c) => (
          <ul key={c} aria-hidden={c > 0 ? true : undefined}>
            {LOGOS.map((l) => (
              <li key={l.file}>
                <img
                  src={`${DIR}/${l.file}`}
                  alt={c > 0 ? '' : l.alt}
                  style={{ '--h': `${l.h}px` } as CSSProperties}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
