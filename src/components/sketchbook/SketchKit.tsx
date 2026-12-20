import { useInView, useReducedMotion } from 'framer-motion';
import { useRef, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { media, theme } from '../../styles/theme';
import { Head, Pad, type StepProps, Visuals } from '../project/StepParts';
import { Reveal } from '../Reveal';
import { ByPointer, Doodle } from './primitives';
import { DOODLES, DOTS, FAB, handFill, HOURGLASS, MOODS, roughBorder, rulePath, SCISSORS, SHARE, SK, STEP_ICONS, strokeIcon, TIP_ARROW, TOOLS } from './sketch';

/*
 * « Une interface dessinée à la main » : la planche de composants de l'app, vivants.
 * Couleurs, typographies, trait tremblé, boutons, ambiances, icônes et bouton +.
 * Tout se survole : c'est le vrai comportement de l'app.
 */

const breathe = keyframes`
  0%, 100% { transform: scale(.86); }
  50% { transform: scale(1); }
`;
const dance = keyframes`
  0%, 100% { transform: translateY(0) rotate(0); }
  25% { transform: translateY(-4px) rotate(-14deg); }
  50% { transform: translateY(0) rotate(0); }
  75% { transform: translateY(-4px) rotate(14deg); }
`;
const beat = keyframes`
  0%, 100% { transform: none; }
  18% { transform: scale(1.14) rotate(-7deg); }
  36% { transform: scale(.95); }
  52% { transform: none; }
`;
const ring = keyframes`
  0% { opacity: .85; transform: scale(.9); }
  70%, 100% { opacity: 0; transform: scale(1.6); }
`;
const tipFloat = keyframes`
  0%, 100% { transform: rotate(-3deg) translateY(0); }
  50% { transform: rotate(-1deg) translateY(-3px); }
`;

/* ---------- la planche : une grille de cartes façon design system ---------- */

const Board = styled.div`
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: clamp(12px, 1.4vw, 20px);
  color: ${SK.ink};

  ${media.md} {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }

  ${media.sm} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Card = styled.div<{ $span: number; $bg?: string; $fg?: string }>`
  grid-column: span ${(p) => p.$span};
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-height: 100%;
  padding: clamp(20px, 2.2vw, 32px);
  border-radius: 4px;
  background: ${(p) => p.$bg ?? '#FBF8F3'};
  color: ${(p) => p.$fg ?? SK.ink};

  ${media.md} {
    grid-column: span ${(p) => (p.$span >= 6 ? 2 : 1)};
  }

  ${media.sm} {
    grid-column: span 1;
  }
`;

// Titre de carte : même registre que les légendes du portfolio (mono, petit)
const CardHead = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-family: ${theme.font.mono};
  font-size: 12px;
  letter-spacing: 0.04em;
  opacity: 0.75;
`;

/* ---------- couleurs ---------- */

const Swatches = styled.div`
  display: grid;
  grid-template-columns: 1.4fr 1.4fr 1fr 1fr;
  gap: 10px;
  flex: 1;

  ${media.sm} {
    grid-template-columns: 1fr 1fr;
  }
`;

const Sw = styled.div<{ $c: string; $fg: string }>`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: clamp(120px, 12vw, 180px);
  padding: 14px;
  border-radius: ${SK.br};
  background: ${(p) => p.$c};
  color: ${(p) => p.$fg};
  font-family: ${SK.mono};
  font-size: 12px;
  line-height: 1.5;
  box-shadow: inset 0 0 0 1px rgba(110, 42, 37, 0.08);

  b {
    font-family: ${SK.hand};
    font-size: 22px;
    font-weight: 700;
    line-height: 1;
  }
`;

const Dots = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: ${SK.mono};
  font-size: 12px;

  i {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    animation: ${breathe} 1.6s ${SK.ease} infinite;
  }

  span {
    margin-left: 6px;
    color: ${SK.soft};
  }
`;

/* ---------- typographie ---------- */

const TypeRow = styled.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 18px;
  align-items: center;
  padding-bottom: 16px;
  border-bottom: 2px dashed ${SK.line};

  &:last-child {
    padding-bottom: 0;
    border-bottom: 0;
  }

  .aa {
    ${handFill};
    font-size: clamp(64px, 7vw, 104px);
    line-height: 0.85;
  }

  .name {
    font-family: ${SK.mono};
    font-size: 15px;
    font-weight: 700;
  }
`;

/* ---------- boutons et ambiances ---------- */

const Btn = styled.button<{ $primary?: boolean }>`
  ${roughBorder('2.5px')};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  padding: 8px 24px;
  border: 0;
  border-radius: ${SK.br};
  background: ${(p) => (p.$primary ? SK.ink : 'none')};
  color: ${(p) => (p.$primary ? SK.bg : SK.ink)};
  font: ${(p) => (p.$primary ? `700 22px/1.1 ${SK.hand}` : `15px/1.2 ${SK.mono}`)};
  cursor: pointer;
  transition: transform 200ms ${SK.ease};

  &::before {
    border-color: ${SK.ink};
  }

  &:hover {
    transform: rotate(-1.5deg);
  }

  &:active {
    transform: scale(0.96) rotate(1deg);
  }
`;

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
`;

const Pill = styled.button`
  ${roughBorder('2px')};
  display: inline-flex;
  border: 0;
  background: none;
  color: inherit;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 8px 16px;
  border-radius: ${SK.br};
  font: 15px/1.4 ${SK.mono};
  cursor: pointer;

  .g {
    display: inline-block;
    font-family: ${SK.hand};
    font-size: 17px;
    line-height: 1;
  }

  /* Avec une souris : il danse au survol. Au toucher : il danse quand on l'a choisi. */
  &[aria-pressed='true'] .g {
    animation: ${dance} 0.9s ease-in-out infinite;
  }

  @media (hover: hover) {
    &:hover .g {
      animation: ${dance} 0.9s ease-in-out infinite;
    }
  }
`;

const Hint = styled.p`
  margin-top: auto;
  font-family: ${SK.mono};
  font-size: 12px;
  color: ${SK.soft};
`;

/* ---------- icônes ---------- */

const Icons = styled.div`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 6px;

  ${media.sm} {
    gap: 2px;
  }
`;

const Ico = styled.span`
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: 10px;
  transition: background-color 200ms;

  svg {
    width: 52%;
    height: 52%;
    ${strokeIcon};
    stroke-width: 1.7;
    transition: transform 300ms cubic-bezier(0.34, 1.7, 0.5, 1);
  }

  &:hover {
    background: rgba(217, 207, 196, 0.45);
  }

  &:hover svg {
    transform: rotate(-10deg) scale(1.12);
  }
`;

/* ---------- le trait tremblé ---------- */

const Compare = styled.div`
  display: grid;
  flex: 1;
  align-content: center;

  .box {
    display: grid;
    place-items: center;
    height: clamp(110px, 10vw, 150px);
    border-radius: ${SK.br};
    font-family: ${SK.hand};
    font-size: 28px;
  }

  .rough {
    ${roughBorder('2px')};
  }
`;

const Rule = styled.svg`
  display: block;
  width: 100%;
  height: 10px;
  overflow: visible;

  path {
    fill: none;
    stroke: ${SK.line};
    stroke-width: 2;
    stroke-linecap: round;
    vector-effect: non-scaling-stroke;
  }
`;

/* ---------- le bouton + ---------- */

const FabStage = styled.div`
  position: relative;
  display: grid;
  place-items: center;
  flex: 1;
  min-height: 180px;
`;

const Fab = styled.button`
  position: relative;
  width: 84px;
  height: 84px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;

  &::after {
    content: '';
    position: absolute;
    inset: 5px;
    border: 3px solid ${SK.bg};
    border-radius: 50%;
    filter: url(#sk-rough);
    pointer-events: none;
    opacity: 0;
  }

  /* Trois battements quand il arrive à l'écran, puis il se pose.
     Seul le dessin bouge : la zone cliquable reste fixe, sinon le survol clignote. */
  &[data-on='true'] svg {
    animation: ${beat} 1.5s ease-in-out 0.3s 3;
  }

  &[data-on='true']::after {
    animation: ${ring} 1.5s ease-out 0.3s 3;
  }

  svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
    filter: url(#sk-rough) drop-shadow(0 4px 6px rgba(20, 5, 5, 0.3));
    transition: transform 250ms cubic-bezier(0.3, 1.5, 0.5, 1);
  }

  /* Au survol : il se penche, sans battre */
  &:hover svg {
    animation: none;
    transform: rotate(-8deg) scale(1.06);
  }
`;

const Tip = styled.span`
  position: absolute;
  right: calc(50% + 52px);
  top: calc(50% - 30px);
  display: flex;
  align-items: center;
  gap: 2px;
  white-space: nowrap;

  b {
    display: inline-block;
    font: 400 22px/1 ${SK.hand};
  }

  /* Il flotte pendant les battements du bouton, puis s'arrête avec lui */
  [data-on='true'] > & b {
    animation: ${tipFloat} 1.5s ease-in-out 0.3s 3;
  }

  svg {
    width: 38px;
    height: 22px;
    ${strokeIcon};
    stroke-width: 2.2;
  }
`;

const COLORS = [
  { name: 'papier', hex: '#F4EFE6', fg: SK.ink, role: 'fond de tous les écrans' },
  { name: 'brique', hex: '#6E2A25', fg: SK.bg, role: 'texte, icônes, boutons · 9:1' },
  { name: 'encre douce', hex: '#8A5A55', fg: SK.bg, role: 'texte secondaire' },
  { name: 'trait', hex: '#D9CFC4', fg: SK.ink, role: 'séparateurs' },
];

const ICONS: { viewBox: string; paths: string; name: string }[] = [
  ...STEP_ICONS.map((paths, i) => ({ viewBox: '0 0 24 24', paths, name: `étape ${i + 1}` })),
  ...TOOLS.map((t) => ({ viewBox: '0 0 32 32', paths: t.paths, name: t.name })),
  { viewBox: '0 0 32 32', paths: HOURGLASS, name: 'durée' },
  { viewBox: '0 0 32 32', paths: SCISSORS, name: 'arracher la page' },
  { viewBox: '0 0 32 32', paths: SHARE, name: 'partager' },
  ...Object.values(DOODLES).filter((d) => d.name !== 'brindille'),
];

export function SketchKit({ step, label, project }: StepProps) {
  const fabRef = useRef<HTMLButtonElement>(null);
  const fabSeen = useInView(fabRef, { once: true, amount: 0.8 });
  const reduce = useReducedMotion();
  const [mood, setMood] = useState<string | null>(null);

  return (
    <Pad $bg={project.colors.soft}>
      <Head label={label} step={step} />
      <Visuals>
        <Reveal>
          <Board>
            {/* Couleurs */}
            <Card $span={7}>
              <CardHead>
                <span>Couleurs</span>
              </CardHead>
              <Swatches>
                {COLORS.map((c) => (
                  <Sw key={c.hex} $c={c.hex} $fg={c.fg}>
                    <b>{c.name}</b>
                    <span>
                      {c.hex}
                      <br />
                      {c.role}
                    </span>
                  </Sw>
                ))}
              </Swatches>
              <Dots role="img" aria-label="Les couleurs des dessins">
                {DOTS.map((c, i) => (
                  <i key={c} style={{ background: c, animationDelay: `${i * 0.12}s` }} />
                ))}
              </Dots>
            </Card>

            {/* Typographies */}
            <Card $span={5}>
              <CardHead>
                <span>Typographies</span>
              </CardHead>
              <TypeRow>
                <span className="aa" style={{ fontFamily: SK.hand, fontWeight: 700 }}>
                  Aa
                </span>
                <span className="name" style={{ fontFamily: SK.hand, fontSize: 24, fontWeight: 700 }}>
                  Grug Hand
                </span>
              </TypeRow>
              <TypeRow>
                <span className="aa" style={{ fontFamily: SK.mono }}>
                  Aa
                </span>
                <span className="name">Space Mono</span>
              </TypeRow>
            </Card>

            {/* Le trait tremblé */}
            <Card $span={5}>
              <CardHead>
                <span>Le trait tremblé</span>
              </CardHead>
              <Compare>
                <div className="box rough">page</div>
              </Compare>
              <Rule viewBox="0 0 1000 10" preserveAspectRatio="none" aria-hidden="true">
                <path d={rulePath(3)} />
              </Rule>
            </Card>

            {/* Boutons et ambiances */}
            <Card $span={7}>
              <CardHead>
                <span>Boutons & ambiances</span>
              </CardHead>
              <Row>
                <Btn type="button" $primary>
                  save
                </Btn>
                <Btn type="button">← sketchbook</Btn>
                <Btn type="button">next</Btn>
              </Row>
              <Row>
                {MOODS.slice(0, 6).map((m) => (
                  <Pill
                    key={m.name}
                    type="button"
                    aria-pressed={mood === m.name}
                    onClick={() => setMood((cur) => (cur === m.name ? null : m.name))}
                  >
                    <span className="g" aria-hidden="true">
                      {m.glyph}
                    </span>
                    {m.name}
                  </Pill>
                ))}
              </Row>
              <Hint>
                <ByPointer
                  mouse="Survolez une ambiance : son petit dessin se met à danser."
                  touch="Touchez une ambiance : son petit dessin se met à danser."
                />
              </Hint>
            </Card>

            {/* Icônes */}
            <Card $span={8}>
              <CardHead>
                <span>Icônes au trait</span>
              </CardHead>
              <Icons>
                {ICONS.map((ic) => (
                  <Ico key={ic.name} title={ic.name}>
                    <Doodle viewBox={ic.viewBox} paths={ic.paths} />
                  </Ico>
                ))}
              </Icons>
            </Card>

            {/* Le bouton + */}
            <Card $span={4} $bg={SK.ink} $fg={SK.bg}>
              <CardHead>
                <span>Le bouton +</span>
              </CardHead>
              <FabStage data-on={fabSeen && !reduce}>
                <Tip aria-hidden="true">
                  <b>try it!</b>
                  <Doodle viewBox="0 0 44 26" paths={TIP_ARROW} />
                </Tip>
                <Fab ref={fabRef} type="button" data-on={fabSeen && !reduce} aria-label="Le bouton + de l'app (démonstration)">
                  <svg viewBox="0 0 64 64" aria-hidden="true">
                    <path d={FAB.blob} fill={SK.bg} />
                    <path d={FAB.outline} fill="none" stroke={SK.bg} strokeWidth="2" strokeLinecap="round" />
                    <path d={FAB.plus} fill="none" stroke={SK.ink} strokeWidth="4.5" strokeLinecap="round" />
                  </svg>
                </Fab>
              </FabStage>
              <Hint style={{ color: 'inherit', opacity: 0.7 }}>Il invite à créer sa propre page.</Hint>
            </Card>
          </Board>
        </Reveal>
      </Visuals>
    </Pad>
  );
}
