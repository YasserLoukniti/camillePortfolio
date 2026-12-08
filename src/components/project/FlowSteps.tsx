import { useInView, useReducedMotion } from 'framer-motion';
import { useRef, useState } from 'react';
import styled, { css, keyframes } from 'styled-components';
import type { Step } from '../../data/projects';
import { media, theme } from '../../styles/theme';
import { Shot } from '../mockups/Shot';
import { Reveal } from '../Reveal';

// Durée d'affichage de chaque étape avant de passer à la suivante
const DURATION = 4500;

const fill = keyframes`
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
`;

/*
 * Onglets + écran doivent tenir ensemble dans la hauteur de l'écran :
 * la largeur est bornée par la hauteur disponible (l'écran du laptop est environ 2 fois plus large que haut).
 */
const Frame = styled.div`
  width: min(100%, 1080px, calc((100svh - 260px) * 2));
  margin: clamp(32px, 4vw, 56px) auto 0;
`;

const Stepper = styled.ol`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(12px, 2vw, 32px);
  margin-bottom: clamp(16px, 2vw, 28px);
`;

const StepButton = styled.button<{ $active: boolean }>`
  all: unset;
  box-sizing: border-box;
  display: block;
  width: 100%;
  cursor: pointer;
  opacity: ${(p) => (p.$active ? 1 : 0.45)};
  transition: opacity 0.4s;

  &:hover {
    opacity: 1;
  }

  &:focus-visible {
    outline: 2px solid ${theme.color.accent};
    outline-offset: 6px;
  }

  .num {
    font-family: ${theme.font.mono};
    font-size: 13px;
    letter-spacing: 0.04em;
  }

  .title {
    display: block;
    margin-top: 4px;
    font-size: clamp(1.05rem, 1.4vw, 1.35rem);
    font-weight: 500;
    letter-spacing: -0.025em;
  }

  .text {
    display: block;
    margin-top: 4px;
    max-width: 30ch;
    font-size: 14px;
    line-height: 1.4;
    color: ${theme.color.inkSoft};
  }

  ${media.sm} {
    .text {
      display: none;
    }
  }
`;

const Track = styled.span<{ $accent: string }>`
  position: relative;
  display: block;
  height: 2px;
  margin-bottom: 12px;
  overflow: hidden;
  background: ${theme.color.line};

  i {
    position: absolute;
    inset: 0;
    background: ${(p) => p.$accent};
    transform-origin: left;
  }
`;

const Fill = styled.i<{ $play: boolean; $done?: boolean }>`
  ${(p) =>
    p.$play
      ? css`
          animation: ${fill} ${DURATION}ms linear forwards;
        `
      : css`
          transform: scaleX(1);
        `}
  opacity: ${(p) => (p.$done ? 0.35 : 1)};
`;

const Screens = styled.div`
  display: grid;

  /* Les trois écrans sont empilés et se fondent l'un dans l'autre */
  > * {
    grid-area: 1 / 1;
    transition:
      opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
      transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
  }
`;

const ActiveText = styled.p`
  display: none;
  margin-top: 20px;
  font-size: 15px;
  line-height: 1.4;
  color: ${theme.color.inkSoft};

  ${media.sm} {
    display: block;
  }
`;

export function FlowSteps({ step, accent }: { step: Step; accent: string }) {
  const blocks = step.blocks ?? [];
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();
  const autoplay = inView && !reduce;

  const next = () => setActive((i) => (i + 1) % blocks.length);

  return (
    <Frame ref={ref}>
      <Reveal>
        <Stepper>
          {blocks.map((b, i) => (
            <li key={b.title}>
              <StepButton $active={i === active} onClick={() => setActive(i)} aria-pressed={i === active}>
                <Track $accent={accent}>
                  {i === active && (
                    <Fill key={`${active}-${autoplay}`} $play={autoplay} onAnimationEnd={autoplay ? next : undefined} />
                  )}
                  {i < active && <Fill $play={false} $done />}
                </Track>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <span className="title">{b.title}</span>
                <span className="text">{b.text}</span>
              </StepButton>
            </li>
          ))}
        </Stepper>
      </Reveal>

      <Reveal delay={0.1}>
        <Screens>
          {blocks.map((b, i) => (
            <div
              key={b.shot.src}
              aria-hidden={i !== active}
              style={{
                opacity: i === active ? 1 : 0,
                transform: i === active ? 'none' : 'translateY(12px)',
                pointerEvents: i === active ? 'auto' : 'none',
              }}
            >
              <Shot shot={b.shot} />
            </div>
          ))}
        </Screens>
        <ActiveText>{blocks[active]?.text}</ActiveText>
      </Reveal>
    </Frame>
  );
}
