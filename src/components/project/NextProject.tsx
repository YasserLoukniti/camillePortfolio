import { Link } from 'react-router-dom';
import styled from 'styled-components';
import type { Project } from '../../data/projects';
import { theme } from '../../styles/theme';

const Band = styled(Link)<{ $bg: string; $ink: string }>`
  position: relative;
  display: block;
  overflow: hidden;
  padding: clamp(40px, 5vw, 72px) ${theme.gutter} clamp(64px, 8vw, 128px);
  background: ${(p) => p.$bg};
  color: ${(p) => p.$ink};

  .label {
    font-family: ${theme.font.mono};
    font-size: 13px;
    letter-spacing: 0.04em;
  }

  .row {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    margin-top: clamp(48px, 7vw, 112px);
  }

  .title {
    font-size: clamp(2.6rem, 8vw, 8rem);
    font-weight: 500;
    line-height: 0.95;
    letter-spacing: -0.05em;
  }

  .muted {
    opacity: 0.4;
    transition: opacity 0.5s;
  }

  .arrow {
    flex: none;
    font-size: clamp(2rem, 5vw, 5rem);
    font-weight: 300;
    transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .peek {
    position: absolute;
    right: 12%;
    top: 50%;
    width: min(32vw, 440px);
    transform: translateY(-40%) rotate(-3deg);
    opacity: 0;
    border-radius: 10px;
    transition:
      opacity 0.5s,
      transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
    pointer-events: none;
  }

  &:hover .muted {
    opacity: 1;
  }

  &:hover .arrow {
    transform: translateX(12px);
  }

  &:hover .peek {
    opacity: 1;
    transform: translateY(-50%) rotate(-3deg);
  }

  @media (hover: none) {
    .peek {
      display: none;
    }
  }
`;

export function NextProject({ project }: { project: Project }) {
  const cover = project.cover ?? project.banner;
  return (
    <Band to={`/projets/${project.slug}`} $bg={project.colors.tint} $ink={project.colors.ink}>
      <span className="label">Projet suivant</span>
      <img className="peek" src={cover.src} alt="" loading="lazy" />
      <div className="row">
        <span className="title">
          {project.client} <span className="muted">· {project.title}</span>
        </span>
        <span className="arrow" aria-hidden="true">
          →
        </span>
      </div>
    </Band>
  );
}
