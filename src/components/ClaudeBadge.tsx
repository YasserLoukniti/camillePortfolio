import styled from 'styled-components';

/* Mention « Codé avec Claude Code » : la petite étincelle + le nom de l'outil.
   Aucun style propre : elle reprend la police, la taille et la couleur du texte autour. */

const RAYS = [0, 31, 58, 92, 118, 151, 179, 209, 238, 268, 299, 328];

export function ClaudeMark({ size = '1em' }: { size?: number | string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
        {RAYS.map((a, i) => {
          const r = i % 3 === 1 ? 9.2 : 10.6;
          const rad = (a * Math.PI) / 180;
          return (
            <line
              key={a}
              x1={12 + Math.cos(rad) * 2.2}
              y1={12 + Math.sin(rad) * 2.2}
              x2={(12 + Math.cos(rad) * r).toFixed(2)}
              y2={(12 + Math.sin(rad) * r).toFixed(2)}
            />
          );
        })}
      </g>
    </svg>
  );
}

const Mention = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.45em;
  white-space: nowrap;

  svg {
    flex: none;
    width: 0.95em;
    height: 0.95em;
  }
`;

export function ClaudeBadge({ className }: { className?: string }) {
  return (
    <Mention className={className}>
      <ClaudeMark />
      Codé avec Claude Code
    </Mention>
  );
}
