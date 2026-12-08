import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { profile } from '../../data/profile';
import { media, theme } from '../../styles/theme';

const Section = styled.section`
  position: relative;
  min-height: 86svh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 120px ${theme.gutter} clamp(40px, 6vw, 80px);
  background: ${theme.color.white};
  color: ${theme.color.ink};
`;

const Lines = styled.h1`
  margin-left: clamp(0px, 7vw, 140px);
  font-size: clamp(2.4rem, min(5.4vw, 9.5svh), 6.5rem);
  font-weight: 400;
  line-height: 0.98;
  letter-spacing: -0.05em;

  span {
    display: block;
  }

  span:first-child {
    color: ${theme.color.accent};
  }

  ${media.sm} {
    margin-left: 0;
  }
`;

const Arrow = styled.span`
  display: block;
  margin-top: 0.15em;
  font-weight: 300;
`;

const Recent = styled(Link)`
  position: absolute;
  right: ${theme.gutter};
  bottom: clamp(40px, 6vw, 80px);
  max-width: 280px;
  font-family: ${theme.font.mono};
  font-size: 12px;
  line-height: 1.6;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${theme.color.inkSoft};
  transition: color 0.3s;

  strong {
    display: block;
    font-weight: 400;
    color: ${theme.color.ink};
  }

  &:hover {
    color: ${theme.color.ink};
  }

  ${media.md} {
    position: static;
    margin-top: 48px;
  }
`;

export function Hero() {
  const reduce = useReducedMotion();
  return (
    <Section>
      <Lines aria-label={profile.heroLines.join(' ')}>
        {profile.heroLines.map((line, i) => (
          <motion.span
            key={line}
            initial={reduce ? false : { opacity: 0, y: '0.4em' }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1 + i * 0.08, ease: theme.ease }}
          >
            {line}
          </motion.span>
        ))}
        <Arrow aria-hidden="true">↓</Arrow>
      </Lines>
      <Recent to="/projets/playplay">
        Récemment
        <strong>PlayPlay — Avatar IA →</strong>
      </Recent>
    </Section>
  );
}
