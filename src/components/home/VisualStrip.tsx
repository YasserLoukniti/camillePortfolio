import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { media, theme } from '../../styles/theme';

// Bande de très grands visuels qui déborde de l'écran et glisse au scroll
const ITEMS = [
  { slug: 'playplay', src: '/img/playplay/studio.webp', alt: 'Studio vidéo PlayPlay' },
  { slug: 'weneeds', src: '/img/weneeds/banner.webp', alt: 'Interview IA Weneeds sur mobile' },
  { slug: 'listes-populaires', src: '/img/listes-pop/dataviz.webp', alt: 'Visualisation des listes électorales' },
  { slug: 'edf', src: '/img/edf/dashboard.webp', alt: 'Dashboard énergétique EDF Agregio' },
  { slug: 'pole-emploi', src: '/img/france-travail/resultats.webp', alt: 'Package de services Pôle Emploi' },
];

const Section = styled.section`
  position: relative;
  background: ${theme.color.white};
  padding-bottom: clamp(64px, 9vw, 140px);
  overflow: hidden;

  /* Mobile / tablette : simple carrousel qu'on fait glisser au doigt */
  ${media.md} {
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    scroll-padding-left: ${theme.gutter};
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

const Track = styled(motion.div)`
  display: flex;
  gap: clamp(10px, 1.2vw, 20px);
  width: max-content;
  padding-left: ${theme.gutter};

  ${media.md} {
    /* Pas d'animation au scroll : la bande reste fixe, c'est le doigt qui la fait défiler */
    transform: none !important;
    padding-right: ${theme.gutter};
  }
`;

const Item = styled(Link)`
  flex: none;
  height: clamp(300px, 66vh, 760px);
  overflow: hidden;
  border-radius: clamp(6px, 0.8vw, 12px);
  background: ${theme.color.paper};

  img {
    height: 100%;
    width: auto;
    max-width: none;
    transition: transform 1s cubic-bezier(0.22, 1, 0.36, 1);
  }

  &:hover img {
    transform: scale(1.03);
  }

  /* Hauteur réduite : chaque visuel, même le plus large (studio, ~2:1), tient en entier dans l'écran */
  ${media.md} {
    height: 44vw;
    scroll-snap-align: start;

    &:hover img {
      transform: none;
    }
  }
`;

export function VisualStrip() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['2%', '-38%']);

  return (
    <Section ref={ref} aria-label="Aperçu des projets">
      <Track style={reduce ? undefined : { x }}>
        {ITEMS.map((item, i) => (
          <Item key={item.src} to={`/projets/${item.slug}`}>
            <img src={item.src} alt={item.alt} loading={i < 2 ? 'eager' : 'lazy'} decoding="async" />
          </Item>
        ))}
      </Track>
    </Section>
  );
}
