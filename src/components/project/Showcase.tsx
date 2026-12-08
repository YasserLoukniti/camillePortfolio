import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import styled from 'styled-components';
import type { Shot } from '../../data/projects';
import { media, theme } from '../../styles/theme';
import { Reveal } from '../Reveal';

/*
 * Vitrine : un écran mis en avant au centre, les autres en retrait de chaque côté.
 * Pas d'ordre imposé : un clic sur un écran (ou sa légende) le fait venir au centre.
 * Tous les écrans ont la même largeur de base ; les positions latérales se font
 * par transform (translate en % de l'écran + scale), ce qui garde la composition
 * proportionnelle à la largeur de la scène.
 */

const SIDE_SCALE = 0.68;

// Emplacements : 0 = centre, 1 = droite, -1 = gauche
const SLOTS = {
  0: { x: '0%', y: '0%', scale: 1, rotateY: 0, zIndex: 3, dim: 0 },
  1: { x: '44%', y: '18%', scale: SIDE_SCALE, rotateY: -14, zIndex: 1, dim: 0.45 },
  [-1]: { x: '-44%', y: '18%', scale: SIDE_SCALE, rotateY: 14, zIndex: 1, dim: 0.45 },
} as const;

const Stage = styled.div<{ $ratio: number }>`
  --w: 64cqw;
  container-type: inline-size;
  position: relative;
  width: min(100%, 1480px);
  margin: clamp(56px, 7vw, 112px) auto 0;
  perspective: 1800px;

  /* Hauteur = écran central + débord des écrans latéraux */
  &::before {
    content: '';
    display: block;
    height: calc(var(--w) / ${(p) => p.$ratio} * 1.1);
  }

  ${media.sm} {
    --w: 84cqw;
  }
`;

// Halo de la couleur du projet derrière l'écran central
const Glow = styled.div<{ $color: string }>`
  position: absolute;
  inset: -10% 10% -20%;
  background: radial-gradient(50% 50% at 50% 50%, ${(p) => p.$color} 0%, transparent 70%);
  opacity: 0.35;
  filter: blur(40px);
  pointer-events: none;
`;

const Screen = styled(motion.button)<{ $ratio: number }>`
  position: absolute;
  top: 0;
  left: calc((100cqw - var(--w)) / 2);
  width: var(--w);
  aspect-ratio: ${(p) => p.$ratio};
  padding: 0;
  border: 0;
  overflow: hidden;
  border-radius: clamp(6px, 0.8cqw, 14px);
  background: #fff;
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.08),
    0 60px 120px -50px rgba(0, 0, 0, 0.85);
  cursor: pointer;
  transform-origin: 50% 50%;

  &[aria-current='true'] {
    cursor: default;
  }

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* Voile sur les écrans en retrait */
  .veil {
    position: absolute;
    inset: 0;
    background: #000;
    pointer-events: none;
  }

  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 4px;
  }
`;

const Legend = styled.div<{ $count: number }>`
  display: grid;
  grid-template-columns: repeat(${(p) => p.$count}, minmax(0, 1fr));
  gap: clamp(20px, 4vw, 64px);
  width: min(100%, 960px);
  margin: clamp(40px, 5vw, 72px) auto 0;

  button {
    padding: 14px 0 0;
    border: 0;
    border-top: 1px solid rgba(255, 255, 255, 0.2);
    background: none;
    color: inherit;
    font: inherit;
    font-size: clamp(14px, 1.1vw, 17px);
    line-height: 1.35;
    text-align: left;
    opacity: 0.5;
    cursor: pointer;
    transition:
      opacity 0.4s,
      border-color 0.4s;
  }

  button:hover {
    opacity: 0.8;
  }

  button[aria-pressed='true'] {
    opacity: 1;
    border-top-color: #fff;
  }

  ${media.sm} {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }
`;

// Position d'un écran par rapport à l'écran actif : 0, 1 (droite) ou -1 (gauche)
function slotOf(index: number, active: number, count: number) {
  const d = (index - active + count) % count;
  return (d === 0 ? 0 : d === 1 ? 1 : -1) as 0 | 1 | -1;
}

export function Showcase({ shots, glow }: { shots: Shot[]; glow: string }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const ratio = shots[0]?.ratio ?? 16 / 9;
  const transition = reduce ? { duration: 0 } : { duration: 0.9, ease: theme.ease };

  return (
    <>
      <Reveal>
        <Stage $ratio={ratio}>
          <Glow $color={glow} aria-hidden="true" />
          {shots.slice(0, 3).map((s, i) => {
            const slot = SLOTS[slotOf(i, active, Math.min(shots.length, 3))];
            const isActive = i === active;
            return (
              <Screen
                key={s.src}
                type="button"
                $ratio={ratio}
                aria-current={isActive}
                aria-label={isActive ? s.alt : `Afficher : ${s.caption ?? s.alt}`}
                onClick={() => setActive(i)}
                initial={false}
                animate={{ x: slot.x, y: slot.y, scale: slot.scale, rotateY: slot.rotateY }}
                style={{ zIndex: slot.zIndex }}
                whileHover={isActive || reduce ? undefined : { scale: slot.scale * 1.03 }}
                transition={transition}
              >
                <img src={s.src} alt="" loading="lazy" decoding="async" />
                <motion.span className="veil" initial={false} animate={{ opacity: slot.dim }} transition={transition} />
              </Screen>
            );
          })}
        </Stage>
      </Reveal>
      <Reveal>
        <Legend $count={Math.min(shots.length, 3)}>
          {shots.slice(0, 3).map((s, i) => (
            <button key={s.src} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
              {s.caption}
            </button>
          ))}
        </Legend>
      </Reveal>
    </>
  );
}
