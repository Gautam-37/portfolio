import React, { useState, useEffect } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import GlobalStyles from './styles/GlobalStyles';

// Theme definitions
const lightTheme = {
  background: '#ffffff',
  text: '#2d3436',
  textSecondary: '#636e72',
  primary: '#2563eb',
  secondary: '#7c3aed',
  cardBg: '#f8fafc',
  border: '#e2e8f0',
  shadow: 'rgba(0, 0, 0, 0.1)',
  hover: '#3b82f6'
};

const darkTheme = {
  background: '#0f172a',
  text: '#f1f5f9',
  textSecondary: '#94a3b8',
  primary: '#3b82f6',
  secondary: '#8b5cf6',
  cardBg: '#1e293b',
  border: '#334155',
  shadow: 'rgba(0, 0, 0, 0.3)',
  hover: '#2563eb'
};

function App() {
  const [theme, setTheme] = useState('light');
  const [activeSection, setActiveSection] = useState('home');

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Handle scroll to update active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <ThemeProvider theme={theme === 'light' ? lightTheme : darkTheme}>
      <GlobalStyles />
      <AppContainer>
        <Navbar 
          activeSection={activeSection} 
          setActiveSection={setActiveSection} 
          toggleTheme={toggleTheme} 
          theme={theme} 
        />
        <Main>
          <Home />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </Main>
      </AppContainer>
    </ThemeProvider>
  );
}

// Styled Components
const AppContainer = styled.div`
  min-height: 100vh;
  background: ${props => props.theme.background};
  color: ${props => props.theme.text};
  transition: all 0.3s ease;
`;

const Main = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

export default App;