/* Quelques pages du vrai carnet (data/carnet/pages.json de l'app) : fond, palette, musique, ambiances */

export interface SketchPage {
  key: string;
  title: string;
  date: string;
  time: string;
  bg: string;
  palette: string[];
  song: string;
  moods: string[];
}

export const PAGES: SketchPage[] = [
  {
    key: 'makima',
    title: 'Makima',
    date: 'jan 2026',
    time: '3 h 30',
    bg: '#E6AC74',
    palette: ['#C65742', '#DB9260', '#A15749', '#5A3530', '#EABC8F'],
    song: 'Beneath the Mask -rain-',
    moods: ['warm', 'mysterious'],
  },
  {
    key: 'zelda',
    title: 'Blue Zelda',
    date: 'nov 2026',
    time: '5 h',
    bg: '#78B6D4',
    palette: ['#2E5998', '#5F9EB6', '#181D29', '#587FA7', '#9EBED2'],
    song: 'The Gapra Whitewood',
    moods: ['night', 'cold'],
  },
  {
    key: 'midna',
    title: 'Midna',
    date: 'nov 2026',
    time: '2 h 30',
    bg: '#144744',
    palette: ['#E7C636', '#2D5736', '#58998F', '#DDDEDD', '#144744'],
    song: 'When Mother Was There',
    moods: ['mysterious', 'nature'],
  },
  {
    key: 'hulkenberg',
    title: 'Hulkenberg',
    date: 'oct 2026',
    time: '4 h 30',
    bg: '#EDEDED',
    palette: ['#4D4778', '#110D0C', '#878696', '#453856', '#403740'],
    song: 'Warriors in Valour',
    moods: ['night', 'cold'],
  },
  {
    key: 'fuuka',
    title: 'Fuuka',
    date: 'aug 2026',
    time: '3 h',
    bg: '#027469',
    palette: ['#027469', '#192124', '#A7AA96', '#16A99A', '#5EAA9C'],
    song: 'This Is Your Story',
    moods: ['bright', 'cold'],
  },
  {
    key: 'link',
    title: 'Link',
    date: 'jul 2026',
    time: '3 h',
    bg: '#B697AA',
    palette: ['#C58749', '#A25A3F', '#C08291', '#9EC8CF', '#8CBD86'],
    song: 'Astral Observatory',
    moods: ['bright', 'adventure'],
  },
  {
    key: 'light-study',
    title: 'Light study',
    date: 'dec 2026',
    time: '2 h',
    bg: '#23294F',
    palette: ['#243C7A', '#E4E9EB', '#5E6FA1', '#23294F', '#A4AFCC'],
    song: 'THANATOS',
    moods: ['cold', 'calm'],
  },
  {
    key: 'cool-girl',
    title: 'Cool girl, no hands',
    date: 'jan 2026',
    time: '1-3 h',
    bg: '#FFF7F7',
    palette: ['#EAA74F', '#F0BB86', '#EFC0B5', '#151316', '#E2B246'],
    song: 'Girl, so confusing',
    moods: ['bright', 'soft', 'cool'],
  },
];

export const pageImg = (key: string) => `/img/sketchbook/${key}.webp`;
