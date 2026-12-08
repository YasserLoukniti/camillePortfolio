import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import type { Shot } from '../../data/projects';
import { theme } from '../../styles/theme';

/*
 * Carrousel horizontal (inspiré de l'Apple Store) : les visuels gardent tous la même
 * hauteur, leur largeur suit leur format. La piste va de bord à bord de l'écran et se
 * fait défiler au doigt, au trackpad ou avec les flèches en bas à droite.
 * Fond sombre attendu (couleurs en blanc).
 */

// --h : hauteur commune ; plafonnée pour que le visuel le plus large occupe au plus 86 %
// de la largeur utile (le suivant dépasse toujours un peu à droite)
const Track = styled.div<{ $maxRatio: number }>`
  --h: min(clamp(220px, 38vw, 600px), calc((100vw - 2 * ${theme.gutter}) * 0.86 / ${(p) => p.$maxRatio}));
  /* relative : offsetLeft des visuels mesuré depuis la piste */
  position: relative;
  display: flex;
  gap: clamp(12px, 1.6vw, 24px);
  margin: 0 calc(-1 * ${theme.gutter});
  padding: 0 ${theme.gutter};
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding: 0 ${theme.gutter};
  overscroll-behavior-x: contain;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const Slide = styled.figure<{ $ratio: number; $roundedTop?: boolean }>`
  flex: none;
  width: calc(var(--h) * ${(p) => p.$ratio});
  scroll-snap-align: start;

  img {
    display: block;
    width: 100%;
    aspect-ratio: ${(p) => p.$ratio};
    object-fit: cover;
    background: #fff;
    /* Capture d'une modale : seuls les coins du haut sont arrondis */
    border-radius: ${(p) => (p.$roundedTop ? 'clamp(8px, 1vw, 14px) clamp(8px, 1vw, 14px) 0 0' : '0')};
  }

  figcaption {
    max-width: 52ch;
    margin-top: 14px;
    font-size: 14px;
    line-height: 1.45;
    opacity: 0.7;
  }
`;

const Controls = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: clamp(16px, 2vw, 28px);

  button {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.14);
    color: #fff;
    cursor: pointer;
    transition:
      background 0.3s,
      opacity 0.3s;
  }

  button:hover:not(:disabled) {
    background: rgba(255, 255, 255, 0.24);
  }

  button:disabled {
    opacity: 0.35;
    cursor: default;
  }

  button:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 3px;
  }
`;

const Chevron = ({ dir }: { dir: 'left' | 'right' }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path
      d={dir === 'left' ? 'M10 3 5 8l5 5' : 'M6 3l5 5-5 5'}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export function Carousel({ items, label }: { items: { text: string; shot: Shot }[]; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  // Flèches grisées au début / à la fin de la piste
  const update = () => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft >= el.scrollWidth - el.clientWidth - 4 });
  };

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // Fait venir le visuel suivant / précédent contre le bord gauche
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const pad = parseFloat(getComputedStyle(el).paddingLeft);
    const slides = Array.from(el.children) as HTMLElement[];
    const pos = el.scrollLeft + pad;
    const target =
      dir === 1
        ? slides.find((s) => s.offsetLeft > pos + 4)
        : [...slides].reverse().find((s) => s.offsetLeft < pos - 4);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: target ? target.offsetLeft - pad : dir === 1 ? el.scrollWidth : 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div>
      <Track
        ref={track}
        $maxRatio={Math.max(...items.map((i) => i.shot.ratio ?? 16 / 10))}
        onScroll={update}
        role="region"
        aria-label={label}
        tabIndex={0}
      >
        {items.map(({ text, shot }) => (
          <Slide key={shot.src} $ratio={shot.ratio ?? 16 / 10} $roundedTop={shot.roundedTop}>
            <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" />
            {text && <figcaption>{text}</figcaption>}
          </Slide>
        ))}
      </Track>
      <Controls>
        <button type="button" aria-label="Visuel précédent" disabled={edges.start} onClick={() => go(-1)}>
          <Chevron dir="left" />
        </button>
        <button type="button" aria-label="Visuel suivant" disabled={edges.end} onClick={() => go(1)}>
          <Chevron dir="right" />
        </button>
      </Controls>
    </div>
  );
}
