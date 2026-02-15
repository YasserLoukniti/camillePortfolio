import React from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { FiLinkedin, FiMail } from 'react-icons/fi';
import { theme } from '../styles/theme';
import { portfolioData } from '../data/portfolio';
import Button from '../components/ui/Button';

const gradientAnimation = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const floatAnimation = keyframes`
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(180deg); }
`;

const BackgroundGradient = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(
    circle at 30% 50%,
    rgba(139, 92, 246, 0.15) 0%,
    transparent 50%
  ),
  radial-gradient(
    circle at 70% 50%,
    rgba(251, 146, 60, 0.15) 0%,
    transparent 50%
  ),
  radial-gradient(
    circle at 50% 30%,
    rgba(255, 20, 147, 0.12) 0%,
    transparent 40%
  );
  pointer-events: none;
`;

const PageContainer = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background: ${theme.colors.black};
`;

const ParticlesContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
`;

const Particle = styled.div<{ delay: number; x: number; y: number }>`
  position: absolute;
  width: 3px;
  height: 3px;
  background: ${theme.colors.violet};
  border-radius: 50%;
  left: ${props => props.x}%;
  top: ${props => props.y}%;
  opacity: 0.3;
  animation: ${floatAnimation} ${props => 3 + props.delay}s ease-in-out infinite;
  animation-delay: ${props => props.delay}s;
  filter: blur(1px);
`;

const ContentContainer = styled.div`
  max-width: 700px;
  margin: 0 auto;
  padding: ${theme.spacing['8']} ${theme.spacing['6']};
  text-align: center;
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Name = styled(motion.h1)`
  font-size: clamp(2.5rem, 6vw, 5rem);
  font-weight: ${theme.fontWeights.bold};
  line-height: 1.2;
  margin-bottom: ${theme.spacing['6']};
  letter-spacing: -0.04em;
  background: linear-gradient(
    90deg,
    ${theme.colors.white} 0%,
    ${theme.colors.violet} 25%,
    ${theme.colors.orange} 50%,
    ${theme.colors.violet} 75%,
    ${theme.colors.white} 100%
  );
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: ${gradientAnimation} 4s linear infinite;
`;

const ClosedBadge = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing['2']};
  padding: ${theme.spacing['2']} ${theme.spacing['4']};
  background: rgba(251, 146, 60, 0.1);
  border: 1px solid rgba(251, 146, 60, 0.3);
  border-radius: ${theme.borderRadius.full};
  margin-bottom: ${theme.spacing['8']};
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.medium};
  color: ${theme.colors.orange};
`;

const Message = styled(motion.p)`
  font-size: clamp(${theme.fontSizes.lg}, 2.5vw, ${theme.fontSizes['2xl']});
  color: ${theme.colors.gray300};
  max-width: 550px;
  margin-bottom: ${theme.spacing['12']};
  line-height: ${theme.lineHeights.relaxed};
  font-weight: ${theme.fontWeights.regular};
`;

const ButtonGroup = styled(motion.div)`
  display: flex;
  gap: ${theme.spacing['3']};
  justify-content: center;
  flex-wrap: wrap;
`;

const Home: React.FC = () => {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 2,
  }));

  return (
    <PageContainer>
      <BackgroundGradient />

      <ParticlesContainer>
        {particles.map(particle => (
          <Particle
            key={particle.id}
            x={particle.x}
            y={particle.y}
            delay={particle.delay}
          />
        ))}
      </ParticlesContainer>

      <ContentContainer>
        <Name
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {portfolioData.personal.fullName}
        </Name>

        <ClosedBadge
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Portfolio actuellement fermé
        </ClosedBadge>

        <Message
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Ce portfolio n'est plus disponible pour le moment.
          Si vous souhaitez plus d'informations, n'hésitez pas à me contacter.
        </Message>

        <ButtonGroup
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <Button
            variant="primary"
            size="lg"
            href={`mailto:${portfolioData.personal.email}`}
            icon={<FiMail />}
          >
            Me contacter
          </Button>
          <Button
            variant="outline"
            size="lg"
            href={portfolioData.personal.linkedIn}
            icon={<FiLinkedin />}
          >
            LinkedIn
          </Button>
        </ButtonGroup>
      </ContentContainer>
    </PageContainer>
  );
};

export default Home;
