import React, { useState } from 'react';
import styled from 'styled-components';
import { FaGithub, FaEthereum, FaCode, FaTools, FaBrain } from 'react-icons/fa';
import { 
  SiSolidity, 
  SiTypescript, 
  SiMocha, 
  SiWeb3Dotjs,
  SiEthereum,
  SiJavascript
} from 'react-icons/si';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      title: 'Crypto Payment System (Hardhat 3 Beta)',
      description: 'A blockchain-based payment system built with Hardhat 3 Beta, featuring smart contracts for secure cryptocurrency transactions. Includes Foundry-compatible Solidity unit tests, TypeScript integration tests with Mocha & Ethers.js, and deployment configurations for Sepolia testnet.',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      technologies: [
        'Hardhat 3 Beta',
        'Solidity',
        'Ethers.js',
        'TypeScript',
        'Mocha',
        'Foundry',
        'Sepolia Testnet',
        'Smart Contracts'
      ],
      category: 'blockchain',
      date: '02/2026',
      githubLink: 'https://github.com/Gautam-37/crypto-payment-system',
      features: [
        'Foundry-compatible Solidity unit tests',
        'TypeScript integration tests with Mocha',
        'Ignition deployment module for Sepolia',
        'Local OP mainnet simulation support',
        'Secure payment processing with smart contracts'
      ]
    },
    {
      title: 'Email Spam Detection ML Model',
      description: 'Developed a machine learning model that can detect whether an email is spam or ham using advanced classification algorithms.',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      technologies: ['Python', 'Machine Learning', 'NLP', 'Scikit-learn'],
      category: 'ml',
      date: '05/31/2024',
      githubLink: 'https://github.com/Gautam-37/spam-detection'
    },
    {
      title: 'Bank Management System',
      description: 'UI-based Java application that monitors every transaction and updates it in the database in real-time.',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      technologies: ['Java', 'MySQL', 'Swing', 'JDBC'],
      category: 'desktop',
      date: '05/31/2024',
      githubLink: 'https://github.com/Gautam-37/bank-management'
    },
    {
      title: 'Real-Time Sign Language Detection',
      description: 'Using different libraries and datasets to detect and interpret sign language gestures in real-time.',
      image: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      technologies: ['Python', 'TensorFlow', 'OpenCV', 'MediaPipe'],
      category: 'ml',
      date: '05/31/2025',
      githubLink: 'https://github.com/Gautam-37/sign-language-detection'
    },
    {
      title: 'FitPro System',
      description: 'Fitness application for fitness lovers that monitors steps, exercises, and provides workout recommendations.',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      technologies: ['Python', 'Flask', 'React', 'MongoDB'],
      category: 'web',
      date: '05/31/2025',
      githubLink: 'https://github.com/Gautam-37/fitpro'
    }
  ];

  const filters = [
    { label: 'All', value: 'all' },
    { label: 'Blockchain', value: 'blockchain' },
    { label: 'Machine Learning', value: 'ml' },
    { label: 'Desktop Apps', value: 'desktop' },
    { label: 'Web Apps', value: 'web' }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  // Helper function to get icon for technology
  const getTechIcon = (tech) => {
    const techLower = tech.toLowerCase();
    
    if (techLower.includes('solidity')) return <SiSolidity />;
    if (techLower.includes('typescript')) return <SiTypescript />;
    if (techLower.includes('mocha')) return <SiMocha />;
    if (techLower.includes('ethers') || techLower.includes('ethereum')) return <FaEthereum />;
    if (techLower.includes('web3')) return <SiWeb3Dotjs />;
    if (techLower.includes('smart contract')) return <FaCode />;
    if (techLower.includes('hardhat')) return <FaTools />; // Using FaTools for Hardhat
    if (techLower.includes('foundry')) return <FaTools />; // Using FaTools for Foundry
    if (techLower.includes('python')) return <FaCode />;
    if (techLower.includes('javascript')) return <SiJavascript />;
    if (techLower.includes('react')) return <FaCode />;
    if (techLower.includes('machine learning')) return <FaBrain />;
    return null;
  };

  return (
    <ProjectsSection id="projects">
      <Container>
        <SectionTitle>My Projects</SectionTitle>
        <SectionSubtitle>Real-world solutions I've built</SectionSubtitle>
        
        <FilterContainer>
          {filters.map(f => (
            <FilterButton
              key={f.value}
              $active={filter === f.value}
              onClick={() => setFilter(f.value)}
            >
              {f.label}
            </FilterButton>
          ))}
        </FilterContainer>

        <ProjectsGrid>
          {filteredProjects.map((project, index) => (
            <ProjectCard key={index}>
              <ImageContainer>
                <ProjectImage src={project.image} alt={project.title} />
                <Overlay>
                  <OverlayLinks>
                    <IconLink href={project.githubLink} target="_blank" rel="noopener noreferrer">
                      <FaGithub />
                    </IconLink>
                  </OverlayLinks>
                </Overlay>
                <ProjectDate>{project.date}</ProjectDate>
              </ImageContainer>
              
              <ProjectInfo>
                <ProjectTitle>{project.title}</ProjectTitle>
                <ProjectDescription>{project.description}</ProjectDescription>
                
                {project.features && (
                  <FeaturesList>
                    <FeaturesTitle>✨ Key Features:</FeaturesTitle>
                    {project.features.map((feature, i) => (
                      <FeatureItem key={i}>{feature}</FeatureItem>
                    ))}
                  </FeaturesList>
                )}
                
                <Technologies>
                  {project.technologies.map((tech, i) => {
                    const icon = getTechIcon(tech);
                    return (
                      <TechTag key={i}>
                        {icon && <TechIcon>{icon}</TechIcon>}
                        {tech}
                      </TechTag>
                    );
                  })}
                </Technologies>
                
                <ProjectLinks>
                  <ProjectLink href={project.githubLink} target="_blank" rel="noopener noreferrer">
                    <FaGithub /> View Code
                  </ProjectLink>
                </ProjectLinks>
              </ProjectInfo>
            </ProjectCard>
          ))}
        </ProjectsGrid>
      </Container>
    </ProjectsSection>
  );
};

// Styled Components
const ProjectsSection = styled.section`
  padding: 6rem 0;
  min-height: 100vh;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 1rem;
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

const SectionSubtitle = styled.p`
  text-align: center;
  color: ${props => props.theme.textSecondary};
  margin-bottom: 3rem;
  font-size: 1.1rem;
`;

const FilterContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
`;

const FilterButton = styled.button`
  padding: 0.5rem 1.5rem;
  border: 2px solid ${props => props.$active ? props.theme.primary : props.theme.border};
  background: ${props => props.$active ? props.theme.primary : 'transparent'};
  color: ${props => props.$active ? 'white' : props.theme.text};
  border-radius: 25px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${props => props.theme.primary};
    transform: translateY(-2px);
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProjectCard = styled.div`
  background: ${props => props.theme.cardBg};
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px ${props => props.theme.shadow};
  transition: transform 0.3s ease;
  height: 100%;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-5px);
  }
`;

const ImageContainer = styled.div`
  position: relative;
  overflow: hidden;
  aspect-ratio: 16/9;
`;

const ProjectImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;

  ${ProjectCard}:hover & {
    transform: scale(1.1);
  }
`;

const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;

  ${ProjectCard}:hover & {
    opacity: 1;
  }
`;

const OverlayLinks = styled.div`
  display: flex;
  gap: 1.5rem;
`;

const IconLink = styled.a`
  color: white;
  font-size: 1.5rem;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.2);
    color: ${props => props.theme.primary};
  }
`;

const ProjectDate = styled.span`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: ${props => props.theme.primary};
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.8rem;
  z-index: 2;
`;

const ProjectInfo = styled.div`
  padding: 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const ProjectTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: ${props => props.theme.text};
`;

const ProjectDescription = styled.p`
  color: ${props => props.theme.textSecondary};
  line-height: 1.6;
  margin-bottom: 1rem;
  font-size: 0.95rem;
`;

const FeaturesList = styled.div`
  margin: 1rem 0;
  padding: 1rem;
  background: ${props => props.theme.background};
  border-radius: 8px;
  border-left: 3px solid ${props => props.theme.primary};
`;

const FeaturesTitle = styled.h4`
  font-size: 1rem;
  color: ${props => props.theme.primary};
  margin-bottom: 0.75rem;
  font-weight: 600;
`;

const FeatureItem = styled.li`
  color: ${props => props.theme.textSecondary};
  font-size: 0.9rem;
  line-height: 1.6;
  list-style: none;
  margin-bottom: 0.5rem;
  padding-left: 0.5rem;
  position: relative;

  &::before {
    content: "→";
    color: ${props => props.theme.primary};
    margin-right: 0.5rem;
  }
`;

const Technologies = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1rem 0;
`;

const TechTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.75rem;
  background: ${props => props.theme.background};
  color: ${props => props.theme.textSecondary};
  border-radius: 15px;
  font-size: 0.8rem;
  border: 1px solid ${props => props.theme.border};
  transition: all 0.3s ease;

  &:hover {
    border-color: ${props => props.theme.primary};
    transform: translateY(-2px);
  }
`;

const TechIcon = styled.span`
  display: inline-flex;
  align-items: center;
  color: ${props => props.theme.primary};
  font-size: 0.9rem;
`;

const ProjectLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: auto;
  padding-top: 1rem;
`;

const ProjectLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: ${props => props.theme.primary};
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  background: ${props => props.theme.background};

  &:hover {
    color: white;
    background: ${props => props.theme.primary};
    transform: translateY(-2px);
    box-shadow: 0 5px 15px ${props => props.theme.primary}40;
  }
`;

export default Projects;