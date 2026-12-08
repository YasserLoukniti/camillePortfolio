import styled from 'styled-components';
import { profile } from '../../data/profile';
import { media, theme } from '../../styles/theme';
import { Reveal } from '../Reveal';

const Section = styled.section`
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100svh;
  background: ${theme.color.paper};

  ${media.md} {
    grid-template-columns: 1fr;
  }
`;

const Visual = styled.div`
  position: relative;
  display: flex;
  align-items: flex-end;
  padding: clamp(96px, 10vw, 160px) ${theme.gutter} clamp(40px, 5vw, 72px);
  background: url('/img/misc/gradient-warm.webp') center / cover no-repeat, #b12c25;
  color: #fff;

  p {
    max-width: 17ch;
    font-size: clamp(2rem, 3.6vw, 3.6rem);
    font-weight: 400;
    line-height: 1.04;
    letter-spacing: -0.04em;
  }

  ${media.md} {
    min-height: 80svh;
  }
`;

const Text = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: clamp(40px, 5vw, 72px);
  padding: clamp(96px, 10vw, 160px) ${theme.gutter} clamp(40px, 5vw, 72px);
`;

const Label = styled.p`
  font-family: ${theme.font.mono};
  font-size: 12px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${theme.color.inkSoft};
`;

const Statement = styled.p`
  max-width: 34ch;
  font-size: clamp(1.15rem, 1.6vw, 1.5rem);
  line-height: 1.35;
  letter-spacing: -0.015em;
`;

const List = styled.ol`
  list-style: none;
  border-top: 1px solid ${theme.color.line};

  li {
    display: grid;
    grid-template-columns: 64px 1fr 1.2fr;
    gap: 16px;
    padding: 14px 0;
    border-bottom: 1px solid ${theme.color.line};
    font-size: 15px;
  }

  .year {
    font-family: ${theme.font.mono};
    font-size: 13px;
    color: ${theme.color.inkSoft};
  }

  .role {
    color: ${theme.color.inkSoft};
  }

  ${media.sm} {
    li {
      grid-template-columns: 52px 1fr;
    }

    .role {
      grid-column: 2;
    }
  }
`;

const Extra = styled.dl`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  font-size: 14px;

  dt {
    margin-bottom: 6px;
    font-family: ${theme.font.mono};
    font-size: 12px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: ${theme.color.inkSoft};
  }

  ${media.sm} {
    grid-template-columns: 1fr;
  }
`;

export function About() {
  return (
    <Section id="a-propos">
      <Visual>
        <Reveal>
          <p>Designer produit, du premier insight au composant livré.</p>
        </Reveal>
      </Visual>
      <Text>
        <Reveal>
          <Label>À propos</Label>
          <Statement style={{ marginTop: 20 }}>{profile.statement}</Statement>
        </Reveal>
        <Reveal delay={0.1}>
          <List>
            {profile.resume.map((r) => (
              <li key={r.company}>
                <span className="year">{r.year}</span>
                <span>{r.company}</span>
                <span className="role">{r.role}</span>
              </li>
            ))}
          </List>
        </Reveal>
        <Reveal delay={0.15}>
          <Extra>
            <div>
              <dt>Formation</dt>
              <dd>{profile.education}</dd>
            </div>
            <div>
              <dt>Langues</dt>
              <dd>{profile.languages}</dd>
            </div>
          </Extra>
        </Reveal>
      </Text>
    </Section>
  );
}
