import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import styled from 'styled-components';
import type { Project } from '../../data/projects';
import { media, theme } from '../../styles/theme';
import { ClaudeBadge } from '../ClaudeBadge';
import { Shot } from '../mockups/Shot';
import { Reveal } from '../Reveal';
import { SketchbookBanner } from '../sketchbook/SketchbookBanner';
import { ScaleIn } from './ScaleIn';

const Banner = styled.div<{ $bg?: string; $contain: boolean; $position: string; $mobilePosition?: string }>`
  position: relative;
  overflow: hidden;
  height: ${(p) => (p.$contain ? 'auto' : 'clamp(420px, 56vw, 94svh)')};
  background: ${(p) => p.$bg ?? theme.color.night};
  padding: ${(p) => (p.$contain ? `clamp(110px, 12vw, 180px) ${theme.gutter} clamp(48px, 6vw, 96px)` : '0')};

  img {
    width: 100%;
    height: 100%;
    object-fit: ${(p) => (p.$contain ? 'contain' : 'cover')};
    object-position: ${(p) => p.$position};
  }

  ${media.sm} {
    img {
      object-position: ${(p) => p.$mobilePosition ?? p.$position};
    }
  }
`;

const Block = styled.section<{ $bg: string; $ink: string }>`
  background: ${(p) => p.$bg};
  color: ${(p) => p.$ink};
  padding: clamp(64px, 8vw, 128px) ${theme.gutter} clamp(36px, 4vw, 56px);
`;

const Kicker = styled.p`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 16px;
  font-family: ${theme.font.mono};
  font-size: 13px;
  letter-spacing: 0.04em;
`;

// Lien de l'en-tête (ex. la doc Storybook) : une pastille au contour fin
const HeaderLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border: 1px solid currentColor;
  border-radius: 999px;
  white-space: nowrap;
  transition: background-color 0.2s;

  &:hover {
    background: color-mix(in srgb, currentColor 12%, transparent);
  }
`;

const Title = styled.h1`
  margin-top: clamp(16px, 2vw, 28px);
  font-size: clamp(3.4rem, 10vw, 10.5rem);
  font-weight: 500;
  line-height: 0.92;
  letter-spacing: -0.055em;
`;

const Tagline = styled.p`
  margin-top: clamp(24px, 3vw, 44px);
  max-width: 30ch;
  font-size: clamp(1.5rem, 3vw, 3rem);
  line-height: 1.1;
  letter-spacing: -0.03em;
`;

const Meta = styled.dl<{ $cols: number }>`
  display: grid;
  grid-template-columns: repeat(${(p) => p.$cols}, minmax(0, 1fr));
  margin-top: clamp(56px, 8vw, 120px);

  > div {
    padding: 0 20px;
    border-left: 1px solid currentColor;
    border-left-color: color-mix(in srgb, currentColor 25%, transparent);
  }

  > div:first-child {
    padding-left: 0;
    border-left: 0;
  }

  dt {
    font-family: ${theme.font.mono};
    font-size: 12px;
    letter-spacing: 0.04em;
    opacity: 0.6;
  }

  dd {
    margin-top: 8px;
    font-size: clamp(15px, 1.15vw, 18px);
    line-height: 1.35;
  }

  ${media.md} {
    grid-template-columns: 1fr 1fr;
    row-gap: 28px;

    > div:nth-child(odd) {
      padding-left: 0;
      border-left: 0;
    }
  }
`;

const Problem = styled.section`
  display: grid;
  grid-template-columns: minmax(160px, 1fr) 3fr;
  gap: 24px;
  padding: clamp(80px, 10vw, 160px) ${theme.gutter};

  ${media.md} {
    grid-template-columns: 1fr;
  }
`;

const Label = styled.p`
  font-family: ${theme.font.mono};
  font-size: 12px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${theme.color.inkSoft};
  padding-top: 0.6em;
`;

const ProblemText = styled.p`
  max-width: 30ch;
  font-size: clamp(1.75rem, 3.6vw, 3.6rem);
  line-height: 1.06;
  letter-spacing: -0.035em;
`;

const ProblemMore = styled.p`
  max-width: 52ch;
  margin-top: clamp(24px, 3vw, 40px);
  font-size: clamp(1.05rem, 1.35vw, 1.3rem);
  line-height: 1.5;
  color: ${theme.color.inkSoft};
`;

const IntroVisual = styled.div<{ $max?: string }>`
  padding: 0 ${theme.gutter} clamp(80px, 10vw, 160px);

  > * {
    width: min(100%, ${(p) => p.$max ?? '1320px'});
    margin: 0 auto;
  }
`;

// Bannière image : légère parallaxe au scroll (sauf image contenue ou mouvement réduit)
function ImageBanner({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const { banner } = project;
  const contain = banner.fit === 'contain';

  return (
    <Banner
      ref={ref}
      $bg={banner.bg}
      $contain={contain}
      $position={banner.position ?? 'center'}
      $mobilePosition={banner.mobilePosition}
    >
      <motion.img
        src={banner.src}
        alt={`${project.client} — bannière`}
        style={{ y: reduce || contain ? 0 : y }}
        fetchPriority="high"
      />
    </Banner>
  );
}

export function ProjectIntro({ project }: { project: Project }) {
  const { banner, colors } = project;

  return (
    <>
      {banner.custom === 'sketchbook' ? <SketchbookBanner /> : <ImageBanner project={project} />}

      <Block $bg={colors.tint} $ink={colors.ink}>
        <Kicker>
          <span>
            {project.client} · {project.year}
          </span>
          {project.builtWith === 'Claude Code' && <ClaudeBadge />}
          {project.headerLink && (
            <HeaderLink href={project.headerLink.href} target="_blank" rel="noopener noreferrer">
              {project.headerLink.label}
              <span aria-hidden="true">↗</span>
            </HeaderLink>
          )}
        </Kicker>
        <Title>{project.title}</Title>
        <Tagline>{project.tagline}</Tagline>
        <Meta $cols={project.meta.length}>
          {project.meta.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </Meta>
      </Block>

      <Problem>
        <Label>{project.problemLabel ?? 'Le problème'}</Label>
        <Reveal>
          <ProblemText>{project.problem}</ProblemText>
          {project.problemMore && <ProblemMore>{project.problemMore}</ProblemMore>}
        </Reveal>
      </Problem>

      {project.intro && (
        <IntroVisual $max={project.intro.maxWidth}>
          <ScaleIn>
            <Shot shot={project.intro} />
          </ScaleIn>
        </IntroVisual>
      )}
    </>
  );
}
