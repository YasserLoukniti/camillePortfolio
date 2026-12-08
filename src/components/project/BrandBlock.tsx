import styled from 'styled-components';
import type { Project } from '../../data/projects';
import { media, theme } from '../../styles/theme';
import { Reveal } from '../Reveal';

type Brand = NonNullable<Project['brand']>;

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  margin: 0 calc(-1 * ${theme.gutter});

  ${media.md} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Swatches = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));

  ${media.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const Swatch = styled.div<{ $hex: string; $dark?: boolean; $mobileOrder: number }>`
  ${media.sm} {
    order: ${(p) => p.$mobileOrder};
  }

  display: flex;
  flex-direction: column;
  justify-content: space-between;
  aspect-ratio: 5 / 4;
  padding: clamp(16px, 2.4vw, 36px);
  background: ${(p) => p.$hex};
  color: ${(p) => (p.$dark ? '#fff' : theme.color.ink)};
  font-size: 15px;

  .code {
    font-family: ${theme.font.mono};
    font-size: 13px;
    line-height: 1.7;
    opacity: 0.8;
  }
`;

const Logo = styled.div<{ $bg: string }>`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 24px;
  padding: clamp(32px, 4vw, 64px);
  background: ${(p) => p.$bg};
  color: #fff;

  img {
    width: 100%;
    max-width: 360px;
  }

  p {
    font-family: ${theme.font.mono};
    font-size: 12px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    opacity: 0.7;
  }

  ${media.md} {
    min-height: 60vw;
  }
`;

const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

export function BrandBlock({ brand }: { brand: Brand }) {
  return (
    <Reveal>
      <Grid>
        <Swatches>
          {brand.swatches.map((s, i) => {
            const [r, g, b] = rgb(s.hex);
            return (
              <Swatch key={s.hex} $hex={s.hex} $dark={s.dark} $mobileOrder={s.mobileOrder ?? i}>
                <span>{s.name}</span>
                <span className="code">
                  {s.hex}
                  <br />R {r} · G {g} · B {b}
                </span>
              </Swatch>
            );
          })}
        </Swatches>
        <Logo $bg={brand.logoBg}>
          <img src={brand.logo} alt="Logo" loading="lazy" />
          <p>Logo · palette · direction artistique</p>
        </Logo>
      </Grid>
    </Reveal>
  );
}
