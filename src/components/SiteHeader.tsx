import { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { profile } from '../data/profile';
import { media, theme } from '../styles/theme';

/*
 * Texte « négatif » : chaque lettre devient noire sur un fond clair et blanche
 * sur un fond foncé, pixel par pixel, sans fond derrière la barre.
 *
 * Un seul calque en `difference` donnerait des couleurs sur les fonds colorés
 * (bleu sur orange…). On empile donc la même barre plusieurs fois, chaque copie
 * mélangée avec la page à travers la forme des lettres :
 *   1. saturation (gris)   → passe ce qu'il y a derrière les lettres en niveaux de gris
 *   2. color-burn  (#8C8C8C) ┐ poussent ce gris vers le noir ou le blanc
 *   3. color-dodge (#E5E5E5) ┘ (seuil autour de 50 % de luminosité)
 *   4. difference  (blanc) → inverse : fond clair → lettres noires, fond foncé → blanches
 * Seul le dernier calque est cliquable et lu par les lecteurs d'écran.
 */
const LAYERS = [
  { blend: 'saturation', color: '#808080' },
  { blend: 'color-burn', color: '#8C8C8C' },
  { blend: 'color-dodge', color: '#E5E5E5' },
  { blend: 'difference', color: '#FFFFFF' },
] as const;

const Bar = styled.header<{ $blend: string; $color: string }>`
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 50;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 22px ${theme.gutter};
  color: ${(p) => p.$color};
  mix-blend-mode: ${(p) => p.$blend};
  pointer-events: none;

  a {
    pointer-events: auto;
  }

  &[inert] a {
    pointer-events: none;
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

  a[data-hover='true']::after {
    transform: scaleX(1);
    transform-origin: left;
  }

  ${media.sm} {
    .hide-sm {
      display: none;
    }
  }
`;

const NAV_LINKS = [
  { key: 'projets', label: 'Projets', to: '/#projets' },
  { key: 'a-propos', label: 'À propos', to: '/#a-propos', className: 'hide-sm' },
] as const;

export function SiteHeader() {
  // Le survol est partagé entre les calques pour que le soulignement reste noir ou blanc.
  const [hovered, setHovered] = useState<string | null>(null);
  const hoverProps = (key: string, interactive: boolean) => ({
    'data-hover': hovered === key,
    ...(interactive && {
      onMouseEnter: () => setHovered(key),
      onMouseLeave: () => setHovered(null),
    }),
  });

  return (
    <>
      {LAYERS.map((layer, i) => {
        const interactive = i === LAYERS.length - 1;
        return (
          <Bar
            key={layer.blend}
            $blend={layer.blend}
            $color={layer.color}
            inert={!interactive}
            aria-hidden={!interactive || undefined}
          >
            <Name to="/">{profile.name}</Name>
            <Role>
              {profile.role} — {profile.location.split(',')[0]}
            </Role>
            <Nav aria-label={interactive ? 'Navigation principale' : undefined}>
              {NAV_LINKS.map((l) => (
                <Link key={l.key} to={l.to} className={'className' in l ? l.className : undefined} {...hoverProps(l.key, interactive)}>
                  {l.label}
                </Link>
              ))}
              <a href={`mailto:${profile.email}`} {...hoverProps('email', interactive)}>
                Email ↗
              </a>
            </Nav>
          </Bar>
        );
      })}
    </>
  );
}
