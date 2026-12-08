import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import styled from 'styled-components';
import type { Shot } from '../../data/projects';
import { media, theme } from '../../styles/theme';
import { Reveal } from '../Reveal';

/*
 * Écrans en cascade : chaque étape est décalée en diagonale et passe devant la précédente.
 * Les positions sont en unités de conteneur (cqw) pour que la composition garde ses proportions.
 */
const CARD_W = 60; // largeur d'un écran, en % de la scène
const STEP_X = 17; // décalage horizontal entre deux écrans
const STEP_Y = 8; // décalage vertical entre deux écrans
const PAD = 4;

const Stage = styled.div`
  container-type: inline-size;
  width: min(100%, 1480px);
  margin: clamp(48px, 6vw, 96px) auto 0;
`;

// Hauteur = décalages cumulés + hauteur d'un écran (cqw : relatif à la largeur de la scène)
const Canvas = styled.div<{ $count: number; $ratio: number }>`
  position: relative;
  height: ${(p) => `${PAD * 2 + (p.$count - 1) * STEP_Y + CARD_W / p.$ratio}cqw`};
`;

const Card = styled(motion.figure)`
  position: absolute;
  width: ${CARD_W}cqw;
  overflow: hidden;
  border-radius: clamp(6px, 0.9cqw, 14px);
  background: #fff;
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.06),
    0 50px 90px -40px rgba(0, 0, 0, 0.75);
  transition: box-shadow 0.5s;

  img {
    display: block;
    width: 100%;
    height: auto;
  }
`;

const Legend = styled.ol`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(16px, 3vw, 48px);
  width: min(100%, 1480px);
  margin: clamp(8px, 1.5vw, 24px) auto 0;

  li {
    position: relative;
    padding-top: 16px;
    border-top: 1px solid rgba(255, 255, 255, 0.22);
    font-size: clamp(15px, 1.2vw, 18px);
    line-height: 1.35;
  }

  li span {
    display: block;
    margin-bottom: 8px;
    font-family: ${theme.font.mono};
    font-size: 12px;
    letter-spacing: 0.06em;
    opacity: 0.6;
  }

  /* Flèche entre deux étapes */
  li:not(:last-child)::after {
    content: '→';
    position: absolute;
    top: -0.75em;
    right: 0;
    opacity: 0.6;
  }

  ${media.sm} {
    grid-template-columns: minmax(0, 1fr);

    li:not(:last-child)::after {
      display: none;
    }
  }
`;

function CascadeCard({
  shot,
  index,
  progress,
  ratio,
}: {
  shot: Shot;
  index: number;
  progress: MotionValue<number>;
  ratio: number;
}) {
  const reduce = useReducedMotion();
  // Les écrans du fond bougent moins que ceux de devant : effet de profondeur
  const y = useTransform(progress, [0, 1], [`${(index + 1) * 2.5}cqw`, `${-(index + 1) * 2.5}cqw`]);
  return (
    <Card
      style={{
        left: `${PAD + index * STEP_X}cqw`,
        top: `${PAD + index * STEP_Y}cqw`,
        zIndex: index + 1,
        y: reduce ? 0 : y,
        aspectRatio: String(ratio),
      }}
      initial={reduce ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, delay: index * 0.15, ease: theme.ease }}
    >
      <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" />
    </Card>
  );
}

export function Cascade({ shots }: { shots: Shot[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const ratio = shots[0]?.ratio ?? 2.1;

  return (
    <>
      <Stage>
        <Canvas ref={ref} $count={shots.length} $ratio={ratio}>
          {shots.map((s, i) => (
            <CascadeCard key={s.src} shot={s} index={i} progress={scrollYProgress} ratio={ratio} />
          ))}
        </Canvas>
      </Stage>
      <Reveal>
        <Legend>
          {shots.map((s, i) => (
            <li key={s.src}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              {s.caption}
            </li>
          ))}
        </Legend>
      </Reveal>
    </>
  );
}
