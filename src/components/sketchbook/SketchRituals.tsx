import { useReducedMotion } from 'framer-motion';
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import styled, { css, keyframes } from 'styled-components';
import { media, theme } from '../../styles/theme';
import { Head, Pad, type StepProps, Visuals } from '../project/StepParts';
import { Reveal } from '../Reveal';
import { PAGES, pageImg } from './pages';
import { ByPointer, Doodle } from './primitives';
import { inkFor, K7, SCISSORS, scribblePath, SK, strokeIcon } from './sketch';

/*
 * « Des petits rituels » : trois gestes de l'app, à essayer.
 * 1. la cassette : les bobines tournent, elle se balance, des notes s'envolent ;
 * 2. la page arrachée : coupée le long d'un bord déchiré, ses deux moitiés tombent ;
 * 3. le cercle griffonné : il se trace autour d'une inspiration au survol.
 */

const spin = keyframes`to { transform: rotate(1turn); }`;
const sway = keyframes`
  0%, 100% { transform: rotate(0) translateY(0); }
  25% { transform: rotate(-8deg) translateY(-7px); }
  50% { transform: rotate(0) translateY(0); }
  75% { transform: rotate(8deg) translateY(-7px); }
`;
const noteR = keyframes`
  0% { opacity: 0; transform: translate(0, 8px) rotate(-10deg); }
  20% { opacity: .85; }
  100% { opacity: 0; transform: translate(16px, -30px) rotate(14deg); }
`;
const noteL = keyframes`
  0% { opacity: 0; transform: translate(0, 8px) rotate(10deg); }
  20% { opacity: .85; }
  100% { opacity: 0; transform: translate(-14px, -28px) rotate(-12deg); }
`;
const fallL = keyframes`
  0% { transform: none; }
  30% { transform: translate(-4%, 1.5%) rotate(-3deg); animation-timing-function: cubic-bezier(.55,0,.85,.25); }
  75% { opacity: 1; }
  100% { opacity: 0; transform: translate(-40%, 110%) rotate(-18deg); }
`;
const fallR = keyframes`
  0% { transform: none; }
  30% { transform: translate(4%, 1.5%) rotate(3deg); animation-timing-function: cubic-bezier(.55,0,.85,.25); }
  75% { opacity: 1; }
  100% { opacity: 0; transform: translate(40%, 110%) rotate(18deg); }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(12px, 1.4vw, 20px);

  /* les trois cartes gardent la même hauteur */
  > div {
    display: flex;
  }

  ${media.md} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Card = styled.article`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: clamp(20px, 2.2vw, 32px);
  border-radius: 4px;
  background: rgba(244, 239, 230, 0.07);

  .head {
    display: flex;
    justify-content: space-between;
    font-family: ${theme.font.mono};
    font-size: 12px;
    letter-spacing: 0.04em;
    opacity: 0.75;
  }

  .stage {
    position: relative;
    display: grid;
    place-items: center;
    flex: 1;
    min-height: clamp(260px, 24vw, 340px);
  }

  .cap {
    font-size: 14px;
    line-height: 1.45;
    opacity: 0.75;
  }
`;

const Hand = styled.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 8px 18px;
  border: 0;
  border-radius: ${SK.br};
  background: none;
  color: inherit;
  font: 15px/1.2 ${SK.mono};
  cursor: pointer;
  transition: transform 200ms ${SK.ease};

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border: 2px solid currentColor;
    border-radius: ${SK.br};
    filter: url(#sk-rough);
  }

  &:hover {
    transform: rotate(-1.5deg);
  }

  &:active {
    transform: scale(0.96) rotate(1deg);
  }

  svg {
    width: 20px;
    height: 20px;
    ${strokeIcon};
    stroke-width: 2;
  }
`;

/* ---------- 1. la cassette ---------- */

const Tape = styled.div<{ $on: boolean }>`
  position: relative;
  display: grid;
  justify-items: center;
  gap: 18px;
  text-align: center;

  svg {
    width: clamp(170px, 15vw, 220px);
    height: auto;
    ${strokeIcon};
    stroke-width: 2;
  }

  svg > g {
    transform-box: fill-box;
    transform-origin: 50% 70%;
    animation: ${sway} 4s ease-in-out infinite;
    animation-play-state: ${(p) => (p.$on ? 'running' : 'paused')};
  }

  .reel {
    transform-box: fill-box;
    transform-origin: center;
    animation: ${spin} 3.5s linear infinite;
    animation-play-state: ${(p) => (p.$on ? 'running' : 'paused')};
  }

  .note {
    position: absolute;
    top: -6px;
    font: 22px/1 ${SK.mono};
    opacity: 0;
    pointer-events: none;
  }

  .note.r {
    right: 22%;
    ${(p) =>
      p.$on &&
      css`
        animation: ${noteR} 3.4s ease-out infinite;
      `}
  }

  .note.l {
    left: 22%;
    ${(p) =>
      p.$on &&
      css`
        animation: ${noteL} 3.4s ease-out 1.7s infinite;
      `}
  }

  .song {
    display: grid;
    gap: 4px;
    font-family: ${SK.mono};

    b {
      font-size: 15px;
    }

    span {
      font-size: 13px;
      opacity: 0.8;
    }
  }
`;

function Cassette() {
  const [on, setOn] = useState(false);
  return (
    <Card>
      <div className="head">
        <span>La cassette</span>
      </div>
      <div className="stage">
        <Tape $on={on}>
          <span className="note r" aria-hidden="true">
            ♪
          </span>
          <span className="note l" aria-hidden="true">
            ♫
          </span>
          <Doodle viewBox="0 0 160 100" paths={K7} />
          <span className="song">
            <b>Beneath the Mask -rain-</b>
            <span>Lyn Inaizumi</span>
          </span>
          <Hand type="button" onClick={() => setOn(!on)} aria-pressed={on}>
            {on ? '❚❚ pause' : '▶ play'}
          </Hand>
        </Tape>
      </div>
      <p className="cap">La chanson écoutée pendant le dessin devient une cassette.</p>
    </Card>
  );
}

/* ---------- 2. la page arrachée ---------- */

// La page du dessous donne la hauteur ; les deux moitiés qui tombent se posent dessus
const Sheet = styled.div`
  position: relative;
  width: min(100%, 280px);
`;

const MiniPage = styled.div<{ $bg: string; $ink: string }>`
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: 100%;
  padding: 16px;
  border-radius: 6px;
  background: ${(p) => p.$bg};
  color: ${(p) => p.$ink};
  box-shadow: 0 18px 30px -18px rgba(0, 0, 0, 0.6);

  b {
    font: 700 26px/1 ${SK.hand};
  }

  img {
    display: block;
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: ${SK.br};
  }
`;

const Half = styled.div<{ $side: 'l' | 'r' }>`
  position: absolute;
  inset: 0;
  z-index: 2;
  transform-origin: ${(p) => (p.$side === 'l' ? '0% 0%' : '100% 0%')};
  filter: drop-shadow(0 10px 14px rgba(0, 0, 0, 0.35));
  animation: ${(p) => (p.$side === 'l' ? fallL : fallR)} 900ms cubic-bezier(0.2, 0.8, 0.3, 1) forwards;
  pointer-events: none;

  > div {
    position: absolute;
    inset: 0;
  }
`;

const tornEdge = () => {
  const pts: string[] = [];
  for (let y = 0; y <= 100; y += 4) pts.push(`${(50 + (Math.random() - 0.5) * (y % 8 ? 7 : 3)).toFixed(1)}% ${y}%`);
  return pts.join(', ');
};

function Page({ n, style }: { n: number; style?: CSSProperties }) {
  const p = PAGES[n];
  return (
    <MiniPage $bg={p.bg} $ink={inkFor(p.bg)} style={style}>
      <b>{p.title.toLowerCase()}</b>
      <img src={pageImg(p.key)} alt={p.title} loading="lazy" decoding="async" />
    </MiniPage>
  );
}

function TearOut() {
  const [n, setN] = useState(0);
  const [tear, setTear] = useState<{ from: number; edge: string; id: number } | null>(null);
  const reduce = useReducedMotion();
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const tearOut = () => {
    if (tear) return;
    const next = (n + 1) % PAGES.length;
    if (reduce) {
      setN(next);
      return;
    }
    setTear({ from: n, edge: tornEdge(), id: Date.now() });
    setN(next);
    timer.current = window.setTimeout(() => setTear(null), 950);
  };

  return (
    <Card>
      <div className="head">
        <span>La page arrachée</span>
      </div>
      <div className="stage">
        <Sheet>
          <Page n={n} />
          {tear && (
            <>
              <Half key={`l${tear.id}`} $side="l">
                <div style={{ clipPath: `polygon(0% 0%, ${tear.edge}, 0% 100%)` }}>
                  <Page n={tear.from} />
                </div>
              </Half>
              <Half key={`r${tear.id}`} $side="r">
                <div style={{ clipPath: `polygon(100% 0%, ${tear.edge}, 100% 100%)` }}>
                  <Page n={tear.from} />
                </div>
              </Half>
            </>
          )}
        </Sheet>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <Hand type="button" onClick={tearOut}>
          <Doodle viewBox="0 0 32 32" paths={SCISSORS} />
          arracher la page
        </Hand>
      </div>
      <p className="cap">Supprimer un dessin, c’est arracher sa page.</p>
    </Card>
  );
}

/* ---------- 3. le cercle griffonné ---------- */

const Refs = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(22px, 2.6vw, 36px);
  width: min(100%, 300px);
`;

const Ref = styled.button<{ $tilt: number; $drawn: boolean }>`
  position: relative;
  display: block;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  text-align: left;
  cursor: pointer;

  img {
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: ${SK.br};
    transition: transform 0.45s cubic-bezier(0.34, 1.7, 0.5, 1);
  }

  svg {
    position: absolute;
    left: -12px;
    top: -12px;
    z-index: 1;
    width: calc(100% + 24px);
    height: auto;
    aspect-ratio: 1;
    overflow: visible;
    pointer-events: none;
  }

  path {
    fill: none;
    stroke: ${SK.bg};
    stroke-width: 1.7;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 1 2;
    stroke-dashoffset: ${(p) => (p.$drawn ? 0 : 1)};
    filter: url(#sk-rough);
    transition: stroke-dashoffset 0.6s cubic-bezier(0.5, 0, 0.3, 1);
  }

  ${(p) => p.$drawn && `img { transform: rotate(${p.$tilt}deg); }`}

  /* Le survol ne compte qu'avec une souris : sur téléphone, il resterait « collé » après le toucher */
  @media (hover: hover) {
    &:hover path {
      stroke-dashoffset: 0;
    }

    &:hover img {
      transform: rotate(${(p) => p.$tilt}deg);
    }
  }

  .name {
    display: block;
    margin-top: 8px;
    font-family: ${SK.mono};
    font-size: 12px;
    opacity: 0.8;
  }
`;

const REFS = [
  { key: 'linocut', name: 'linocut', tilt: -3 },
  { key: 'aigis', name: 'aigis', tilt: 2.5 },
  { key: 'nostalgic', name: 'crayons', tilt: -2.5 },
  { key: 'botw', name: 'botw', tilt: 3 },
];

function Scribbles() {
  // Un clic (ou un toucher) entoure une inspiration ; un second clic efface le cercle
  const [drawn, setDrawn] = useState<string[]>([]);
  const toggle = (k: string) => setDrawn((d) => (d.includes(k) ? d.filter((x) => x !== k) : [...d, k]));

  return (
    <Card>
      <div className="head">
        <span>Le cercle griffonné</span>
      </div>
      <div className="stage">
        <Refs>
          {REFS.map((r) => {
            const on = drawn.includes(r.key);
            return (
              <Ref key={r.key} type="button" $tilt={r.tilt} $drawn={on} aria-pressed={on} onClick={() => toggle(r.key)}>
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <path pathLength={1} d={scribblePath(`${r.key}:0`)} />
                </svg>
                <img src={pageImg(r.key)} alt={r.name} loading="lazy" decoding="async" />
                <span className="name">{r.name}</span>
              </Ref>
            );
          })}
        </Refs>
      </div>
      <p className="cap">
        <ByPointer mouse="Survolez une inspiration pour l’entourer." touch="Touchez une inspiration pour l’entourer." />
      </p>
    </Card>
  );
}

export function SketchRituals({ step, label, project }: StepProps) {
  return (
    <Pad $bg={project.colors.deep} $fg={SK.bg}>
      <Head label={label} step={step} />
      <Visuals>
        <Grid>
          <Reveal>
            <Cassette />
          </Reveal>
          <Reveal delay={0.08}>
            <TearOut />
          </Reveal>
          <Reveal delay={0.16}>
            <Scribbles />
          </Reveal>
        </Grid>
      </Visuals>
    </Pad>
  );
}
