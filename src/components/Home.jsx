import React from 'react';
import styled from 'styled-components';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaArrowDown } from 'react-icons/fa';

const Home = () => {
  return (
    <HomeSection id="home">
      <Container>
        <Content>
          <Greeting>Hello, I'm</Greeting>
          <Name>Gautam Kumar</Name>
          <Title>Computer Science Student | Blockchain & AI Enthusiast</Title>
          <Description>
            Passionate about blockchain, AI, and using technology to solve real problems. 
            I have software development experience and aim to create meaningful impact 
            through innovative tech solutions while working collaboratively toward bigger goals.
          </Description>
          
          <ButtonGroup>
            <PrimaryButton href="#contact">
              Hire Me
            </PrimaryButton>
            <SecondaryButton href="#projects">
              View Projects
            </SecondaryButton>
          </ButtonGroup>

          <SocialLinks>
            <SocialIcon href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </SocialIcon>
            <SocialIcon href="https://www.linkedin.com/in/gautam-kumar-242426328" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </SocialIcon>
            <SocialIcon href="https://twitter.com/yourhandle" target="_blank" rel="noopener noreferrer">
              <FaTwitter />
            </SocialIcon>
            <SocialIcon href="mailto:gautam.kumar@email.com">
              <FaEnvelope />
            </SocialIcon>
          </SocialLinks>
        </Content>

        <ScrollDown href="#about">
          <FaArrowDown />
          <span>Scroll Down</span>
        </ScrollDown>
      </Container>
    </HomeSection>
  );
};

// Styled Components
const HomeSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 6rem 0 4rem;
`;

const Container = styled.div`
  width: 100%;
  position: relative;
`;

const Content = styled.div`
  max-width: 800px;
`;

const Greeting = styled.span`
  display: block;
  font-size: 1.5rem;
  color: ${props => props.theme.primary};
  margin-bottom: 1rem;
  animation: fadeInUp 0.5s ease;

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const Name = styled.h1`
  font-size: 4rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: ${props => props.theme.text};
  animation: fadeInUp 0.5s ease 0.2s both;

  @media (max-width: 768px) {
    font-size: 3rem;
  }
`;

const Title = styled.h2`
  font-size: 2rem;
  font-weight: 500;
  color: ${props => props.theme.textSecondary};
  margin-bottom: 1.5rem;
  animation: fadeInUp 0.5s ease 0.4s both;
`;

const Description = styled.p`
  font-size: 1.2rem;
  line-height: 1.8;
  color: ${props => props.theme.textSecondary};
  margin-bottom: 2.5rem;
  max-width: 600px;
  animation: fadeInUp 0.5s ease 0.6s both;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;
  animation: fadeInUp 0.5s ease 0.8s both;

  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

const Button = styled.a`
  display: inline-block;
  padding: 1rem 2rem;
  border-radius: 5px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  text-align: center;
  cursor: pointer;
`;

const PrimaryButton = styled(Button)`
  background: ${props => props.theme.primary};
  color: white;

  &:hover {
    background: ${props => props.theme.hover};
    transform: translateY(-2px);
    box-shadow: 0 5px 15px ${props => props.theme.primary}40;
  }
`;

const SecondaryButton = styled(Button)`
  background: transparent;
  color: ${props => props.theme.primary};
  border: 2px solid ${props => props.theme.primary};

  &:hover {
    background: ${props => props.theme.primary};
    color: white;
    transform: translateY(-2px);
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1.5rem;
  animation: fadeInUp 0.5s ease 1s both;
`;

const SocialIcon = styled.a`
  color: ${props => props.theme.text};
  font-size: 1.8rem;
  transition: all 0.3s ease;

  &:hover {
    color: ${props => props.theme.primary};
    transform: translateY(-3px);
  }
`;

const ScrollDown = styled.a`
  position: absolute;
  bottom: -2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: ${props => props.theme.textSecondary};
  text-decoration: none;
  font-size: 0.9rem;
  animation: bounce 2s infinite;
  cursor: pointer;

  @keyframes bounce {
    0%, 20%, 50%, 80%, 100% {
      transform: translateX(-50%) translateY(0);
    }
    40% {
      transform: translateX(-50%) translateY(-10px);
    }
    60% {
      transform: translateX(-50%) translateY(-5px);
    }
  }

  svg {
    font-size: 1.5rem;
  }
`;

export default Home;