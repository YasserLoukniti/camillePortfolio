import styled from 'styled-components';
import { profile } from '../data/profile';
import { media, theme } from '../styles/theme';

const Section = styled.footer`
  background: ${theme.color.paperDeep};
  color: ${theme.color.ink};
  border-top: 1px solid ${theme.color.line};
  padding: clamp(80px, 12vw, 180px) ${theme.gutter} 28px;
`;

const Big = styled.a`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  font-size: clamp(3.5rem, 13vw, 13rem);
  font-weight: 500;
  line-height: 0.9;
  letter-spacing: -0.055em;

  svg {
    flex: none;
    width: clamp(48px, 8vw, 120px);
    height: auto;
    transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  }

  &:hover svg {
    transform: translate(10px, -10px);
  }
`;

const Mail = styled.a`
  display: inline-block;
  margin-top: clamp(28px, 4vw, 56px);
  font-size: clamp(1.25rem, 2.4vw, 2.25rem);
  letter-spacing: -0.02em;
  color: #8a6a2f;
  border-bottom: 1px solid transparent;
  transition: border-color 0.3s;

  &:hover {
    border-color: currentColor;
  }
`;

const Bottom = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px 32px;
  margin-top: clamp(80px, 10vw, 160px);
  padding-top: 20px;
  border-top: 1px solid ${theme.color.line};
  font-family: ${theme.font.mono};
  font-size: 12px;
  letter-spacing: 0.04em;
  text-transform: uppercase;

  ${media.sm} {
    flex-direction: column;
  }
`;

export function ArrowUpRight() {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" aria-hidden="true">
      <path d="M14 50 50 14M22 14h28v28" />
    </svg>
  );
}

export function ContactFooter() {
  return (
    <Section id="contact">
      <Big href={`mailto:${profile.email}`}>
        Écrivez-moi
        <ArrowUpRight />
      </Big>
      <Mail href={`mailto:${profile.email}`}>{profile.email}</Mail>
      <Bottom>
        <a href={profile.linkedIn} target="_blank" rel="noreferrer">
          LinkedIn ↗
        </a>
        <span>{profile.location}</span>
        <span>© {new Date().getFullYear()} {profile.name}</span>
      </Bottom>
    </Section>
  );
}
