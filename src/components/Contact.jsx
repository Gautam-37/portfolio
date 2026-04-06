import React, { useState } from 'react';
import styled from 'styled-components';
import { FaEnvelope, FaLinkedin, FaGithub, FaPaperPlane, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset status after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 2000);
  };

  const contactInfo = [
    { icon: <FaEnvelope />, label: 'Email', value: 'gautamkarprajapati@email.com', link: 'mailto:gautamkarprajapati@email.com' },
    { icon: <FaLinkedin />, label: 'LinkedIn', value: 'Gautam Kumar', link: 'https://www.linkedin.com/in/gautam-kumar-242426328' },
    { icon: <FaGithub />, label: 'GitHub', value: 'github.com/Gautam-37', link: 'https://github.com/Gautam-37' },
    { icon: <FaPhone />, label: 'Phone', value: '+91 8851112144', link: 'tel:+91 8851112144' },
    { icon: <FaMapMarkerAlt />, label: 'Location', value: 'Ramgarh, Jharkhand, India', link: '#' }
  ];

  return (
    <ContactSection id="contact">
      <Container>
        <SectionTitle>Get In Touch</SectionTitle>
        <SectionSubtitle>Let's work together on your next project</SectionSubtitle>
        
        <ContactContainer>
          <ContactInfo>
            <InfoTitle>Let's Connect!</InfoTitle>
            <InfoDescription>
              I'm always interested in hearing about new opportunities, 
              collaborations, or just having a chat about tech. Feel free 
              to reach out through any of these channels.
            </InfoDescription>

            <InfoList>
              {contactInfo.map((info, index) => (
                <InfoItem key={index}>
                  <InfoIcon>{info.icon}</InfoIcon>
                  <InfoContent>
                    <InfoLabel>{info.label}</InfoLabel>
                    <InfoValue href={info.link} target="_blank" rel="noopener noreferrer">
                      {info.value}
                    </InfoValue>
                  </InfoContent>
                </InfoItem>
              ))}
            </InfoList>
          </ContactInfo>

          <ContactForm onSubmit={handleSubmit}>
            <FormGroup>
              <Label htmlFor="name">Your Name</Label>
              <Input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
              />
            </FormGroup>

            <FormGroup>
              <Label htmlFor="email">Your Email</Label>
              <Input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
              />
            </FormGroup>

            <FormGroup>
              <Label htmlFor="subject">Subject</Label>
              <Input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Project Inquiry"
              />
            </FormGroup>

            <FormGroup>
              <Label htmlFor="message">Message</Label>
              <TextArea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell me about your project..."
                rows="5"
              />
            </FormGroup>

            <SubmitButton type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : (
                <>
                  Send Message <FaPaperPlane />
                </>
              )}
            </SubmitButton>

            {submitStatus === 'success' && (
              <SuccessMessage>
                Message sent successfully! I'll get back to you soon.
              </SuccessMessage>
            )}
          </ContactForm>
        </ContactContainer>
      </Container>
    </ContactSection>
  );
};

// Styled Components
const ContactSection = styled.section`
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

const ContactContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 4rem;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const ContactInfo = styled.div`
  background: ${props => props.theme.cardBg};
  padding: 3rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px ${props => props.theme.shadow};
`;

const InfoTitle = styled.h3`
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  color: ${props => props.theme.primary};
`;

const InfoDescription = styled.p`
  color: ${props => props.theme.textSecondary};
  line-height: 1.8;
  margin-bottom: 2.5rem;
`;

const InfoList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const InfoItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.5rem;
  border-radius: 8px;
  transition: background 0.3s ease;

  &:hover {
    background: ${props => props.theme.background};
  }
`;

const InfoIcon = styled.div`
  width: 50px;
  height: 50px;
  background: ${props => props.theme.background};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props.theme.primary};
  font-size: 1.2rem;
  transition: all 0.3s ease;

  ${InfoItem}:hover & {
    background: ${props => props.theme.primary};
    color: white;
    transform: scale(1.1);
  }
`;

const InfoContent = styled.div`
  flex: 1;
`;

const InfoLabel = styled.div`
  font-size: 0.9rem;
  color: ${props => props.theme.textSecondary};
  margin-bottom: 0.25rem;
`;

const InfoValue = styled.a`
  font-size: 1.1rem;
  color: ${props => props.theme.text};
  text-decoration: none;
  transition: color 0.3s ease;
  word-break: break-word;

  &:hover {
    color: ${props => props.theme.primary};
  }
`;

const ContactForm = styled.form`
  background: ${props => props.theme.cardBg};
  padding: 3rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px ${props => props.theme.shadow};
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  color: ${props => props.theme.text};
  font-weight: 500;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid ${props => props.theme.border};
  border-radius: 5px;
  background: ${props => props.theme.background};
  color: ${props => props.theme.text};
  font-size: 1rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.primary};
    box-shadow: 0 0 0 3px ${props => props.theme.primary}20;
  }

  &::placeholder {
    color: ${props => props.theme.textSecondary};
    opacity: 0.5;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid ${props => props.theme.border};
  border-radius: 5px;
  background: ${props => props.theme.background};
  color: ${props => props.theme.text};
  font-size: 1rem;
  resize: vertical;
  min-height: 120px;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.primary};
    box-shadow: 0 0 0 3px ${props => props.theme.primary}20;
  }

  &::placeholder {
    color: ${props => props.theme.textSecondary};
    opacity: 0.5;
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 1rem;
  background: ${props => props.theme.primary};
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.3s ease;

  &:hover:not(:disabled) {
    background: ${props => props.theme.hover};
    transform: translateY(-2px);
    box-shadow: 0 5px 15px ${props => props.theme.primary}40;
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  svg {
    font-size: 1.1rem;
    transition: transform 0.3s ease;
  }

  &:hover:not(:disabled) svg {
    transform: translateX(5px);
  }
`;

const SuccessMessage = styled.div`
  margin-top: 1rem;
  padding: 1rem;
  background: #00b894;
  color: white;
  border-radius: 5px;
  text-align: center;
  animation: slideIn 0.3s ease;

  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

export default Contact;