import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { media } from '../../styles/theme';
import { Doodle, RoughDefs, SketchFonts } from './primitives';
import { DOODLES, handFill, SK, strokeIcon } from './sketch';

/*
 * Bannière de l'étude de cas : la page de garde du carnet. Le titre manuscrit au centre,
 * les dessins de Camille posés autour (droits et carrés, comme dans l'app), quelques doodles.
 * Les dessins se posent au chargement puis glissent à des vitesses différentes au scroll.
 */

const IMG = '/img/sketchbook';

type Item = { src: string; alt: string; x: string; y: string; w: string; depth: number; hideSm?: boolean };

const DRAWINGS: Item[] = [
  { src: 'makima', alt: 'Makima', x: '5%', y: '13%', w: '16vw', depth: 0.6 },
  { src: 'light-study', alt: 'Light study', x: '24.5%', y: '19%', w: '8vw', depth: 1.1, hideSm: true },
  { src: 'fuuka', alt: 'Fuuka', x: '19%', y: '57%', w: '11.5vw', depth: 0.9 },
  { src: 'window', alt: "I look in people's window", x: '3%', y: '67%', w: '9vw', depth: 1.3, hideSm: true },
  { src: 'hulkenberg', alt: 'Hulkenberg', x: '79%', y: '9%', w: '15vw', depth: 0.7 },
  { src: 'cool-girl', alt: 'Cool girl, no hands', x: '68%', y: '20%', w: '8vw', depth: 1.2, hideSm: true },
  { src: 'midna', alt: 'Midna', x: '67%', y: '58%', w: '11vw', depth: 1 },
  { src: 'zelda', alt: 'Blue Zelda', x: '84%', y: '63%', w: '10vw', depth: 1.4, hideSm: true },
];

const SPRINKLES = [
  { k: 'sparkle', x: '33%', y: '12%', s: 30, r: -8 },
  { k: 'spiral', x: '61%', y: '79%', s: 34, r: 12 },
  { k: 'heart', x: '36.5%', y: '74%', s: 26, r: -12 },
  { k: 'sprig', x: '58%', y: '9%', s: 34, r: 8 },
  { k: 'sparkle', x: '95%', y: '44%', s: 18, r: 14 },
];

const land = keyframes`
  0% { opacity: 0; transform: translateY(-56px) scale(1.12); }
  45% { opacity: 1; }
  100% { transform: none; }
`;

const draw = keyframes`
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
`;

const Wrap = styled.header`
  position: relative;
  overflow: hidden;
  height: clamp(540px, 58vw, 92svh);
  background: ${SK.bg};
  color: ${SK.ink};

  /* Texture du papier du carnet, à peine visible */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: url('${IMG}/paper.jpg') center / 520px;
    mix-blend-mode: multiply;
    opacity: 0.32;
    pointer-events: none;
  }

  ${media.sm} {
    height: 150vw;
  }
`;

const Title = styled.h1`
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 2;
  transform: translate(-50%, -54%);
  display: grid;
  justify-items: center;
  gap: 0.18em;
  margin: 0;
  font-family: ${SK.hand};
  font-weight: 700;
  font-size: clamp(2.8rem, 7.2vw, 8.6rem);
  line-height: 0.92;
  letter-spacing: 0;
  text-align: center;
  white-space: nowrap;

  .line {
    display: flex;
    align-items: center;
    gap: 0.16em;
    ${handFill};
  }

  .smile {
    flex: none;
    width: 0.86em;
    aspect-ratio: 72 / 56;
    background: currentColor;
    -webkit-mask: url('${IMG}/smile.png') center / contain no-repeat;
    mask: url('${IMG}/smile.png') center / contain no-repeat;
  }

  .sub {
    margin-top: 0.5em;
    font-family: ${SK.mono};
    font-weight: 400;
    font-size: clamp(12px, 1.1vw, 16px);
    letter-spacing: 0.02em;
    color: ${SK.soft};
  }

  ${media.sm} {
    font-size: 13vw;

    .sub {
      max-width: 64vw;
      font-size: 11.5px;
      line-height: 1.5;
      white-space: normal;
    }

    .nb {
      white-space: nowrap;
    }
  }
`;

const Drawing = styled(motion.div)<{ $x: string; $y: string; $w: string; $i: number; $hideSm?: boolean }>`
  position: absolute;
  z-index: 1;
  left: ${(p) => p.$x};
  top: ${(p) => p.$y};
  width: ${(p) => p.$w};
  aspect-ratio: 1;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: ${SK.br};
    box-shadow:
      0 1px 2px rgba(80, 40, 30, 0.12),
      0 18px 30px -18px rgba(80, 40, 30, 0.45);
    animation: ${land} 650ms cubic-bezier(0.22, 1.35, 0.4, 1) both;
    animation-delay: ${(p) => 120 + p.$i * 70}ms;
    transition: transform 0.4s ${SK.ease};
  }

  &:hover img {
    transform: translateY(-4px);
  }

  ${media.sm} {
    display: ${(p) => (p.$hideSm ? 'none' : 'block')};
  }
`;

/* Sur téléphone : quatre dessins entiers, deux au-dessus du titre, deux en dessous,
   sous la barre de navigation et sans déborder de l'écran */
const SM_POS: Record<string, { x: string; y: string; w: string }> = {
  makima: { x: '7%', y: '11%', w: '34vw' },
  hulkenberg: { x: '57%', y: '13.5%', w: '30vw' },
  fuuka: { x: '11%', y: '67%', w: '30vw' },
  midna: { x: '53%', y: '64%', w: '35vw' },
};

const SmFix = styled.div`
  ${media.sm} {
    ${Object.entries(SM_POS)
      .map(([k, v]) => `[data-k='${k}'] { left: ${v.x} !important; top: ${v.y} !important; width: ${v.w} !important; }`)
      .join('\n')}
  }
`;

const Sprinkle = styled.span<{ $x: string; $y: string; $s: number; $r: number; $i: number }>`
  position: absolute;
  z-index: 1;
  left: ${(p) => p.$x};
  top: ${(p) => p.$y};
  width: ${(p) => p.$s}px;
  transform: rotate(${(p) => p.$r}deg);

  svg {
    display: block;
    width: 100%;
    height: auto;
    ${strokeIcon};
    stroke-width: 1.8;
  }

  path {
    stroke-dasharray: 1;
    animation: ${draw} 0.9s ease-out both;
    animation-delay: ${(p) => 700 + p.$i * 140}ms;
  }

  ${media.sm} {
    display: none;
  }
`;

function Floating({ item, i, progress, reduce }: { item: Item; i: number; progress: MotionValue<number>; reduce: boolean | null }) {
  const y = useTransform(progress, [0, 1], ['0%', `${-60 * item.depth}%`]);
  return (
    <Drawing
      data-k={item.src}
      $x={item.x}
      $y={item.y}
      $w={item.w}
      $i={i}
      $hideSm={item.hideSm}
      style={{ y: reduce ? 0 : y }}
    >
      <img src={`${IMG}/${item.src}.webp`} alt={item.alt} fetchPriority={i < 2 ? 'high' : 'auto'} decoding="async" />
    </Drawing>
  );
}

export function SketchbookBanner() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  return (
    <Wrap ref={ref}>
      <SketchFonts />
      <RoughDefs />
      <SmFix>
        {DRAWINGS.map((d, i) => (
          <Floating key={d.src} item={d} i={i} progress={scrollYProgress} reduce={reduce} />
        ))}
      </SmFix>
      {SPRINKLES.map((s, i) => {
        const d = DOODLES[s.k];
        return (
          <Sprinkle key={`${s.k}${i}`} $x={s.x} $y={s.y} $s={s.s} $r={s.r} $i={i} aria-hidden="true">
            <Doodle viewBox={d.viewBox} paths={d.paths.replace('<path ', '<path pathLength="1" ')} />
          </Sprinkle>
        );
      })}
      <Title>
        <span className="line">
          camille’s <span className="smile" aria-hidden="true" />
        </span>
        <span className="line">sketchbook</span>
        <span className="sub">
          mon suivi artistique, <span className="nb">dessin après dessin · 2026</span>
        </span>
      </Title>
    </Wrap>
  );
}
