import styled from 'styled-components';
import type { Project, Step } from '../../data/projects';
import { theme } from '../../styles/theme';
import { Reveal } from '../Reveal';
import { frenchSpacing } from './text';

/* Pièces communes à toutes les sections d'étude de cas (mises en page standard et sur mesure) */

export interface StepProps {
  step: Step;
  label: string;
  project: Project;
  flip: boolean;
}

/* ---------- En-tête commun : petit label mono + la phrase en grand ---------- */

const Label = styled.p`
  font-family: ${theme.font.mono};
  font-size: 13px;
  letter-spacing: 0.04em;
  opacity: 0.7;
`;

const Sentence = styled.h2<{ $compact?: boolean }>`
  margin-top: clamp(14px, 1.6vw, 24px);
  max-width: 28ch;
  font-size: ${(p) => (p.$compact ? 'clamp(1.6rem, 2.5vw, 2.6rem)' : 'clamp(1.7rem, 3.4vw, 3.4rem)')};
  font-weight: 500;
  line-height: 1.06;
  letter-spacing: -0.035em;
  text-wrap: balance;
`;

export function Head({ label, step, compact }: { label: string; step: Step; compact?: boolean }) {
  return (
    <Reveal>
      <Label>
        {label} — {step.title}
      </Label>
      <Sentence $compact={compact}>{frenchSpacing(step.text)}</Sentence>
    </Reveal>
  );
}

export const Pad = styled.section<{ $bg: string; $fg?: string }>`
  background: ${(p) => p.$bg};
  color: ${(p) => p.$fg ?? theme.color.ink};
  padding: clamp(88px, 11vw, 176px) ${theme.gutter};
  overflow-x: clip;
`;

export const Visuals = styled.div`
  margin-top: clamp(48px, 6vw, 96px);
`;
