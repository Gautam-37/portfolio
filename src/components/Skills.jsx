import React from 'react';
import styled from 'styled-components';
import { 
  FaJava, 
  FaPython, 
  FaDatabase,
  FaCode,
  FaComments,
  FaUsers,
  FaLightbulb,
  FaPenFancy
} from 'react-icons/fa';
import { 
  SiC,
  SiHtml5, 
  SiCss3, 
  SiMysql,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiTypescript,
  SiGit,
  SiDocker,
  SiPostgresql,
  SiTensorflow,
  SiOpencv
} from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Java', icon: <FaJava />, level: 85 },
        { name: 'C', icon: <SiC />, level: 80 },
        { name: 'Python', icon: <FaPython />, level: 85 }
      ]
    },
    {
      title: 'Web Technologies',
      skills: [
        { name: 'HTML', icon: <SiHtml5 />, level: 85 },
        { name: 'CSS', icon: <SiCss3 />, level: 80 },
        { name: 'JavaScript', icon: <SiJavascript />, level: 75 }
      ]
    },
    {
      title: 'Database',
      skills: [
        { name: 'MySQL', icon: <SiMysql />, level: 75 },
        { name: 'MongoDB', icon: <SiMongodb />, level: 70 }
      ]
    },
    {
      title: 'Frameworks & Tools',
      skills: [
        { name: 'React', icon: <SiReact />, level: 70 },
        { name: 'Node.js', icon: <SiNodedotjs />, level: 65 },
        { name: 'Express', icon: <SiExpress />, level: 65 },
        { name: 'Git', icon: <SiGit />, level: 75 }
      ]
    },
    {
      title: 'Machine Learning',
      skills: [
        { name: 'TensorFlow', icon: <SiTensorflow />, level: 70 },
        { name: 'OpenCV', icon: <SiOpencv />, level: 65 },
        { name: 'Scikit-learn', icon: <FaCode />, level: 75 }
      ]
    },
    {
      title: 'Soft Skills',
      skills: [
        { name: 'Communication', icon: <FaComments />, level: 90 },
        { name: 'Problem-solving', icon: <FaCode />, level: 90 },
        { name: 'Adaptability', icon: <FaLightbulb />, level: 85 },
        { name: 'Writing', icon: <FaPenFancy />, level: 80 },
        { name: 'Teamwork', icon: <FaUsers />, level: 90 },
        { name: 'Innovation', icon: <FaLightbulb />, level: 85 }
      ]
    }
  ];

  return (
    <SkillsSection id="skills">
      <Container>
        <SectionTitle>My Skills</SectionTitle>
        <SectionSubtitle>Technologies and tools I work with</SectionSubtitle>
        
        <SkillsContainer>
          {skillCategories.map((category, index) => (
            <SkillCategory key={index}>
              <CategoryTitle>{category.title}</CategoryTitle>
              
              <SkillsList>
                {category.skills.map((skill, idx) => (
                  <SkillItem key={idx}>
                    <SkillInfo>
                      <SkillIcon>{skill.icon}</SkillIcon>
                      <SkillName>{skill.name}</SkillName>
                    </SkillInfo>
                    
                    <SkillBarContainer>
                      <SkillBar $level={skill.level} />
                      <SkillPercentage>{skill.level}%</SkillPercentage>
                    </SkillBarContainer>
                  </SkillItem>
                ))}
              </SkillsList>
            </SkillCategory>
          ))}
        </SkillsContainer>
      </Container>
    </SkillsSection>
  );
};

// Styled Components
const SkillsSection = styled.section`
  padding: 6rem 0;
  min-height: 100vh;
  background: ${props => props.theme.background};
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
  margin-bottom: 4rem;
  font-size: 1.1rem;
`;

const SkillsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const SkillCategory = styled.div`
  background: ${props => props.theme.cardBg};
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px ${props => props.theme.shadow};
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const CategoryTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 2rem;
  color: ${props => props.theme.primary};
  text-align: center;
  padding-bottom: 1rem;
  border-bottom: 2px solid ${props => props.theme.border};
`;

const SkillsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const SkillItem = styled.div`
  width: 100%;
`;

const SkillInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
`;

const SkillIcon = styled.span`
  font-size: 1.5rem;
  color: ${props => props.theme.primary};
  display: flex;
  align-items: center;
`;

const SkillName = styled.span`
  font-weight: 500;
  color: ${props => props.theme.text};
  font-size: 1rem;
`;

const SkillBarContainer = styled.div`
  position: relative;
  width: 100%;
  height: 8px;
  background: ${props => props.theme.border};
  border-radius: 4px;
  overflow: hidden;
`;

const SkillBar = styled.div`
  width: ${props => props.$level}%;
  height: 100%;
  background: linear-gradient(90deg, ${props => props.theme.primary}, ${props => props.theme.secondary});
  border-radius: 4px;
  transition: width 1s ease-in-out;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 4px;
    height: 100%;
    background: white;
    opacity: 0.3;
  }
`;

const SkillPercentage = styled.span`
  position: absolute;
  right: 0;
  top: -20px;
  font-size: 0.8rem;
  color: ${props => props.theme.textSecondary};
  font-weight: 500;
`;

export default Skills;