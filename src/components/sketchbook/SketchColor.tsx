import { useReducedMotion } from 'framer-motion';
import { type CSSProperties, useEffect, useMemo, useRef, useState } from 'react';
import styled from 'styled-components';
import { media, theme } from '../../styles/theme';
import { Head, Pad, type StepProps, Visuals } from '../project/StepParts';
import { Reveal } from '../Reveal';
import { PAGES, pageImg } from './pages';
import { contrast, edgeFor, glyphOf, handFill, inkFor, SK } from './sketch';

/*
 * « Une page, une couleur » : on choisit un dessin, la page prend sa couleur.
 * L'encre (texte) et les traits sont calculés en direct avec l'algorithme de l'app :
 * la même teinte que le fond, plus foncée ou plus claire, jusqu'au contraste voulu.
 * À droite, le résultat qui compte : le contraste obtenu et son niveau WCAG.
 * Sans interaction, les dessins défilent seuls tant que la section est à l'écran.
 */

const T = '520ms cubic-bezier(.2,.8,.2,1)';

// Deux colonnes : la page à gauche, l'accessibilité à droite
const Stage = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  gap: clamp(16px, 2vw, 28px);
  align-items: stretch;

  ${media.md} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

// La page : le fond du dessin, l'encre calculée, les traits plus doux
const Page = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1fr);
  gap: clamp(20px, 2.6vw, 40px);
  align-items: center;
  padding: clamp(20px, 2.6vw, 40px);
  border-radius: clamp(10px, 1.2vw, 16px);
  background: var(--f-bg);
  color: var(--f-ink);
  transition:
    background-color ${T},
    color ${T};

  /* Sur téléphone : le dessin en petit à côté de sa fiche, pour que le contraste se voie vite */
  ${media.sm} {
    grid-template-columns: minmax(0, 0.95fr) minmax(0, 1fr);
    gap: 16px;
    padding: 16px;
  }
`;

const Art = styled.div`
  position: relative;
  aspect-ratio: 1;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: ${SK.br};
    opacity: 0;
    transform: scale(0.985);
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
  gap: clamp(14px, 1.6vw, 22px);
  font-family: ${SK.mono};

  h3 {
    font-family: ${SK.hand};
    font-size: clamp(1.9rem, 3vw, 2.8rem);
    font-weight: 700;
    line-height: 1;
    ${handFill};
  }

  .meta {
    margin-top: 8px;
    font-size: 13px;
  }

  .sec {
    display: grid;
    gap: 8px;
  }

  .h {
    font-size: 12px;
    opacity: 0.85;
  }

  ${media.sm} {
    gap: 12px;

    h3 {
      font-size: 1.6rem;
    }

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

// Le panneau accessibilité : registre du portfolio (Geist, filets fins)
const Panel = styled.div`
  display: flex;
  flex-direction: column;
  gap: clamp(18px, 2vw, 26px);
  padding: clamp(20px, 2.4vw, 36px);
  border: 1px solid ${theme.color.line};
  border-radius: clamp(10px, 1.2vw, 16px);

  .lbl {
    font-family: ${theme.font.mono};
    font-size: 12px;
    letter-spacing: 0.04em;
    color: ${theme.color.inkSoft};
  }
`;

const Ratio = styled.div`
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 8px 16px;

  b {
    font-size: clamp(56px, 6vw, 96px);
    font-weight: 500;
    line-height: 0.85;
    letter-spacing: -0.04em;
    font-variant-numeric: tabular-nums;
  }

  .badge {
    margin-bottom: 4px;
    padding: 5px 10px;
    border-radius: 999px;
    background: ${theme.color.ink};
    color: #fff;
    font-family: ${theme.font.mono};
    font-size: 12px;
  }
`;

// Échelle de contraste 1 → 21, seuils AA (4,5) et AAA (7)
const Meter = styled.div`
  position: relative;
  height: 46px;
  font-family: ${theme.font.mono};
  font-size: 11px;
  color: ${theme.color.inkSoft};

  .track {
    position: absolute;
    left: 0;
    right: 0;
    top: 10px;
    height: 6px;
    border-radius: 999px;
    background: linear-gradient(90deg, #e8e4de 0 17.5%, #d8d3cb 17.5% 30%, ${theme.color.ink} 30%);
    opacity: 0.9;
  }

  .tick {
    position: absolute;
    top: 4px;
    width: 1px;
    height: 18px;
    background: ${theme.color.ink};
  }

  .tick span {
    position: absolute;
    top: 24px;
    left: 50%;
    transform: translateX(-50%);
    white-space: nowrap;
  }

  .dot {
    position: absolute;
    top: 3px;
    width: 20px;
    height: 20px;
    margin-left: -10px;
    border-radius: 50%;
    border: 3px solid #fff;
    box-shadow: 0 0 0 1px ${theme.color.line}, 0 2px 6px rgba(0, 0, 0, 0.18);
    transition:
      left ${T},
      background-color ${T};
  }
`;

const Pair = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  font-family: ${theme.font.mono};
  font-size: 12px;

  div {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  i {
    flex: none;
    width: 32px;
    height: 32px;
    border-radius: 8px;
    box-shadow: inset 0 0 0 1px ${theme.color.line};
    transition: background-color ${T};
  }

  .k {
    display: block;
    color: ${theme.color.inkSoft};
  }
`;

const Rail = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: auto;

  /* Sur téléphone : les huit dessins tiennent sur une ligne, sans défilement */
  ${media.sm} {
    display: grid;
    grid-template-columns: repeat(8, minmax(0, 1fr));
    gap: 6px;

    > button {
      width: 100%;
    }
  }
`;

const Thumb = styled.button<{ $on: boolean }>`
  flex: none;
  width: clamp(40px, 3.4vw, 50px);
  aspect-ratio: 1;
  padding: 0;
  border: 0;
  border-radius: 9px;
  background: none;
  cursor: pointer;
  outline-offset: 4px;
  box-shadow: ${(p) => (p.$on ? `0 0 0 2px #fff, 0 0 0 4px ${theme.color.ink}` : 'none')};
  opacity: ${(p) => (p.$on ? 1 : 0.55)};
  transition:
    opacity 250ms,
    box-shadow 250ms;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 9px;
  }

  &:hover {
    opacity: 1;
  }
`;

export function SketchColor({ step, label }: StepProps) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const page = PAGES[i];

  const colors = useMemo(() => {
    const ink = inkFor(page.bg);
    return { ink, edge: edgeFor(page.bg), ratio: contrast(page.bg, ink) };
  }, [page.bg]);

  // Défilement automatique : seulement à l'écran, jusqu'au premier clic
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !inView || reduce) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % PAGES.length), 2800);
    return () => window.clearInterval(t);
  }, [auto, inView, reduce]);

  const pick = (n: number) => {
    setAuto(false);
    setI(n);
  };

  const level = colors.ratio >= 7 ? 'AAA' : colors.ratio >= 4.5 ? 'AA' : '';
  const pos = (r: number) => `${((Math.min(r, 21) - 1) / 20) * 100}%`;

  return (
    <Pad $bg={theme.color.paper}>
      <Head label={label} step={step} />
      <Visuals ref={box}>
        <Reveal>
          <Stage>
            <Page style={{ '--f-bg': page.bg, '--f-ink': colors.ink, '--f-edge': colors.edge } as CSSProperties}>
              <Art>
                {PAGES.map((p, n) => (
                  <img key={p.key} src={pageImg(p.key)} alt={n === i ? p.title : ''} data-on={n === i} loading="lazy" decoding="async" />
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
                    {page.palette.map((c, n) => (
                      <i key={n} style={{ background: c }} />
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

            <Panel aria-live="polite">
              <span className="lbl">Contraste du texte</span>
              <Ratio>
                <b>{colors.ratio.toFixed(1).replace('.', ',')}:1</b>
                {level && <span className="badge">WCAG {level}</span>}
              </Ratio>
              <Meter aria-hidden="true">
                <div className="track" />
                <div className="tick" style={{ left: pos(4.5) }}>
                  <span>AA</span>
                </div>
                <div className="tick" style={{ left: pos(7) }}>
                  <span>AAA</span>
                </div>
                <div className="dot" style={{ left: pos(colors.ratio), background: colors.ink }} />
              </Meter>
              <Pair>
                <div>
                  <i style={{ background: page.bg }} />
                  <span>
                    <span className="k">fond</span>
                    {page.bg.toLowerCase()}
                  </span>
                </div>
                <div>
                  <i style={{ background: colors.ink }} />
                  <span>
                    <span className="k">encre calculée</span>
                    {colors.ink.toLowerCase()}
                  </span>
                </div>
              </Pair>
              <Rail role="group" aria-label="Choisir un dessin">
                {PAGES.map((p, n) => (
                  <Thumb key={p.key} type="button" $on={n === i} aria-pressed={n === i} aria-label={p.title} onClick={() => pick(n)}>
                    <img src={pageImg(p.key)} alt="" loading="lazy" decoding="async" />
                  </Thumb>
                ))}
              </Rail>
            </Panel>
          </Stage>
        </Reveal>
      </Visuals>
    </Pad>
  );
}
