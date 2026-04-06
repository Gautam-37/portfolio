import React from 'react';
import styled from 'styled-components';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaCertificate, FaDownload, FaExternalLinkAlt } from 'react-icons/fa';

const Experience = () => {
  const experiences = [
    {
      title: 'Web Development Intern',
      company: 'SkillCraft Technology',
      location: 'Remote',
      period: '08/01/2025 - 08/31/2025',
      description: 'Completed a web development internship with remarkable learning and growth. Was challenged, inspired, and grew personally and professionally in a supportive and enriching environment.',
      technologies: ['Web Development', 'HTML', 'CSS', 'JavaScript', 'React', 'Frontend Development'],
      achievements: [
        'Successfully completed 1-month intensive internship program',
        'Worked on challenging web development projects',
        'Grew personally and professionally in supportive environment'
      ],
      certificate: {
        title: 'Web Development Internship Certificate',
        issuer: 'SkillCraft Technology',
        date: 'August 2025',
        id: 'SKILLCRAFT-WD-2025-08',
        file: '/certificates/WhatsApp Image 2026-02-28 at 14.03.50.jpeg'
      }
    },
    {
      title: 'Web Development Intern',
      company: 'InternPe',
      location: 'Remote',
      period: '09/15/2025 - 10/12/2025',
      description: 'Completed a web development internship gaining practical knowledge and sharpening skills in web technologies. Worked on meaningful projects and contributed to the company\'s efforts in an excellent learning environment.',
      technologies: ['Web Development', 'HTML', 'CSS', 'JavaScript', 'React', 'Frontend Development'],
      achievements: [
        'Successfully completed 4-week intensive internship program',
        'Worked on real-world web development projects',
        'Gained hands-on experience with modern web technologies'
      ],
      certificate: {
        title: 'Web Development Internship Certificate',
        issuer: 'InternPe',
        date: 'October 2025',
        id: 'INTERNPE-WD-2025-1012',
        file: '/certificates/Screenshot 2026-02-28 140606.png'
      }
    },
    {
      title: 'AI & ML Intern',
      company: 'ARDENT',
      location: 'Remote',
      period: '05/2025 - 06/2025',
      description: 'Worked on machine learning projects and gained hands-on experience in AI technologies and their practical applications.',
      technologies: ['Python', 'Machine Learning', 'Data Analysis', 'AI Models'],
      achievements: [
        'Developed machine learning models for real-world applications',
        'Gained practical experience in AI technologies',
        'Worked on data analysis and model optimization'
      ],
      certificates: [
        {
          title: 'AI & ML Internship Certificate - Page 1',
          file: '/certificates/Screenshot 2026-02-28 133808.png'
        },
        {
          title: 'AI & ML Internship Certificate - Page 2',
          file: '/certificates/Screenshot 2026-02-28 133839.png'
        }
      ],
      certificateDetails: {
        issuer: 'ARDENT',
        date: 'June 2025',
        id: 'ARDENT-AI-2025-001'
      }
    }
  ];

  return (
    <ExperienceSection id="experience">
      <Container>
        <SectionTitle>Experience</SectionTitle>
        <SectionSubtitle>My professional journey and internships</SectionSubtitle>
        
        <Timeline>
          {experiences.map((exp, index) => (
            <TimelineItem key={index}>
              <TimelineIcon>
                <FaBriefcase />
              </TimelineIcon>
              
              <TimelineContent>
                <TimelineHeader>
                  <TimelineTitle>{exp.title}</TimelineTitle>
                  <TimelineCompany>{exp.company}</TimelineCompany>
                </TimelineHeader>
                
                <TimelineMeta>
                  <MetaItem>
                    <FaCalendarAlt /> {exp.period}
                  </MetaItem>
                  <MetaItem>
                    <FaMapMarkerAlt /> {exp.location}
                  </MetaItem>
                </TimelineMeta>
                
                <TimelineDescription>
                  {exp.description}
                </TimelineDescription>

                {/* Achievements Section */}
                {exp.achievements && (
                  <AchievementsList>
                    <AchievementsTitle>✨ Key Achievements:</AchievementsTitle>
                    {exp.achievements.map((achievement, i) => (
                      <AchievementItem key={i}>{achievement}</AchievementItem>
                    ))}
                  </AchievementsList>
                )}
                
                <TechStack>
                  {exp.technologies.map((tech, i) => (
                    <TechTag key={i}>{tech}</TechTag>
                  ))}
                </TechStack>

                {/* Certificate Box for companies with single certificate */}
                {(exp.company === 'SkillCraft Technology' || exp.company === 'InternPe') && exp.certificate && (
                  <CertificateBox>
                    <CertificateHeader>
                      <FaCertificate />
                      <CertificateTitle>Internship Certificate</CertificateTitle>
                    </CertificateHeader>
                    
                    <CertificateDetails>
                      <DetailItem>
                        <strong>Issuer:</strong> {exp.certificate.issuer}
                      </DetailItem>
                      <DetailItem>
                        <strong>Date:</strong> {exp.certificate.date}
                      </DetailItem>
                      <DetailItem>
                        <strong>ID:</strong> {exp.certificate.id}
                      </DetailItem>
                    </CertificateDetails>

                    <CertificateActions>
                      <CertificateButton 
                        href={exp.certificate.file} 
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaExternalLinkAlt /> View Certificate
                      </CertificateButton>
                      
                      <DownloadButton 
                        href={exp.certificate.file} 
                        download={`${exp.company.toLowerCase().replace(/\s+/g, '-')}-certificate.jpg`}
                      >
                        <FaDownload /> Download Certificate
                      </DownloadButton>
                    </CertificateActions>
                  </CertificateBox>
                )}

                {/* ARDENT Certificate Box (Multi-page) */}
                {exp.company === 'ARDENT' && exp.certificates && (
                  <CertificateBox>
                    <CertificateHeader>
                      <FaCertificate />
                      <CertificateTitle>Internship Certificate</CertificateTitle>
                    </CertificateHeader>
                    
                    <CertificateDetails>
                      <DetailItem>
                        <strong>Issuer:</strong> {exp.certificateDetails.issuer}
                      </DetailItem>
                      <DetailItem>
                        <strong>Date:</strong> {exp.certificateDetails.date}
                      </DetailItem>
                      <DetailItem>
                        <strong>ID:</strong> {exp.certificateDetails.id}
                      </DetailItem>
                    </CertificateDetails>

                    <CertificateActions>
                      {exp.certificates.map((cert, idx) => (
                        <React.Fragment key={idx}>
                          <CertificateButton 
                            href={cert.file} 
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <FaExternalLinkAlt /> View Page {idx + 1}
                          </CertificateButton>
                          
                          <DownloadButton 
                            href={cert.file} 
                            download={`ardent-certificate-page-${idx + 1}.png`}
                          >
                            <FaDownload /> Download Page {idx + 1}
                          </DownloadButton>
                        </React.Fragment>
                      ))}
                    </CertificateActions>
                  </CertificateBox>
                )}
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>

        {/* LinkedIn Posts Gallery */}
        <LinkedInGallery>
          <GalleryTitle>My Internship Announcements</GalleryTitle>
          <GalleryGrid>
            <LinkedInCard>
              <CardIcon>“</CardIcon>
              <CardContent>
                I'm thrilled to share a major milestone: I've officially completed my Web Development internship at SkillCraft Technology! This experience has been a remarkable journey of learning and growth. I've been challenged, inspired, and have grown so much both personally and professionally.
              </CardContent>
              <CardFooter>
                <strong>SkillCraft Technology</strong>
                <span>Aug 2025</span>
              </CardFooter>
            </LinkedInCard>

            <LinkedInCard>
              <CardIcon>“</CardIcon>
              <CardContent>
                I'm thrilled to announce that I've successfully completed my internship in Web Development at InternPe! It was an incredibly valuable experience that allowed me to gain practical knowledge and sharpen my skills in the domain.
              </CardContent>
              <CardFooter>
                <strong>InternPe</strong>
                <span>Sep-Oct 2025</span>
              </CardFooter>
            </LinkedInCard>

            <LinkedInCard>
              <CardIcon>“</CardIcon>
              <CardContent>
                Completed my AI & ML Internship at ARDENT! Gained hands-on experience in machine learning projects and AI technologies. Grateful for the opportunity to work on meaningful projects.
              </CardContent>
              <CardFooter>
                <strong>ARDENT</strong>
                <span>May-Jun 2025</span>
              </CardFooter>
            </LinkedInCard>
          </GalleryGrid>
        </LinkedInGallery>
      </Container>
    </ExperienceSection>
  );
};

// Styled Components (keep all the existing styled components from before)
const ExperienceSection = styled.section`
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
  margin-bottom: 4rem;
  font-size: 1.1rem;
`;

const Timeline = styled.div`
  position: relative;
  max-width: 800px;
  margin: 0 auto;

  &::before {
    content: '';
    position: absolute;
    left: 20px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: ${props => props.theme.primary};

    @media (min-width: 768px) {
      left: 50%;
      transform: translateX(-50%);
    }
  }
`;

const TimelineItem = styled.div`
  position: relative;
  margin-bottom: 3rem;
  display: flex;
  align-items: flex-start;

  @media (min-width: 768px) {
    justify-content: ${props => props.index % 2 === 0 ? 'flex-start' : 'flex-end'};
  }
`;

const TimelineIcon = styled.div`
  position: absolute;
  left: 10px;
  width: 40px;
  height: 40px;
  background: ${props => props.theme.primary};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  z-index: 1;

  @media (min-width: 768px) {
    left: 50%;
    transform: translateX(-50%);
  }
`;

const TimelineContent = styled.div`
  width: calc(100% - 60px);
  margin-left: 60px;
  background: ${props => props.theme.cardBg};
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px ${props => props.theme.shadow};

  @media (min-width: 768px) {
    width: calc(50% - 40px);
    margin-left: 0;
    
    ${TimelineItem}:nth-child(odd) & {
      margin-right: auto;
    }
    
    ${TimelineItem}:nth-child(even) & {
      margin-left: auto;
    }
  }
`;

const TimelineHeader = styled.div`
  margin-bottom: 1rem;
`;

const TimelineTitle = styled.h3`
  font-size: 1.3rem;
  color: ${props => props.theme.primary};
  margin-bottom: 0.25rem;
`;

const TimelineCompany = styled.h4`
  font-size: 1.1rem;
  color: ${props => props.theme.text};
  font-weight: 500;
`;

const TimelineMeta = styled.div`
  display: flex;
  gap: 1.5rem;
  margin-bottom: 1rem;
  color: ${props => props.theme.textSecondary};
  font-size: 0.9rem;
  flex-wrap: wrap;
`;

const MetaItem = styled.span`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const TimelineDescription = styled.p`
  color: ${props => props.theme.textSecondary};
  line-height: 1.6;
  margin-bottom: 1rem;
`;

const AchievementsList = styled.div`
  margin: 1rem 0;
  padding: 1rem;
  background: ${props => props.theme.background};
  border-radius: 8px;
`;

const AchievementsTitle = styled.h4`
  font-size: 1rem;
  color: ${props => props.theme.primary};
  margin-bottom: 0.75rem;
`;

const AchievementItem = styled.li`
  color: ${props => props.theme.textSecondary};
  font-size: 0.95rem;
  line-height: 1.6;
  list-style: none;
  margin-bottom: 0.5rem;
  padding-left: 1.5rem;
  position: relative;

  &::before {
    content: "✓";
    color: ${props => props.theme.primary};
    position: absolute;
    left: 0;
    font-weight: bold;
  }
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1.5rem 0;
`;

const TechTag = styled.span`
  padding: 0.25rem 0.75rem;
  background: ${props => props.theme.background};
  color: ${props => props.theme.primary};
  border-radius: 15px;
  font-size: 0.8rem;
  border: 1px solid ${props => props.theme.primary};
`;

// Certificate Box Styles
const CertificateBox = styled.div`
  margin-top: 1.5rem;
  padding: 1.5rem;
  background: ${props => props.theme.background};
  border-radius: 10px;
  border-left: 4px solid ${props => props.theme.primary};
  box-shadow: 0 2px 8px ${props => props.theme.shadow};
`;

const CertificateHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  color: ${props => props.theme.primary};
  font-weight: 600;

  svg {
    font-size: 1.3rem;
  }
`;

const CertificateTitle = styled.span`
  font-size: 1.1rem;
`;

const CertificateDetails = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: ${props => props.theme.cardBg};
  border-radius: 8px;
`;

const DetailItem = styled.div`
  color: ${props => props.theme.text};
  font-size: 0.95rem;

  strong {
    color: ${props => props.theme.primary};
    margin-right: 0.5rem;
  }
`;

const CertificateActions = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const CertificateButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.2rem;
  background: ${props => props.theme.primary}10;
  color: ${props => props.theme.primary};
  border: 1px solid ${props => props.theme.primary};
  border-radius: 5px;
  font-size: 0.9rem;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.theme.primary};
    color: white;
    transform: translateY(-2px);
  }
`;

const DownloadButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.2rem;
  background: ${props => props.theme.primary};
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 0.9rem;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.theme.hover};
    transform: translateY(-2px);
    box-shadow: 0 4px 10px ${props => props.theme.primary}40;
  }
`;

// LinkedIn Gallery Styles
const LinkedInGallery = styled.div`
  margin-top: 4rem;
  padding: 2rem;
  background: ${props => props.theme.cardBg};
  border-radius: 10px;
  box-shadow: 0 5px 15px ${props => props.theme.shadow};
`;

const GalleryTitle = styled.h3`
  font-size: 1.5rem;
  text-align: center;
  margin-bottom: 2rem;
  color: ${props => props.theme.primary};
`;

const GalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
`;

const LinkedInCard = styled.div`
  background: ${props => props.theme.background};
  padding: 1.5rem;
  border-radius: 8px;
  position: relative;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const CardIcon = styled.span`
  font-size: 3rem;
  color: ${props => props.theme.primary};
  opacity: 0.2;
  position: absolute;
  top: -5px;
  left: 10px;
  font-family: serif;
`;

const CardContent = styled.p`
  color: ${props => props.theme.text};
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 1rem;
  font-style: italic;
  position: relative;
  z-index: 1;
`;

const CardFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: ${props => props.theme.textSecondary};
  font-size: 0.85rem;
  border-top: 1px solid ${props => props.theme.border};
  padding-top: 0.75rem;

  strong {
    color: ${props => props.theme.primary};
  }
`;

export default Experience;