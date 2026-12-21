import type { CSSProperties } from 'react';
import styled from 'styled-components';
import type { Shot as ShotData } from '../../data/projects';
import { media, theme } from '../../styles/theme';
import { Shot } from '../mockups/Shot';
import { Reveal } from '../Reveal';
import { Doodle } from '../sketchbook/primitives';
import { ITEM_ICONS, strokeIcon } from '../sketchbook/sketch';
import { SketchColor } from '../sketchbook/SketchColor';
import { SketchEditor } from '../sketchbook/SketchEditor';
import { SketchKit } from '../sketchbook/SketchKit';
import { SketchRituals } from '../sketchbook/SketchRituals';
import { SketchSystem } from '../sketchbook/SketchSystem';
import { BrandBlock } from './BrandBlock';
import { Carousel } from './Carousel';
import { ScaleIn } from './ScaleIn';
import { Head, Pad, type StepProps, Visuals } from './StepParts';
import { frenchSpacing } from './text';

/* ---------- bleed : un très grand visuel, puis une grille de 2 ---------- */

const BleedMain = styled.div<{ $max?: string }>`
  width: min(100%, ${(p) => p.$max ?? '1480px'});
  margin: 0 auto;
`;

const Pair = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(16px, 2vw, 32px);
  align-items: start;
  margin-top: clamp(32px, 4vw, 64px);

  ${media.md} {
    grid-template-columns: 1fr;
  }
`;

function Bleed({ step, label, project }: StepProps) {
  const [main, ...rest] = step.shots;
  return (
    <Pad $bg={project.colors.soft}>
      <Head label={label} step={step} />
      <Visuals>
        <BleedMain $max={main.maxWidth}>
          <ScaleIn>
            <Shot shot={main} />
          </ScaleIn>
        </BleedMain>
        {rest.length > 0 && (
          <Pair>
            {rest.map((s) => (
              <Reveal key={s.src}>
                <Shot shot={s} />
              </Reveal>
            ))}
          </Pair>
        )}
      </Visuals>
    </Pad>
  );
}

/* ---------- overflow : texte collant, visuels qui sortent de l'écran ---------- */

const OverflowGrid = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: clamp(32px, 5vw, 96px);
  padding: clamp(88px, 11vw, 176px) 0 clamp(88px, 11vw, 176px) ${theme.gutter};
  overflow-x: clip;

  ${media.md} {
    grid-template-columns: 1fr;
    padding-right: ${theme.gutter};
  }
`;

const Sticky = styled.div`
  position: sticky;
  top: 120px;
  align-self: start;

  /* Une seule colonne : le titre défile avec la page, sinon les visuels passent dessous */
  ${media.md} {
    position: static;
  }
`;

const OverflowStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: clamp(32px, 4vw, 64px);
  /* Les visuels dépassent volontairement du bord droit */
  width: calc(100% + 14vw);

  ${media.md} {
    width: 118%;
  }
`;

function Overflow({ step, label }: StepProps) {
  return (
    <OverflowGrid>
      <Sticky>
        <Head label={label} step={step} compact />
      </Sticky>
      <OverflowStack>
        {step.shots.map((s, i) => (
          <Reveal key={s.src} delay={i * 0.05}>
            <Shot shot={s} />
          </Reveal>
        ))}
      </OverflowStack>
    </OverflowGrid>
  );
}

/* ---------- split : écran coupé en deux ---------- */

const SplitGrid = styled.section<{ $flip: boolean }>`
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100svh;

  > :first-child {
    order: ${(p) => (p.$flip ? 2 : 1)};
  }

  ${media.md} {
    grid-template-columns: 1fr;

    > :first-child {
      order: 1;
    }
  }
`;

const Panel = styled.div<{ $bg: string }>`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(64px, 8vw, 128px) clamp(24px, 6vw, 112px);
  background: ${(p) => p.$bg};

  figure {
    width: auto;
  }

  img {
    width: auto !important;
    max-width: 100%;
    max-height: 78svh;
    margin: 0 auto;
  }
`;

const SplitText = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: clamp(64px, 8vw, 128px) ${theme.gutter};
`;

// Lien sous la phrase d'une section split (ex. « Tester la démo »)
const DemoLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: clamp(24px, 2.6vw, 36px);
  padding: 14px 22px;
  border-radius: 999px;
  background: ${theme.color.ink};
  color: #fff;
  font-family: ${theme.font.mono};
  font-size: 14px;
  letter-spacing: 0.02em;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);

  &:hover {
    transform: translateY(-2px);
  }
`;

function Split({ step, label, project, flip }: StepProps) {
  return (
    <SplitGrid $flip={flip}>
      <Panel $bg={project.colors.tint}>
        <Reveal>
          <Shot shot={step.shots[0]} />
        </Reveal>
      </Panel>
      <SplitText>
        <Head label={label} step={step} compact />
        {step.link && (
          <Reveal delay={0.08}>
            <DemoLink href={step.link.href} target="_blank" rel="noopener noreferrer">
              <span className="t">{step.link.label}</span>
              <span aria-hidden="true">↗</span>
            </DemoLink>
          </Reveal>
        )}
      </SplitText>
    </SplitGrid>
  );
}

/* ---------- phones : rangée de téléphones ---------- */

const PhoneRow = styled.div<{ $n: number }>`
  display: grid;
  grid-template-columns: repeat(${(p) => p.$n}, minmax(0, 300px));
  justify-content: center;
  gap: clamp(24px, 5vw, 96px);

  ${media.sm} {
    grid-template-columns: repeat(${(p) => p.$n}, 64vw);
    justify-content: start;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    margin: 0 calc(-1 * ${theme.gutter});
    padding: 0 ${theme.gutter} 16px;

    > * {
      scroll-snap-align: center;
    }
  }
`;

function Phones({ step, label, project }: StepProps) {
  return (
    <Pad $bg={project.colors.soft}>
      <Head label={label} step={step} />
      <Visuals>
        <PhoneRow $n={step.shots.length}>
          {step.shots.map((s, i) => (
            <Reveal key={s.src} delay={i * 0.08} y={60}>
              <Shot shot={s} />
            </Reveal>
          ))}
        </PhoneRow>
      </Visuals>
    </Pad>
  );
}

/* ---------- mosaic : visuels alignés sur la même hauteur ---------- */

const Row = styled.div<{ $single: boolean }>`
  display: flex;
  gap: clamp(16px, 2vw, 32px);
  align-items: flex-start;
  /* Un visuel seul ne prend pas toute la largeur */
  max-width: ${(p) => (p.$single ? '960px' : 'none')};
  margin: 0 auto;

  /* Mobile / tablette : les visuels larges passent sur leur propre ligne,
     les visuels en hauteur restent côte à côte (sinon ils deviennent immenses) */
  ${media.md} {
    flex-wrap: wrap;
    row-gap: clamp(24px, 5vw, 40px);
  }
`;

const Cell = styled.div<{ $ratio: number }>`
  /* × 100 : une somme de flex-grow < 1 ne répartirait qu'une partie de la largeur */
  flex: ${(p) => p.$ratio * 100} 1 0;
  min-width: 0;

  ${media.md} {
    ${(p) => p.$ratio >= 1 && 'flex: 0 0 100%;'}
  }
`;

// Largeur maximale facultative des visuels (la mention reste calée sur leur bord droit)
const Frame = styled.div<{ $max?: string }>`
  max-width: ${(p) => p.$max ?? 'none'};
  margin: 0 auto;

  ${media.md} {
    max-width: none;
  }
`;

// Petite mention sous les visuels (ex. « Chiffres indicatifs »)
const Note = styled.p`
  margin-top: clamp(20px, 2.4vw, 36px);
  font-family: ${theme.font.mono};
  font-size: 12px;
  letter-spacing: 0.04em;
  color: ${theme.color.inkSoft};
  text-align: right;
`;

function Mosaic({ step, label }: StepProps) {
  return (
    <Pad $bg={theme.color.paper}>
      <Head label={label} step={step} />
      <Visuals>
        <Frame $max={step.maxWidth}>
          <Row $single={step.shots.length === 1}>
            {step.shots.map((s: ShotData, i) => (
              <Cell key={s.src} $ratio={s.ratio ?? 1}>
                <Reveal delay={i * 0.06}>
                  <Shot shot={s} />
                </Reveal>
              </Cell>
            ))}
          </Row>
          {step.note && <Note>{step.note}</Note>}
        </Frame>
      </Visuals>
    </Pad>
  );
}

/* ---------- focus : un composant isolé sur fond sombre ---------- */

const FocusMain = styled.div`
  width: min(100%, 1240px);
  margin: 0 auto;
`;

// Détails d'un composant : petits visuels alignés sur une même hauteur, la largeur suit chaque image
const Details = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: flex-start;
  gap: clamp(16px, 3vw, 48px);
  margin-top: clamp(32px, 4vw, 64px);

  > * {
    flex: none;
  }

  figure {
    width: auto;
  }

  figure > div {
    height: clamp(300px, 32vw, 460px);
    width: auto;
  }

  /* Image posée directement (sans mockup téléphone, qui garde son propre recadrage) */
  figure > div > img {
    height: 100%;
    width: auto;
  }

  /* Rangée affichée en premier (detailsFirst) : pas d'espace au-dessus */
  &:first-child {
    margin-top: 0;
  }
`;

// Grand visuel placé sous la rangée de détails (detailsFirst)
const MainAfter = styled.div`
  margin-top: clamp(32px, 4vw, 64px);
`;

function Focus({ step, label, project }: StepProps) {
  const [main, ...rest] = step.shots;
  const mainShot = (
    <ScaleIn from={0.94}>
      <Shot shot={main} />
    </ScaleIn>
  );
  const details = rest.length > 0 && (
    <Details>
      {rest.map((s) => (
        <Reveal key={s.src}>
          <Shot shot={s} />
        </Reveal>
      ))}
    </Details>
  );
  return (
    <Pad $bg={project.colors.deep} $fg="#fff">
      <Head label={label} step={step} />
      <Visuals>
        <FocusMain>
          {step.detailsFirst ? (
            <>
              {details}
              <MainAfter>{mainShot}</MainAfter>
            </>
          ) : (
            <>
              {mainShot}
              {details}
            </>
          )}
        </FocusMain>
      </Visuals>
    </Pad>
  );
}

/* ---------- duo : section compacte, deux blocs côte à côte ---------- */

const DuoSection = styled.section<{ $bg: string }>`
  background: ${(p) => p.$bg};
  color: #fff;
  padding: clamp(72px, 8vw, 128px) ${theme.gutter};
`;

/* Hiérarchie : titre (niveau 1) → contexte (niveau 2) → légendes (niveau 3) */
const DuoTitle = styled.h2`
  max-width: 24ch;
  font-size: clamp(1.9rem, 3.6vw, 3.6rem);
  font-weight: 500;
  line-height: 1.04;
  letter-spacing: -0.035em;
  text-wrap: balance;
`;

const DuoIntro = styled.div`
  max-width: 54ch;
  margin-top: clamp(28px, 3vw, 44px);

  h3 {
    font-family: ${theme.font.mono};
    font-size: 12px;
    font-weight: 400;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    opacity: 0.55;
  }

  p {
    margin-top: 10px;
    font-size: clamp(1.02rem, 1.2vw, 1.15rem);
    line-height: 1.5;
    opacity: 0.8;
  }
`;

// $cols : colonnes proportionnelles aux ratios des images (même hauteur pour toutes)
const DuoGrid = styled.div<{ $cols: string }>`
  display: grid;
  grid-template-columns: ${(p) => p.$cols};
  gap: clamp(16px, 2vw, 32px);
  margin-top: clamp(40px, 5vw, 72px);

  ${media.md} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const DuoBlock = styled.article`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const DuoMedia = styled.div<{ $ratio?: number }>`
  overflow: hidden;
  aspect-ratio: ${(p) => p.$ratio ?? '16 / 11'};
  background: rgba(255, 255, 255, 0.06);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
  }
`;

const DuoText = styled.div`
  display: grid;
  grid-template-columns: minmax(120px, 1fr) 2.4fr;
  gap: 16px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);

  h3 {
    font-family: ${theme.font.mono};
    font-size: 13px;
    font-weight: 400;
    letter-spacing: 0.04em;
    opacity: 0.7;
  }

  p {
    font-size: 14px;
    line-height: 1.45;
    opacity: 0.65;
  }

  ${media.sm} {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  /* Légende seule, sans titre */
  &:not(:has(h3)) {
    grid-template-columns: minmax(0, 1fr);
    padding-top: 0;
    border-top: 0;
  }
`;

function Duo({ step, project }: StepProps) {
  const blocks = step.blocks ?? [];
  const cols = blocks.map((b) => `minmax(0, ${b.shot.ratio ?? 1}fr)`).join(' ');
  return (
    <DuoSection $bg={project.colors.deep}>
      <Reveal>
        <DuoTitle>{frenchSpacing(step.title)}</DuoTitle>
        {step.text && (
          <DuoIntro>
            {step.textLabel && <h3>{step.textLabel}</h3>}
            <p>{frenchSpacing(step.text)}</p>
          </DuoIntro>
        )}
      </Reveal>
      <DuoGrid $cols={cols}>
        {blocks.map((b, i) => (
          <Reveal key={b.shot.src} delay={i * 0.08}>
            <DuoBlock>
              <DuoMedia $ratio={b.shot.ratio}>
                <img src={b.shot.src} alt={b.shot.alt} loading="lazy" decoding="async" />
              </DuoMedia>
              <DuoText>
                {b.title && <h3>{b.title}</h3>}
                <p>{frenchSpacing(b.text)}</p>
              </DuoText>
            </DuoBlock>
          </Reveal>
        ))}
      </DuoGrid>
    </DuoSection>
  );
}

/* ---------- results : chiffres clés ---------- */

const Stats = styled.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: clamp(24px, 3vw, 48px);
  margin-top: clamp(48px, 6vw, 88px);

  > div {
    padding-top: 16px;
    border-top: 1px solid currentColor;
    border-top-color: color-mix(in srgb, currentColor 30%, transparent);
  }

  dt {
    font-size: clamp(3rem, 7vw, 6.5rem);
    font-weight: 500;
    line-height: 1;
    letter-spacing: -0.05em;
  }

  dd {
    margin-top: 12px;
    max-width: 24ch;
    font-size: 15px;
    line-height: 1.4;
    opacity: 0.75;
  }
`;

// Résultats : écran coupé en deux, texte d'un côté, visuel de marque plein cadre de l'autre
const ResultsSplit = styled.section<{ $bg: string; $fg: string }>`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  min-height: 86svh;
  background: ${(p) => p.$bg};
  color: ${(p) => p.$fg};

  ${media.md} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const ResultsText = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: clamp(64px, 8vw, 128px) ${theme.gutter};
`;

const ResultsMedia = styled.div<{ $bg?: string }>`
  position: relative;
  overflow: hidden;
  min-height: 60svh;
  background: ${(p) => p.$bg ?? 'none'};

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* Avec un fond (dégradé CSS), l'image est un logo posé au centre */
  &[data-logo='true'] img {
    inset: 50% auto auto 50%;
    width: 62%;
    height: auto;
    transform: translate(-50%, -50%);
  }
`;

function Results({ step, label, project }: StepProps) {
  const visual = step.shots[0];
  const stats = step.stats && (
    <Stats>
      {step.stats.map((st, i) => (
        <Reveal key={st.label} delay={i * 0.08}>
          <div>
            <dt>{st.value}</dt>
            <dd>{st.label}</dd>
          </div>
        </Reveal>
      ))}
    </Stats>
  );

  if (visual) {
    return (
      <ResultsSplit $bg={project.colors.tint} $fg={project.colors.ink}>
        <ResultsText>
          <Head label={label} step={step} compact />
          {stats}
        </ResultsText>
        <ResultsMedia $bg={visual.bg} data-logo={!!visual.bg}>
          <img src={visual.src} alt={visual.alt} loading="lazy" decoding="async" />
        </ResultsMedia>
      </ResultsSplit>
    );
  }

  return (
    <Pad $bg={project.colors.tint} $fg={project.colors.ink}>
      <Head label={label} step={step} />
      {stats}
    </Pad>
  );
}

/* ---------- showcase : carrousel horizontal sur fond sombre ---------- */

function ShowcaseStep({ step, label, project }: StepProps) {
  return (
    <Pad $bg={project.colors.deep} $fg="#fff">
      <Head label={label} step={step} />
      {/* Carrousel horizontal façon Apple : défilement au doigt, au trackpad ou aux flèches */}
      <Visuals>
        <Reveal>
          <Carousel items={step.shots.map((shot) => ({ text: shot.caption ?? '', shot }))} label={step.title} />
        </Reveal>
      </Visuals>
    </Pad>
  );
}

function Brand({ step, label, project }: StepProps) {
  return (
    <Pad $bg={theme.color.paper}>
      <Head label={label} step={step} />
      <Visuals>{project.brand && <BrandBlock brand={project.brand} />}</Visuals>
    </Pad>
  );
}

/* ---------- list : enseignements numérotés en grille ---------- */

const ListGrid = styled.ol`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(36px, 4vw, 64px) clamp(24px, 3vw, 48px);
  list-style: none;

  ${media.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${media.sm} {
    grid-template-columns: minmax(0, 1fr);
  }

  li {
    padding-top: 18px;
    border-top: 1px solid ${theme.color.line};
  }

  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 34px;
  }

  .ico {
    width: 34px;
    height: 34px;
    color: var(--list-ico);
    ${strokeIcon};
    stroke-width: 1.8;
  }

  .n {
    font-family: ${theme.font.mono};
    font-size: 12px;
    letter-spacing: 0.04em;
    color: ${theme.color.inkSoft};
  }

  h3 {
    margin-top: 14px;
    font-size: clamp(1.2rem, 1.5vw, 1.45rem);
    font-weight: 500;
    line-height: 1.2;
    letter-spacing: -0.02em;
  }

  p {
    margin-top: 10px;
    max-width: 44ch;
    font-size: 15px;
    line-height: 1.55;
    color: ${theme.color.inkSoft};
  }
`;

function List({ step, label, project }: StepProps) {
  return (
    <Pad $bg={theme.color.paper}>
      <Head label={label} step={step} />
      <Visuals>
        <ListGrid style={{ '--list-ico': project.colors.deep } as CSSProperties}>
          {(step.items ?? []).map((it, i) => (
            <li key={it.title}>
              <Reveal delay={(i % 3) * 0.06}>
                <div className="top">
                  {it.icon && ITEM_ICONS[it.icon] ? (
                    <Doodle className="ico" viewBox={ITEM_ICONS[it.icon].viewBox} paths={ITEM_ICONS[it.icon].paths} />
                  ) : (
                    <span />
                  )}
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{frenchSpacing(it.title)}</h3>
                <p>{frenchSpacing(it.text)}</p>
              </Reveal>
            </li>
          ))}
        </ListGrid>
      </Visuals>
    </Pad>
  );
}

/* ---------- cta : grand lien de fin de page ---------- */

const CtaLink = styled.a`
  display: inline-flex;
  align-items: baseline;
  gap: 0.25em;
  font-size: clamp(2.6rem, 8vw, 8rem);
  font-weight: 500;
  line-height: 0.95;
  letter-spacing: -0.05em;

  .t {
    background: linear-gradient(currentColor, currentColor) 0 100% / 0 2px no-repeat;
    transition: background-size 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .arrow {
    font-weight: 300;
    transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  }

  &:hover .t {
    background-size: 100% 2px;
  }

  &:hover .arrow {
    transform: translate(8px, -8px);
  }
`;

const CtaUrl = styled.p`
  margin-top: 18px;
  font-family: ${theme.font.mono};
  font-size: 13px;
  letter-spacing: 0.04em;
  opacity: 0.7;
`;

const CtaFoot = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 24px;
  align-items: end;
  margin-top: clamp(72px, 9vw, 144px);
  padding-top: 20px;
  border-top: 1px solid color-mix(in srgb, currentColor 25%, transparent);

  .note {
    max-width: 48ch;
    font-size: 15px;
    line-height: 1.5;
    opacity: 0.85;
  }

  .credit {
    justify-self: end;
    max-width: 52ch;
    font-family: ${theme.font.mono};
    font-size: 11px;
    line-height: 1.6;
    letter-spacing: 0.02em;
    text-align: right;
    opacity: 0.6;
  }

  ${media.md} {
    grid-template-columns: minmax(0, 1fr);

    .credit {
      justify-self: start;
      text-align: left;
    }
  }
`;

function Cta({ step, label, project }: StepProps) {
  const link = step.link;
  return (
    <Pad $bg={project.colors.deep} $fg={project.colors.soft}>
      <Head label={label} step={step} compact />
      {link && (
        <Visuals>
          <Reveal>
            <CtaLink href={link.href} target="_blank" rel="noopener">
              <span className="t">{link.label}</span>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </CtaLink>
            <CtaUrl>{link.href.replace(/^https:\/\//, '')}</CtaUrl>
          </Reveal>
          {(link.note || link.credit) && (
            <CtaFoot>
              {link.note && <p className="note">{frenchSpacing(link.note)}</p>}
              {link.credit && <p className="credit">{link.credit}</p>}
            </CtaFoot>
          )}
        </Visuals>
      )}
    </Pad>
  );
}

/* ---------- custom : section sur mesure d'un projet ---------- */

const CUSTOM = {
  'sketch-kit': SketchKit,
  'sketch-color': SketchColor,
  'sketch-rituals': SketchRituals,
  'sketch-editor': SketchEditor,
  'sketch-system': SketchSystem,
};

function Custom(props: StepProps) {
  const Section = props.step.component && CUSTOM[props.step.component];
  return Section ? <Section {...props} /> : null;
}

const LAYOUTS = {
  bleed: Bleed,
  overflow: Overflow,
  split: Split,
  phones: Phones,
  mosaic: Mosaic,
  focus: Focus,
  brand: Brand,
  duo: Duo,
  showcase: ShowcaseStep,
  results: Results,
  list: List,
  cta: Cta,
  custom: Custom,
};

export function StepSection(props: StepProps) {
  const Layout = LAYOUTS[props.step.layout];
  return <Layout {...props} />;
}
