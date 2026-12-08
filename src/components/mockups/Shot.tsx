import styled from 'styled-components';
import type { Shot as ShotData } from '../../data/projects';
import { theme } from '../../styles/theme';

/* ---------- Laptop ---------- */

const Laptop = styled.div`
  width: 100%;
`;

const LaptopScreen = styled.div`
  background: #0e0e0e;
  padding: 1.6% 1.6% 2.2%;
  border-radius: clamp(10px, 1.4vw, 22px) clamp(10px, 1.4vw, 22px) 0 0;
  box-shadow: 0 0 0 1px #2a2a2a inset;
`;

const LaptopBase = styled.div`
  position: relative;
  width: 112%;
  margin-left: -6%;
  height: clamp(10px, 1.3vw, 20px);
  background: linear-gradient(180deg, #e9e9e9 0%, #cfcfcf 55%, #a9a9a9 100%);
  border-radius: 0 0 40% 40% / 0 0 100% 100%;
  box-shadow: 0 24px 40px -18px rgba(0, 0, 0, 0.45);

  &::after {
    content: '';
    position: absolute;
    left: 50%;
    top: 0;
    width: 14%;
    height: 42%;
    transform: translateX(-50%);
    background: #bdbdbd;
    border-radius: 0 0 8px 8px;
  }
`;

const Media = styled.div<{ $aspect: string }>`
  position: relative;
  aspect-ratio: ${(p) => p.$aspect};
  overflow: hidden;
  background: #fff;

  img,
  video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
  }
`;

/* ---------- Phone ---------- */

const Phone = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 9 / 19.2;
  background: #0b0b0b;
  border-radius: 15% / 7%;
  padding: 3.4%;
  box-shadow:
    0 0 0 1.5px #3a3a3a inset,
    0 40px 60px -30px rgba(0, 0, 0, 0.45);

  &::before {
    content: '';
    position: absolute;
    z-index: 2;
    top: 3.2%;
    left: 50%;
    width: 30%;
    height: 3.4%;
    transform: translateX(-50%);
    background: #0b0b0b;
    border-radius: 999px;
  }
`;

const PhoneScreen = styled.div`
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 12% / 5.6%;
  background: #fff;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
  }
`;

/* ---------- Card ---------- */

const Card = styled.div`
  overflow: hidden;
  border-radius: clamp(8px, 0.9vw, 14px);
  background: #fff;
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.06),
    0 30px 60px -30px rgba(0, 0, 0, 0.3);

  img {
    width: 100%;
    height: auto;
  }
`;

const Plain = styled.div`
  img {
    width: 100%;
    height: auto;
  }
`;

/* Contour gris clair discret : distingue une image à fond blanc du fond de la page */
const Outline = styled(Plain)`
  outline: 1px solid rgba(22, 21, 20, 0.055);
  outline-offset: -1px;

  img {
    display: block;
  }
`;

const Figure = styled.figure`
  width: 100%;
`;

const Caption = styled.figcaption`
  margin-top: 14px;
  font-family: ${theme.font.mono};
  font-size: 12px;
  letter-spacing: 0.02em;
  opacity: 0.65;
`;

function Visual({ shot, eager }: { shot: ShotData; eager?: boolean }) {
  if (shot.video) {
    return <video src={shot.src} aria-label={shot.alt} autoPlay muted loop playsInline preload="metadata" />;
  }
  return <img src={shot.src} alt={shot.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

export function Shot({ shot, eager, className }: { shot: ShotData; eager?: boolean; className?: string }) {
  const frame = shot.frame ?? 'none';
  let body;
  if (frame === 'laptop') {
    body = (
      <Laptop>
        <LaptopScreen>
          <Media $aspect={shot.aspect ?? '16 / 10'}>
            <Visual shot={shot} eager={eager} />
          </Media>
        </LaptopScreen>
        <LaptopBase />
      </Laptop>
    );
  } else if (frame === 'phone') {
    body = (
      <Phone>
        <PhoneScreen>
          <Visual shot={shot} eager={eager} />
        </PhoneScreen>
      </Phone>
    );
  } else if (frame === 'card') {
    body = (
      <Card>
        <Visual shot={shot} eager={eager} />
      </Card>
    );
  } else if (frame === 'outline') {
    body = (
      <Outline>
        <Visual shot={shot} eager={eager} />
      </Outline>
    );
  } else {
    body = (
      <Plain>
        <Visual shot={shot} eager={eager} />
      </Plain>
    );
  }

  return (
    <Figure className={className}>
      {body}
      {shot.caption && <Caption>{shot.caption}</Caption>}
    </Figure>
  );
}
