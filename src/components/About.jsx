import React from 'react';
import styled from 'styled-components';
import { FaDownload, FaAward, FaProjectDiagram, FaUserGraduate } from 'react-icons/fa';

const About = () => {
  const stats = [
    { icon: <FaUserGraduate />, number: 'B.Tech', label: 'Computer Science' },
    { icon: <FaProjectDiagram />, number: '4+', label: 'Projects Completed' },
    { icon: <FaAward />, number: 'ML/AI', label: 'Certified Intern' }
  ];

  return (
    <AboutSection id="about">
      <Container>
        <SectionTitle>About Me</SectionTitle>
        
        <Content>
          <LeftColumn>
            <ImageWrapper>
              <ProfileImage src="/photo/GG.png" alt="Gautam Kumar" />
            </ImageWrapper>
          </LeftColumn>

          <RightColumn>
            <SubTitle>I'm Gautam Kumar, a passionate Computer Science student</SubTitle>
            <Description>
              I'm a Computer Science student at Centurion University in Tech & Management, 
              passionate about blockchain, AI, and using technology to solve real problems. 
              With software development experience, I aim to create meaningful impact through 
              innovative tech solutions.
            </Description>
            <Description>
              My journey in tech is driven by curiosity and the desire to build solutions that matter. 
              I love working collaboratively on challenging problems and am constantly learning new 
              technologies to expand my skill set.
            </Description>

            <EducationSection>
              <EducationTitle>Education</EducationTitle>
              <EducationItem>
                <EducationYear>Expected 2027</EducationYear>
                <EducationDetail>Bachelor of Technology - Centurion University In Tech & Management</EducationDetail>
              </EducationItem>
              <EducationItem>
                <EducationYear>2023</EducationYear>
                <EducationDetail>Higher Secondary - INTER SCIENCE COLLEGE, HAZARIBAGH</EducationDetail>
              </EducationItem>
              <EducationItem>
                <EducationYear>2021</EducationYear>
                <EducationDetail>Matriculation - ST.ANN'S SCHOOL, KAITHA, RAMGARH</EducationDetail>
              </EducationItem>
            </EducationSection>

            <StatsGrid>
              {stats.map((stat, index) => (
                <StatCard key={index}>
                  <StatIcon>{stat.icon}</StatIcon>
                  <StatNumber>{stat.number}</StatNumber>
                  <StatLabel>{stat.label}</StatLabel>
                </StatCard>
              ))}
            </StatsGrid>

            <DownloadButton href="/resume.pdf" download>
              <FaDownload /> Download Resume
            </DownloadButton>
          </RightColumn>
        </Content>
      </Container>
    </AboutSection>
  );
};

// Styled Components
const AboutSection = styled.section`
  padding: 6rem 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
`;

const Container = styled.div`
  width: 100%;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 4rem;
  color: ${props => props.theme.text};
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 3px;
    background: ${props => props.theme.primary};
  }
`;

const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const LeftColumn = styled.div`
  display: flex;
  justify-content: center;
`;

const ImageWrapper = styled.div`
  width: 100%;
  max-width: 400px;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 10px 30px ${props => props.theme.shadow};
`;

const ProfileImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

const RightColumn = styled.div``;

const SubTitle = styled.h3`
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  color: ${props => props.theme.primary};
`;

const Description = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  color: ${props => props.theme.textSecondary};
  margin-bottom: 1.5rem;
`;

const EducationSection = styled.div`
  margin: 2rem 0;
  padding: 1.5rem;
  background: ${props => props.theme.cardBg};
  border-radius: 10px;
`;

const EducationTitle = styled.h4`
  font-size: 1.3rem;
  color: ${props => props.theme.primary};
  margin-bottom: 1rem;
`;

const EducationItem = styled.div`
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid ${props => props.theme.border};
  
  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
`;

const EducationYear = styled.span`
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: ${props => props.theme.primary}20;
  color: ${props => props.theme.primary};
  border-radius: 15px;
  font-size: 0.85rem;
  margin-bottom: 0.5rem;
`;

const EducationDetail = styled.p`
  color: ${props => props.theme.text};
  font-weight: 500;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin: 3rem 0;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const StatCard = styled.div`
  text-align: center;
  padding: 1.5rem;
  background: ${props => props.theme.cardBg};
  border-radius: 10px;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const StatIcon = styled.div`
  font-size: 2rem;
  color: ${props => props.theme.primary};
  margin-bottom: 1rem;
`;

const StatNumber = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: ${props => props.theme.text};
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  color: ${props => props.theme.textSecondary};
  font-size: 0.9rem;
`;

const DownloadButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background: ${props => props.theme.primary};
  color: white;
  text-decoration: none;
  border-radius: 5px;
  font-weight: 600;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    background: ${props => props.theme.hover};
    transform: translateY(-2px);
    box-shadow: 0 5px 15px ${props => props.theme.primary}40;
  }
`;

export default About;