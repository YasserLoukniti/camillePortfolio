import { useReducedMotion } from 'framer-motion';
import { type CSSProperties, type PointerEvent, useEffect, useMemo, useRef, useState } from 'react';
import styled from 'styled-components';
import { media, theme } from '../../styles/theme';
import { Head, Pad, type StepProps, Visuals } from '../project/StepParts';
import { Reveal } from '../Reveal';
import { Doodle } from './primitives';
import { PAGES, pageImg } from './pages';
import { ARROW, contrast, edgeFor, glyphOf, handFill, inkFor, rulePath, SK, strokeIcon } from './sketch';

/*
 * « Une page, une couleur » : une page du carnet, en grand. Le dessin d'abord, sa fiche à côté.
 * Le fond prend la couleur du dessin ; l'encre et les traits sont calculés en direct avec
 * l'algorithme de l'app (même teinte, plus foncée ou plus claire, jusqu'au contraste voulu).
 * En bas de la fiche, discrets : le contraste obtenu et un petit navigateur.
 * Sans interaction, les dessins défilent seuls tant que la section est à l'écran.
 */

const T = '520ms cubic-bezier(.2,.8,.2,1)';

// La page : le fond du dessin, l'encre calculée, les traits plus doux
const Page = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: clamp(24px, 4vw, 64px);
  padding: clamp(20px, 3.4vw, 56px);
  border-radius: clamp(10px, 1.2vw, 16px);
  background: var(--f-bg);
  color: var(--f-ink);
  transition:
    background-color ${T},
    color ${T};

  ${media.md} {
    grid-template-columns: minmax(0, 1fr);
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

const Side = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: clamp(28px, 3vw, 48px);
  font-family: ${SK.mono};
`;

const Fiche = styled.div`
  display: grid;
  gap: clamp(18px, 2vw, 28px);

  h3 {
    font-family: ${SK.hand};
    font-size: clamp(2.2rem, 4.2vw, 4rem);
    font-weight: 700;
    line-height: 1;
    ${handFill};
  }

  .meta {
    margin-top: 12px;
    font-size: 14px;
  }

  .sec {
    display: grid;
    gap: 10px;
  }

  .h {
    font-size: 13px;
  }
`;

const Swatches = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  i {
    width: clamp(26px, 2.4vw, 34px);
    height: clamp(26px, 2.4vw, 34px);
    border-radius: 8px 10px 7px 9px;
    box-shadow: inset 0 0 0 2px var(--f-edge);
    transition: background-color ${T};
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
    padding: 6px 14px;
    font-size: 13.5px;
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
    font-size: 16px;
  }
`;

// Bas de la fiche : un trait tracé à la main, le contraste, le navigateur
const Foot = styled.div`
  display: grid;
  gap: 16px;

  .rule {
    width: 100%;
    height: 8px;
    fill: none;
    stroke: var(--f-edge);
    stroke-width: 2;
    stroke-linecap: round;
    transition: stroke ${T};
  }
`;

const Row = styled.div`
  display: flex;
  justify-content: flex-end;
`;

// Le contraste : un bloc de la fiche comme palette et mood, avec le ratio en grand
const A11y = styled.div`
  display: grid;
  gap: 10px;

  .ratio {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px 14px;
  }

  b {
    font-family: ${SK.hand};
    font-size: clamp(1.8rem, 2.6vw, 2.4rem);
    font-weight: 700;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    ${handFill};
  }

  .badge {
    position: relative;
    padding: 6px 14px;
    font-size: 13.5px;
  }

  .badge::before {
    content: '';
    position: absolute;
    inset: 0;
    border: 2px solid var(--f-edge);
    border-radius: ${SK.br};
    filter: url(#sk-rough);
    transition: border-color ${T};
  }

  .pair {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 13px;
  }

  .pair i {
    width: 16px;
    height: 16px;
    border-radius: 4px 5px 4px 5px;
    box-shadow: inset 0 0 0 1.5px var(--f-edge);
    transition: background-color ${T};
  }

  .dots {
    display: inline-flex;
    gap: 3px;
  }
`;

const Nav = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-variant-numeric: tabular-nums;

  button {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    cursor: pointer;
    border-radius: 50%;
    transition: transform 200ms ${SK.ease};
  }

  button:hover {
    transform: translateX(var(--nudge));
  }

  button:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }

  svg {
    width: 30px;
    ${strokeIcon};
    stroke-width: 2.6;
  }

  .next svg {
    transform: scaleX(-1);
  }

  .count {
    min-width: 5ch;
    text-align: center;
  }
`;

const pad2 = (n: number) => String(n).padStart(2, '0');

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
          <Page style={{ '--f-bg': page.bg, '--f-ink': colors.ink, '--f-edge': colors.edge } as CSSProperties}>
            <Art onPointerDown={down} onPointerUp={up} onPointerCancel={() => (swipe.current = null)}>
              {PAGES.map((p, k) => (
                <img key={p.key} src={pageImg(p.key)} alt={k === i ? p.title : ''} data-on={k === i} loading="lazy" decoding="async" />
              ))}
            </Art>

            <Side>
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
                <div className="sec">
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
                <A11y aria-live="polite">
                  <span className="h">contraste</span>
                  <div className="ratio">
                    <b>{colors.ratio.toFixed(1).replace('.', ',')}:1</b>
                    {level && <span className="badge">WCAG {level}</span>}
                  </div>
                  <span className="pair">
                    <span className="dots" aria-hidden="true">
                      <i style={{ background: colors.ink }} />
                      <i style={{ background: page.bg }} />
                    </span>
                    encre {colors.ink.toLowerCase()} sur fond {page.bg.toLowerCase()}
                  </span>
                </A11y>
              </Fiche>

              <Foot>
                <svg className="rule" viewBox="0 0 1000 10" preserveAspectRatio="none" aria-hidden="true">
                  <path d={rulePath(5)} />
                </svg>
                <Row>
                  <Nav role="group" aria-label="Changer de dessin">
                    <button type="button" className="prev" style={{ '--nudge': '-3px' } as CSSProperties} aria-label="Dessin précédent" onClick={() => go(-1)}>
                      <Doodle viewBox="6 8 38 32" paths={ARROW} />
                    </button>
                    <span className="count" aria-hidden="true">
                      {pad2(i + 1)} / {pad2(n)}
                    </span>
                    <button type="button" className="next" style={{ '--nudge': '3px' } as CSSProperties} aria-label="Dessin suivant" onClick={() => go(1)}>
                      <Doodle viewBox="6 8 38 32" paths={ARROW} />
                    </button>
                  </Nav>
                </Row>
              </Foot>
            </Side>
          </Page>
        </Reveal>
      </Visuals>
    </Pad>
  );
}
