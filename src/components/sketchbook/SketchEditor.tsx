import { useReducedMotion } from 'framer-motion';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { media, theme } from '../../styles/theme';
import { Head, Pad, type StepProps, Visuals } from '../project/StepParts';
import { Reveal } from '../Reveal';
import { pageImg } from './pages';
import { ByPointer, Doodle } from './primitives';
import { glyphOf, K7, roughBorder, SK, STEP_ICONS, STEP_QUESTIONS, strokeIcon, tabLine, TOOLS } from './sketch';

/*
 * « Un éditeur guidé » : l'éditeur de l'app en maquette cliquable.
 * Les sept onglets dessinés, une question par étape, « next » pour avancer.
 * Sans interaction, il avance seul tant qu'il est à l'écran.
 */

const slideIn = keyframes`
  from { opacity: 0; transform: translateX(10px); }
`;

const Window = styled.div`
  width: min(100%, 940px);
  margin: 0 auto;
  border-radius: clamp(10px, 1.2vw, 16px);
  background: #fffdf9;
  color: ${SK.ink};
  font-family: ${SK.mono};
  box-shadow:
    0 1px 2px rgba(110, 42, 37, 0.08),
    0 40px 80px -40px rgba(110, 42, 37, 0.45);
  overflow: hidden;
`;

const Bar = styled.div`
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) 44px;
  align-items: center;
  gap: 12px;
  padding: 18px clamp(16px, 2vw, 24px) 0;

  ${media.sm} {
    grid-template-columns: 44px minmax(0, 1fr);

    > :last-child {
      display: none;
    }
  }
`;

const Close = styled.span`
  ${roughBorder('2px')};
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: ${SK.br};
  font-size: 20px;
`;

const Tabs = styled.nav`
  justify-self: center;
  display: flex;
  gap: 4px;

  ${media.sm} {
    justify-self: stretch;
    justify-content: space-between;
    gap: 0;
  }
`;

const Tab = styled.button<{ $on: boolean; $done: boolean }>`
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 6px;
  width: 48px;
  min-height: 52px;
  padding: 4px 0;
  border: 0;
  border-radius: 10px;
  background: none;
  color: ${(p) => (p.$on ? SK.ink : SK.soft)};
  cursor: pointer;
  transition:
    color 200ms,
    background-color 200ms;

  svg {
    ${strokeIcon};
  }

  .ic {
    width: 24px;
    height: 24px;
    stroke-width: 1.6;
  }

  .ln {
    width: 32px;
    height: 7px;
    stroke: ${(p) => (p.$on || p.$done ? SK.ink : SK.line)};
    stroke-width: 3;
    transition: stroke 200ms;
  }

  &:hover {
    color: ${SK.ink};
    background: rgba(217, 207, 196, 0.35);
  }

  ${media.sm} {
    flex: 1;
    width: auto;
    min-width: 36px;
  }
`;

const Body = styled.div`
  display: grid;
  gap: 22px;
  width: min(100% - 40px, 560px);
  min-height: clamp(330px, 30vw, 380px);
  margin: clamp(28px, 4vw, 48px) auto 0;
  align-content: start;

  .q {
    font-size: clamp(17px, 1.6vw, 20px);
  }

  > * {
    animation: ${slideIn} 250ms ${SK.ease} backwards;
  }
`;

const Nav = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: min(100% - 40px, 560px);
  margin: 8px auto 0;
  padding-bottom: clamp(24px, 3vw, 40px);

  .back {
    min-height: 44px;
    padding: 4px;
    border: 0;
    background: none;
    color: ${SK.soft};
    font: 13px/1.4 ${SK.mono};
    text-decoration: underline;
    text-underline-offset: 4px;
    cursor: pointer;
  }
`;

const Primary = styled.button`
  ${roughBorder('2.5px')};
  min-height: 48px;
  padding: 8px 26px;
  border: 0;
  border-radius: ${SK.br};
  background: ${SK.ink};
  color: ${SK.bg};
  font: 700 22px/1.1 ${SK.hand};
  cursor: pointer;
  transition: transform 200ms ${SK.ease};

  &::before {
    border-color: ${SK.ink};
  }

  &:active {
    transform: scale(0.96) rotate(1deg);
  }
`;

/* ---------- le contenu de chaque étape (statique : une illustration de l'écran) ---------- */

const Drop = styled.div`
  display: grid;
  place-items: center;
  height: 150px;
  border: 2px dashed ${SK.line};
  border-radius: ${SK.br};
  color: ${SK.soft};
  font-size: 14px;
`;

const Field = styled.div`
  display: grid;
  gap: 8px;
  font-size: 13px;
  color: ${SK.soft};

  span:last-child {
    padding: 8px 2px;
    border-bottom: 2px solid ${SK.ink};
    font-size: 16px;
    color: rgba(110, 42, 37, 0.5);
  }
`;

const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const Chip = styled.span<{ $on?: boolean }>`
  ${roughBorder('2px')};
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 6px 14px;
  border-radius: ${SK.br};
  background: ${(p) => (p.$on ? SK.ink : 'none')};
  color: ${(p) => (p.$on ? SK.bg : SK.ink)};
  font-size: 14px;

  &::before {
    border-color: ${SK.ink};
  }

  .g {
    font-family: ${SK.hand};
    font-size: 16px;
  }

  svg {
    width: 18px;
    height: 18px;
    ${strokeIcon};
    stroke-width: 1.6;
  }
`;

const Dot = styled.span<{ $c: string; $on?: boolean }>`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: ${(p) => p.$c};
  box-shadow: ${(p) => (p.$on ? `0 0 0 3px #fffdf9, 0 0 0 5px ${SK.ink}` : 'none')};
`;

const Song = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;

  svg {
    width: 120px;
    height: auto;
    ${strokeIcon};
    stroke-width: 2;
  }

  b {
    display: block;
    font-size: 15px;
  }

  small {
    font-size: 13px;
    color: ${SK.soft};
  }
`;

const RefSlots = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;

  span {
    display: grid;
    place-items: center;
    aspect-ratio: 1;
    border: 2px dashed ${SK.line};
    border-radius: ${SK.br};
    color: ${SK.soft};
    font-size: 13px;
  }

  img {
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: ${SK.br};
  }
`;

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

const SCREENS: ReactNode[] = [
  <>
    <Drop>tap to add a drawing</Drop>
    <Field>
      <span>a title?</span>
      <span>e.g. zelda in blue</span>
    </Field>
  </>,
  <>
    <Chips>
      {['#78B6D4', '#2E5998', '#9EBED2', '#181D29', '#F4EFE6'].map((c, i) => (
        <Dot key={c} $c={c} $on={i === 0} />
      ))}
    </Chips>
    <Field>
      <span>the page takes this color</span>
      <span>#78b6d4</span>
    </Field>
  </>,
  <>
    <Chips>
      {MONTHS.map((m) => (
        <Chip key={m} $on={m === 'nov'}>
          {m}
        </Chip>
      ))}
    </Chips>
    <Chips>
      {['< 1 h', '1-3 h', '3-6 h', '6 h +'].map((d) => (
        <Chip key={d} $on={d === '3-6 h'}>
          {d}
        </Chip>
      ))}
    </Chips>
  </>,
  <>
    <Song>
      <Doodle viewBox="0 0 160 100" paths={K7} />
      <span>
        <b>The Gapra Whitewood</b>
        <small>▶ play the preview</small>
      </span>
    </Song>
    <Field>
      <span>search a song</span>
      <span>gapra…</span>
    </Field>
  </>,
  <Chips>
    {['calm', 'soft', 'night', 'cold', 'warm', 'bright', 'nature', 'mysterious', 'adventure'].map((m) => (
      <Chip key={m} $on={m === 'night' || m === 'cold'}>
        <span className="g" aria-hidden="true">
          {glyphOf(m)}
        </span>
        {m}
      </Chip>
    ))}
  </Chips>,
  <RefSlots>
    <img src={pageImg('link')} alt="" loading="lazy" decoding="async" />
    <span>add one</span>
    <span>add one</span>
  </RefSlots>,
  <>
    <Chips>
      {TOOLS.map((t, i) => (
        <Chip key={t.name} $on={i === 0}>
          <Doodle viewBox="0 0 32 32" paths={t.paths} />
          {t.name.toLowerCase()}
        </Chip>
      ))}
    </Chips>
    <Field>
      <span>a note?</span>
      <span>first time with this brush</span>
    </Field>
  </>,
];

const Counter = styled.p`
  margin-top: 18px;
  font-family: ${theme.font.mono};
  font-size: 12px;
  letter-spacing: 0.04em;
  text-align: center;
  color: ${theme.color.inkSoft};
`;

export function SketchEditor({ step, label, project }: StepProps) {
  const [cur, setCur] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const last = cur === STEP_QUESTIONS.length - 1;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !inView || reduce) return;
    const t = window.setInterval(() => setCur((n) => (n + 1) % STEP_QUESTIONS.length), 2600);
    return () => window.clearInterval(t);
  }, [auto, inView, reduce]);

  const go = (n: number) => {
    setAuto(false);
    setCur((n + STEP_QUESTIONS.length) % STEP_QUESTIONS.length);
  };

  return (
    <Pad $bg={project.colors.soft}>
      <Head label={label} step={step} />
      <Visuals ref={box}>
        <Reveal>
          <Window>
            <Bar>
              <Close aria-hidden="true">×</Close>
              <Tabs aria-label="Étapes de l'éditeur">
                {STEP_ICONS.map((paths, i) => (
                  <Tab
                    key={i}
                    type="button"
                    $on={i === cur}
                    $done={i < cur}
                    aria-label={STEP_QUESTIONS[i]}
                    aria-current={i === cur ? 'step' : undefined}
                    title={STEP_QUESTIONS[i]}
                    onClick={() => go(i)}
                  >
                    <Doodle className="ic" viewBox="0 0 24 24" paths={paths} />
                    <svg className="ln" viewBox="0 0 28 6" aria-hidden="true">
                      <path d={tabLine(i)} />
                    </svg>
                  </Tab>
                ))}
              </Tabs>
              <span />
            </Bar>
            <Body key={cur} aria-live="polite">
              <p className="q">{STEP_QUESTIONS[cur]}</p>
              {SCREENS[cur]}
            </Body>
            <Nav>
              {cur > 0 ? (
                <button type="button" className="back" onClick={() => go(cur - 1)}>
                  ← back
                </button>
              ) : (
                <span />
              )}
              <Primary type="button" onClick={() => go(last ? 0 : cur + 1)}>
                {last ? 'save' : 'next'}
              </Primary>
            </Nav>
          </Window>
          <Counter>
            étape {cur + 1} / {STEP_QUESTIONS.length} ·{' '}
            <ByPointer mouse="cliquez sur un onglet ou sur « next »" touch="touchez un onglet ou « next »" />
          </Counter>
        </Reveal>
      </Visuals>
    </Pad>
  );
}
