/* Composants de base de Camille's sketchbook : polices, filtre « trait tremblé », doodle SVG */
import styled, { createGlobalStyle } from 'styled-components';

export const SketchFonts = createGlobalStyle`
  @font-face {
    font-family: 'Grug';
    src: url('/fonts/grug/GrugCarnet-Regular.ttf') format('truetype');
    font-display: swap;
  }
  @font-face {
    font-family: 'Grug';
    src: url('/fonts/grug/GrugCarnet-Medium.ttf') format('truetype');
    font-weight: 700;
    font-display: swap;
  }
`;

/* Le trait tremblé : un bruit fractal décale légèrement chaque contour (même tremblement à chaque affichage) */
export function RoughDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <filter id="sk-rough" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves={2} seed={7} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={2.4} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

/* Un SVG dont le contenu est un tracé de l'app (chaînes statiques écrites ici, jamais une donnée externe) */
export function Doodle({ viewBox, paths, className, title }: { viewBox: string; paths: string; className?: string; title?: string }) {
  return (
    <svg
      className={className}
      viewBox={viewBox}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      dangerouslySetInnerHTML={{ __html: paths }}
    />
  );
}

/* Une consigne écrite pour la souris (« Survolez… ») ou pour le doigt (« Touchez… ») */
const Pointer = styled.span`
  .touch {
    display: none;
  }

  @media (hover: none) {
    .mouse {
      display: none;
    }

    .touch {
      display: inline;
    }
  }
`;

export function ByPointer({ mouse, touch }: { mouse: string; touch: string }) {
  return (
    <Pointer>
      <span className="mouse">{mouse}</span>
      <span className="touch">{touch}</span>
    </Pointer>
  );
}
