import { createGlobalStyle } from 'styled-components';
import { theme } from './theme';

export const GlobalStyles = createGlobalStyle`
  *, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    /* Conteneur de scroll de framer-motion : doit être positionné pour mesurer les offsets */
    position: relative;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
  }

  body {
    font-family: ${theme.font.sans};
    font-size: 16px;
    line-height: 1.5;
    background: ${theme.color.paper};
    color: ${theme.color.ink};
    overflow-x: clip;
  }

  img, video {
    display: block;
    max-width: 100%;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  ::selection {
    background: ${theme.color.accent};
    color: #fff;
  }

  :focus-visible {
    outline: 2px solid ${theme.color.accent};
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
    }
  }
`;
