import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { projects, type Project } from '../../data/projects';
import { media, theme } from '../../styles/theme';
import { Reveal } from '../Reveal';

const Section = styled.section`
  background: ${theme.color.paper};
  padding-top: clamp(72px, 9vw, 140px);
`;

const Head = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin: 0 ${theme.gutter} clamp(24px, 3vw, 40px);
  padding-bottom: 14px;
  border-bottom: 1px solid ${theme.color.line};
  font-family: ${theme.font.mono};
  font-size: 12px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`;

const Media = styled.div<{ $aspect: string; $bg?: string }>`
  position: relative;
  overflow: hidden;
  aspect-ratio: ${(p) => p.$aspect};
  background: ${(p) => p.$bg ?? theme.color.paperDeep};

  > img {
    width: 100%;
    height: 100%;
    transition: transform 1.1s cubic-bezier(0.22, 1, 0.36, 1);
  }
`;

/* Au survol : la teinte du projet + une grande interface qui glisse et déborde du cadre */
const HoverLayer = styled.div<{ $bg: string; $wide: boolean }>`
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: ${(p) => p.$bg};
  opacity: 0;
  transition: opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1);

  img {
    position: absolute;
    left: ${(p) => (p.$wide ? '16%' : '10%')};
    top: ${(p) => (p.$wide ? '20%' : '12%')};
    width: ${(p) => (p.$wide ? '78%' : '118%')};
    max-width: none;
    height: auto;
    border-radius: clamp(6px, 0.8vw, 12px);
    box-shadow:
      0 1px 2px rgba(0, 0, 0, 0.08),
      0 40px 80px -30px rgba(0, 0, 0, 0.45);
    transform: translateY(10%) scale(0.98);
    transition: transform 1.2s cubic-bezier(0.22, 1, 0.36, 1);
  }

  @media (hover: none) {
    display: none;
  }
`;

const Tile = styled(Link)`
  display: block;

  &:hover > div > img {
    transform: scale(1.035);
  }

  &:hover ${HoverLayer} {
    opacity: 1;
  }

  &:hover ${HoverLayer} img {
    transform: translateY(0) scale(1);
  }

  &:hover .arrow {
    transform: translateX(6px);
  }
`;

const Caption = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 14px ${theme.gutter} 0 clamp(12px, 1vw, 16px);
  min-height: clamp(84px, 9vw, 130px);
  font-size: 14px;
  line-height: 1.35;

  .client {
    font-weight: 500;
  }

  .year {
    color: ${theme.color.inkSoft};
  }

  .arrow {
    flex: none;
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
  }
`;

const FeatureCaption = styled(Caption)`
  padding-left: ${theme.gutter};
  padding-bottom: clamp(32px, 4vw, 56px);
  align-items: flex-start;

  .tagline {
    flex: 1;
    max-width: 26ch;
    margin-left: auto;
    font-size: clamp(1.25rem, 2.2vw, 2rem);
    line-height: 1.15;
    letter-spacing: -0.025em;
  }

  ${media.sm} {
    flex-direction: column;

    .tagline {
      margin-left: 0;
    }
  }
`;

const Grid = styled.div<{ $cols: number }>`
  display: grid;
  grid-template-columns: repeat(${(p) => p.$cols}, 1fr);

  ${media.md} {
    grid-template-columns: 1fr;
  }
`;

const SubHead = styled(Head)`
  margin-top: clamp(48px, 6vw, 96px);
`;

function TileImage({ project, aspect, wide = false }: { project: Project; aspect: string; wide?: boolean }) {
  const cover = project.cover ?? project.banner;
  return (
    <Media $aspect={aspect} $bg={cover.bg}>
      <img
        src={cover.src}
        alt={`${project.client} — ${project.title}`}
        loading="lazy"
        decoding="async"
        style={{ objectFit: cover.fit ?? 'cover', objectPosition: cover.position ?? 'center' }}
      />
      {project.hover && (
        <HoverLayer $bg={project.colors.tint} $wide={wide} aria-hidden="true">
          <img src={project.hover.src} alt="" loading="lazy" decoding="async" />
        </HoverLayer>
      )}
    </Media>
  );
}

function ProjectTile({ project, aspect }: { project: Project; aspect: string }) {
  return (
    <Reveal>
      <Tile to={`/projets/${project.slug}`}>
        <TileImage project={project} aspect={aspect} />
        <Caption>
          <div>
            <div className="client">
              {project.client} : {project.title}
            </div>
            <div className="year">{project.year}</div>
          </div>
          <span className="arrow">→</span>
        </Caption>
      </Tile>
    </Reveal>
  );
}

export function WorkGrid() {
  const main = projects.filter((p) => p.tier === 'main');
  const side = projects.filter((p) => p.tier === 'side');
  const [feature, ...rest] = main;

  return (
    <Section id="projets">
      <Head>
        <span>Projets sélectionnés</span>
        <span>({String(main.length).padStart(2, '0')})</span>
      </Head>

      <Reveal>
        <Tile to={`/projets/${feature.slug}`}>
          <TileImage project={feature} aspect="2 / 1" wide />
          <FeatureCaption>
            <div>
              <div className="client">
                {feature.client} : {feature.title}
              </div>
              <div className="year">{feature.meta[0].value} · {feature.year}</div>
            </div>
            <p className="tagline">{feature.teaser ?? feature.tagline}</p>
            <span className="arrow">→</span>
          </FeatureCaption>
        </Tile>
      </Reveal>

      <Grid $cols={rest.length}>
        {rest.map((p) => (
          <ProjectTile key={p.slug} project={p} aspect="1 / 1.04" />
        ))}
      </Grid>

      <SubHead>
        <span>Autres projets — bénévolat & archives</span>
        <span>({String(side.length).padStart(2, '0')})</span>
      </SubHead>
      <Grid $cols={2}>
        {side.map((p) => (
          <ProjectTile key={p.slug} project={p} aspect="16 / 10" />
        ))}
      </Grid>
    </Section>
  );
}
