import { useReducedMotion } from 'framer-motion';
import { type CSSProperties, type PointerEvent, useEffect, useMemo, useRef, useState } from 'react';
import styled from 'styled-components';
import { media, theme } from '../../styles/theme';
import { Head, Pad, type StepProps, Visuals } from '../project/StepParts';
import { Reveal } from '../Reveal';
import { PAGES, pageImg } from './pages';
import { contrast, edgeFor, glyphOf, handFill, inkFor, SK } from './sketch';

/*
 * « Une page, une couleur » : une page du carnet, comme une capture de l'app.
 * Le fond prend la couleur du dessin ; l'encre et les traits sont calculés en direct avec
 * l'algorithme de l'app (même teinte, plus foncée ou plus claire, jusqu'au contraste voulu).
 * Sous la capture, dans le style du portfolio : les boutons pour changer de dessin
 * et le contraste obtenu. Sans interaction, les dessins défilent seuls tant que la section est à l'écran.
 */

const T = '520ms cubic-bezier(.2,.8,.2,1)';

const Wrap = styled.div`
  max-width: 980px;
  margin: 0 auto;
`;

// La capture : le fond du dessin, l'encre calculée, les traits plus doux
const Page = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(20px, 3vw, 44px);
  align-items: center;
  padding: clamp(18px, 2.6vw, 40px);
  border-radius: clamp(10px, 1.2vw, 16px);
  background: var(--f-bg);
  color: var(--f-ink);
  transition:
    background-color ${T},
    color ${T};

  ${media.sm} {
    grid-template-columns: minmax(0, 0.95fr) minmax(0, 1fr);
    gap: 16px;
    padding: 16px;
  }
`;

const Art = styled.div`
  position: relative;
  aspect-ratio: 1;
  touch-action: pan-y;
  user-select: none;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: ${SK.br};
    opacity: 0;
    transform: scale(0.985);
    pointer-events: none;
    transition:
      opacity 420ms ease,
      transform 520ms ${SK.ease};
  }

  img[data-on='true'] {
    opacity: 1;
    transform: none;
  }
`;

const Fiche = styled.div`
  display: grid;
  gap: clamp(14px, 1.8vw, 24px);
  font-family: ${SK.mono};

  h3 {
    font-family: ${SK.hand};
    font-size: clamp(1.7rem, 3.2vw, 3rem);
    font-weight: 700;
    line-height: 1;
    ${handFill};
  }

  .meta {
    margin-top: 10px;
    font-size: 13px;
  }

  .sec {
    display: grid;
    gap: 8px;
  }

  .h {
    font-size: 12px;
  }

  ${media.sm} {
    gap: 12px;

    .meta {
      margin-top: 6px;
      font-size: 11px;
    }

    .mood {
      display: none;
    }
  }
`;

const Swatches = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  i {
    width: 26px;
    height: 26px;
    border-radius: 8px 10px 7px 9px;
    box-shadow: inset 0 0 0 2px var(--f-edge);
    transition: background-color ${T};
  }

  ${media.sm} {
    gap: 5px;

    i {
      width: 18px;
      height: 18px;
      border-radius: 5px 7px 5px 6px;
    }
  }
`;

const Pills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  > span {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 5px 12px;
    font-size: 12.5px;
  }

  > span::before {
    content: '';
    position: absolute;
    inset: 0;
    border: 2px solid var(--f-edge);
    border-radius: ${SK.br};
    filter: url(#sk-rough);
    transition: border-color ${T};
  }

  .g {
    font-family: ${SK.hand};
    font-size: 15px;
  }
`;

// Sous la capture, dans le registre du portfolio : navigation à gauche, contraste à droite
const Bar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px 32px;
  margin-top: clamp(16px, 2vw, 24px);
`;

const Nav = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  button {
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    padding: 0;
    border: 1px solid ${theme.color.ink};
    border-radius: 50%;
    background: ${theme.color.paper};
    color: ${theme.color.ink};
    cursor: pointer;
    transition:
      background-color 200ms,
      color 200ms;
  }

  button:hover {
    background: ${theme.color.ink};
    color: ${theme.color.paper};
  }

  button:focus-visible {
    outline: 2px solid ${theme.color.ink};
    outline-offset: 3px;
  }

  svg {
    width: 18px;
    height: 18px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .what {
    display: grid;
    margin-left: 8px;
    line-height: 1.35;
  }

  .what b {
    font-weight: 500;
  }

  .what span {
    font-family: ${theme.font.mono};
    font-size: 12px;
    color: ${theme.color.inkSoft};
  }
`;

const Contrast = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;

  .dots {
    display: flex;
  }

  .dots i {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    box-shadow: 0 0 0 2px ${theme.color.paper}, inset 0 0 0 1px ${theme.color.line};
    transition: background-color ${T};
  }

  .dots i + i {
    margin-left: -10px;
  }

  .txt {
    display: grid;
    line-height: 1.35;
  }

  .val {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }

  .badge {
    padding: 3px 9px;
    border-radius: 999px;
    background: ${theme.color.ink};
    color: ${theme.color.paper};
    font-family: ${theme.font.mono};
    font-size: 11px;
    font-weight: 400;
  }

  .sub {
    font-family: ${theme.font.mono};
    font-size: 12px;
    color: ${theme.color.inkSoft};
  }
`;

const Arrow = ({ flip }: { flip?: boolean }) => (
  <svg viewBox="0 0 18 18" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
    <path d="M15 9H3M8 4 3 9l5 5" />
  </svg>
);

const pad2 = (k: number) => String(k).padStart(2, '0');

export function SketchColor({ step, label }: StepProps) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const swipe = useRef<number | null>(null);
  const reduce = useReducedMotion();
  const page = PAGES[i];
  const n = PAGES.length;

  const colors = useMemo(() => {
    const ink = inkFor(page.bg);
    return { ink, edge: edgeFor(page.bg), ratio: contrast(page.bg, ink) };
  }, [page.bg]);

  // Défilement automatique : seulement à l'écran, jusqu'au premier geste
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !inView || reduce) return;
    const t = window.setInterval(() => setI((k) => (k + 1) % n), 3600);
    return () => window.clearInterval(t);
  }, [auto, inView, reduce, n]);

  const go = (d: number) => {
    setAuto(false);
    setI((k) => (k + d + n) % n);
  };

  // Glisser le dessin pour passer au suivant (téléphone)
  const down = (e: PointerEvent) => {
    swipe.current = e.clientX;
  };
  const up = (e: PointerEvent) => {
    if (swipe.current === null) return;
    const dx = e.clientX - swipe.current;
    swipe.current = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  const level = colors.ratio >= 7 ? 'AAA' : colors.ratio >= 4.5 ? 'AA' : '';

  return (
    <Pad $bg={theme.color.paper}>
      <Head label={label} step={step} />
      <Visuals ref={box}>
        <Reveal>
          <Wrap>
            <Page style={{ '--f-bg': page.bg, '--f-ink': colors.ink, '--f-edge': colors.edge } as CSSProperties}>
              <Art onPointerDown={down} onPointerUp={up} onPointerCancel={() => (swipe.current = null)}>
                {PAGES.map((p, k) => (
                  <img key={p.key} src={pageImg(p.key)} alt={k === i ? p.title : ''} data-on={k === i} loading="lazy" decoding="async" />
                ))}
              </Art>
              <Fiche>
                <div>
                  <h3>{page.title.toLowerCase()}</h3>
                  <p className="meta">
                    {page.date} · {page.time}
                  </p>
                </div>
                <div className="sec">
                  <span className="h">palette</span>
                  <Swatches>
                    {page.palette.map((c, k) => (
                      <i key={k} style={{ background: c }} />
                    ))}
                  </Swatches>
                </div>
                <div className="sec mood">
                  <span className="h">mood</span>
                  <Pills>
                    {page.moods.map((m) => (
                      <span key={m}>
                        <span className="g" aria-hidden="true">
                          {glyphOf(m)}
                        </span>
                        {m}
                      </span>
                    ))}
                  </Pills>
                </div>
              </Fiche>
            </Page>

            <Bar>
              <Nav role="group" aria-label="Changer de dessin">
                <button type="button" aria-label="Dessin précédent" onClick={() => go(-1)}>
                  <Arrow />
                </button>
                <button type="button" aria-label="Dessin suivant" onClick={() => go(1)}>
                  <Arrow flip />
                </button>
                <span className="what" aria-live="polite">
                  <b>{page.title}</b>
                  <span>
                    dessin {pad2(i + 1)} / {pad2(n)}
                  </span>
                </span>
              </Nav>

              <Contrast>
                <span className="dots" aria-hidden="true">
                  <i style={{ background: page.bg }} />
                  <i style={{ background: colors.ink }} />
                </span>
                <span className="txt">
                  <span className="val">
                    Contraste {colors.ratio.toFixed(1).replace('.', ',')}:1
                    {level && <span className="badge">WCAG {level}</span>}
                  </span>
                  <span className="sub">
                    texte {colors.ink.toLowerCase()} calculé sur {page.bg.toLowerCase()}
                  </span>
                </span>
              </Contrast>
            </Bar>
          </Wrap>
        </Reveal>
      </Visuals>
    </Pad>
  );
}
