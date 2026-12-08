import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { profile } from '../data/profile';
import { media, theme } from '../styles/theme';

const Bar = styled.header`
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 50;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 22px ${theme.gutter};
  color: #fff;
  mix-blend-mode: difference;
  pointer-events: none;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);

  &[data-hidden='true'] {
    transform: translateY(-110%);
  }

  a {
    pointer-events: auto;
  }

  ${media.md} {
    grid-template-columns: 1fr auto;
  }
`;

const Name = styled(Link)`
  font-size: 17px;
  font-weight: 500;
  letter-spacing: -0.01em;
  justify-self: start;
`;

const Role = styled.span`
  font-family: ${theme.font.mono};
  font-size: 12px;
  letter-spacing: 0.06em;
  text-transform: uppercase;

  ${media.md} {
    display: none;
  }
`;

const Nav = styled.nav`
  justify-self: end;
  display: flex;
  gap: clamp(16px, 3vw, 44px);
  font-family: ${theme.font.mono};
  font-size: 12px;
  letter-spacing: 0.06em;
  text-transform: uppercase;

  a {
    position: relative;
  }

  a::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -4px;
    height: 1px;
    background: currentColor;
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
  }

  a:hover::after {
    transform: scaleX(1);
    transform-origin: left;
  }

  ${media.sm} {
    .hide-sm {
      display: none;
    }
  }
`;

/** Masque l'en-tête quand on descend, le réaffiche dès qu'on remonte. */
function useHideOnScroll() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 160);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return hidden;
}

export function SiteHeader() {
  const hidden = useHideOnScroll();
  return (
    <Bar data-hidden={hidden}>
      <Name to="/">{profile.name}</Name>
      <Role>
        {profile.role} — {profile.location.split(',')[0]}
      </Role>
      <Nav aria-label="Navigation principale">
        <Link to="/#projets">Projets</Link>
        <Link to="/#a-propos" className="hide-sm">
          À propos
        </Link>
        <a href={`mailto:${profile.email}`}>Email ↗</a>
      </Nav>
    </Bar>
  );
}
