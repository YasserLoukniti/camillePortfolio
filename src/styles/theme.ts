export const theme = {
  color: {
    white: '#FFFFFF',
    paper: '#FFFFFF',
    paperDeep: '#F8F6F2',
    ink: '#161514',
    inkSoft: '#6B665F',
    line: 'rgba(22, 21, 20, 0.16)',
    night: '#131313',
    nightSoft: '#8C8A86',
    nightLine: 'rgba(255, 255, 255, 0.16)',
    accent: '#BC43A4',
  },
  font: {
    sans: "'Geist', 'Helvetica Neue', Helvetica, Arial, sans-serif",
    mono: "'Geist Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace",
  },
  gutter: 'clamp(16px, 3.2vw, 48px)',
  maxWidth: '1680px',
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
};

export const media = {
  md: '@media (max-width: 960px)',
  sm: '@media (max-width: 640px)',
};
