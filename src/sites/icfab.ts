import type { SiteConfig, StageRef } from '../types';

const SEC: Record<string, StageRef> = {
  plan: 0, big: 0, c0: 0, c1: 1, c2: 3, c3: 4, c31: 5, c32: 6, c33: 8, c34: 10, c4: 'loop', c5: 9, last: 'done'
};

const site: SiteConfig = {
  key: 'icfab',
  railTitle: 'Where you are in the fab',
  stages: [
    ['Basics', 'intro · IC types · design flow'],
    ['Crystal growth', 'Si · defects · CZ / FZ'],
    ['Wafer', 'slice · polish · flats'],
    ['Clean', 'cleanroom · RCA'],
    ['Add layers', 'epitaxy · oxide · CVD · sputter'],
    ['Pattern', 'lithography'],
    ['Remove', 'etching'],
    ['Dope', 'diffusion · implant'],
    ['Wire up', 'metallization'],
    ['Package', 'dicing · bonding · BGA'],
    ['Next-gen', 'GAA · EUV · 3D ICs']
  ],
  loopRange: [4, 8],
  stageOf: (id, h3) => {
    if (h3 !== null) {
      if (id === 'c1') {
        if (/^(1|2)\./.test(h3)) return 0;
        if (/^8\.|^Wafer flats/.test(h3)) return 2;
        return 1;
      }
      if (id === 'c2') {
        if (/^(C|D)\./.test(h3)) return 4;
        if (/^E\./.test(h3)) return 7;
        return 3;
      }
    }
    return SEC[id] ?? null;
  },
  background: 'particles',
  colors: {
    bg: '#F2F3F1',
    surface: '#FFFFFF',
    fg: '#16181B',
    muted: '#5B6168',
    line: '#D8DBD7',
    accent: '#B03A09',
    accentSoft: '#FBEAE2',
    key: '#23527C',
    keySoft: '#E6EEF5',
    warn: '#A61B1B',
    warnSoft: '#FBE9E9',
    onAccent: '#FFFFFF'
  },
  fonts: {
    display: '"Space Grotesk", system-ui, sans-serif',
    body: '"IBM Plex Sans", system-ui, sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace'
  },
  marquee: ['LOCK IN · NO CAP · AURA FARMING · MOG THE PAPER · ', 'ADD → PATTERN → ETCH → DOPE · REPEAT · '],
  heroStats: [
    { label: 'chapters', value: 13 },
    { label: 'flowcharts', value: 31 },
    { label: 'flashcards', value: 105 },
    { label: 'quiz questions', value: 62 }
  ]
};

export default site;
