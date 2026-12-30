export interface Theme {
  mode?: 'dark' | 'light';
  accent?: string;
  radius?: number;
  blur?: number;
  speed?: number;
}

const DEFAULT_ACCENT = '#0485f7';

// Colour names accepted by the ox:primaryColor convar. `blue` is its default, which means HeroUI's own accent.
const NAMED: Record<string, string> = {
  dark: '#a1a1aa',
  gray: '#a1a1aa',
  red: '#fa5252',
  pink: '#e64980',
  grape: '#be4bdb',
  violet: '#7950f2',
  indigo: '#4c6ef5',
  blue: DEFAULT_ACCENT,
  cyan: '#15aabf',
  teal: '#12b886',
  green: '#40c057',
  lime: '#82c91e',
  yellow: '#fab005',
  orange: '#fd7e14',
};

/** Dark or light text, whichever reads better on a #rrggbb background. */
const contrastText = (hex: string) => {
  const channel = (i: number) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5) > 0.36 ? '#18181b' : '#fcfcfc';
};

/** Applies the player's ox_lib theme, so that both interfaces look the same. */
export const applyTheme = ({ mode = 'dark', accent, radius = 8, blur = 0, speed = 1 }: Theme = {}) => {
  const duration = speed > 0 ? Math.round(180 / speed) : 0;

  const root = document.documentElement;
  const color = (accent && NAMED[accent]) || accent || '';
  const hex = /^#[0-9a-f]{6}$/i.test(color) ? color : DEFAULT_ACCENT;

  root.classList.toggle('dark', mode === 'dark');
  root.classList.toggle('light', mode === 'light');
  root.style.setProperty('--accent', hex);
  root.style.setProperty('--accent-foreground', contrastText(hex));
  root.style.setProperty('--radius', `${radius / 16}rem`);
  root.style.setProperty('--ox-blur', `${blur}px`);
  root.style.setProperty('--ox-opacity', blur > 0 ? '72%' : '100%');
  root.style.setProperty('--ox-duration', `${duration}ms`);
  root.style.setProperty('--default-transition-duration', `${speed > 0 ? 150 / speed : 0}ms`);
};
