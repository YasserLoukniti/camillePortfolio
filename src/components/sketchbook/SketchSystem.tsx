import styled from 'styled-components';
import { media, theme } from '../../styles/theme';
import { Head, Pad, type StepProps, Visuals } from '../project/StepParts';
import { frenchSpacing } from '../project/text';
import { Reveal } from '../Reveal';
import { ScaleIn } from '../project/ScaleIn';
import { SK } from './sketch';

/*
 * « Du carnet au design system » : la capture du Storybook, le process en 4 étapes chiffrées,
 * les concepts mis en pratique et le lien vers la doc en ligne.
 */

const Wrap = styled.div`
  width: min(100%, 1240px);
  margin: 0 auto;
`;

// La capture est cliquable : elle ouvre le Storybook
const Capture = styled.a`
  display: block;
  overflow: hidden;
  border-radius: clamp(8px, 1vw, 14px);
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.12),
    0 40px 80px -40px rgba(0, 0, 0, 0.6);
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);

  img {
    display: block;
    width: 100%;
    height: auto;
  }

  &:hover {
    transform: translateY(-4px);
  }
`;

const Caption = styled.p`
  margin-top: 14px;
  font-family: ${theme.font.mono};
  font-size: 12px;
  letter-spacing: 0.04em;
  opacity: 0.6;
`;

// Le process : une étape, un chiffre, une ligne
const Steps = styled.ol`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(24px, 3vw, 48px);
  margin-top: clamp(48px, 6vw, 88px);
  list-style: none;

  li {
    padding-top: 16px;
    border-top: 1px solid color-mix(in srgb, currentColor 30%, transparent);
  }

  .k {
    font-family: ${theme.font.mono};
    font-size: 12px;
    letter-spacing: 0.04em;
    opacity: 0.7;
  }

  .v {
    margin-top: 14px;
    font-size: clamp(2.6rem, 5vw, 4.6rem);
    font-weight: 500;
    line-height: 1;
    letter-spacing: -0.05em;
  }

  .l {
    margin-top: 10px;
    max-width: 26ch;
    font-size: 15px;
    line-height: 1.4;
    opacity: 0.75;
  }

  ${media.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const Foot = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 32px clamp(32px, 5vw, 96px);
  align-items: end;
  margin-top: clamp(56px, 7vw, 104px);

  h3 {
    font-family: ${theme.font.mono};
    font-size: 12px;
    font-weight: 400;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    opacity: 0.6;
  }

  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 14px;
    list-style: none;
  }

  li {
    padding: 7px 14px;
    border: 1px solid color-mix(in srgb, currentColor 35%, transparent);
    border-radius: 999px;
    font-size: 14px;
    line-height: 1.3;
  }

  ${media.md} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Cta = styled.div`
  a {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 15px 24px;
    border-radius: 999px;
    background: ${SK.bg};
    color: ${SK.ink};
    font-family: ${theme.font.mono};
    font-size: 14px;
    letter-spacing: 0.02em;
    white-space: nowrap;
    transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  }

  a:hover {
    transform: translateY(-2px);
  }

  p {
    margin-top: 12px;
    font-family: ${theme.font.mono};
    font-size: 12px;
    letter-spacing: 0.04em;
    opacity: 0.6;
  }
`;

export function SketchSystem({ step, label, project }: StepProps) {
  const shot = step.shots[0];
  const link = step.link;

  return (
    <Pad $bg={project.colors.deep} $fg={SK.bg}>
      <Head label={label} step={step} />
      <Visuals>
        <Wrap>
          {shot && (
            <ScaleIn from={0.96}>
              <Capture
                href={link?.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ouvrir le Storybook du carnet (nouvel onglet)"
              >
                <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" width={2400} height={1213} />
              </Capture>
              {shot.caption && <Caption>{shot.caption}</Caption>}
            </ScaleIn>
          )}

          {step.stats && (
            <Steps>
              {step.stats.map((s, i) => (
                <li key={s.label}>
                  <Reveal delay={i * 0.06}>
                    <p className="k">
                      {String(i + 1).padStart(2, '0')}
                      {s.step && ` · ${s.step}`}
                    </p>
                    <p className="v">{s.value}</p>
                    <p className="l">{frenchSpacing(s.label)}</p>
                  </Reveal>
                </li>
              ))}
            </Steps>
          )}

          <Reveal>
            <Foot>
              {step.tags && (
                <div>
                  <h3>Concepts mis en pratique</h3>
                  <ul>
                    {step.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              )}
              {link && (
                <Cta>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                  <p>{new URL(link.href).host}</p>
                </Cta>
              )}
            </Foot>
          </Reveal>
        </Wrap>
      </Visuals>
    </Pad>
  );
}
