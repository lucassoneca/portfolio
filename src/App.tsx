import React from 'react';
import { I18nProvider } from './core/i18n';
import { ThemeProvider } from './core/theme/ThemeContext';
import { Navbar } from './shared/components/Navbar';
import { Footer } from './shared/components/Footer';
import { HeroSection } from './features/hero/HeroSection';
import { AboutSection } from './features/about/AboutSection';
import { ProjectsSection } from './features/projects/ProjectsSection';
import { ExperienceTimeline } from './features/experience/ExperienceTimeline';
import { SkillsMatrix } from './features/skills/SkillsMatrix';
import { ContactSection } from './features/contact/ContactSection';

const MainLayout: React.FC = () => (
  <div className="app-container">
    <Navbar />
    <main className="content-wrapper">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ExperienceTimeline />
      <SkillsMatrix />
      <ContactSection />
    </main>
    <Footer />
  </div>
);

export function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <MainLayout />
      </I18nProvider>
    </ThemeProvider>
  );
}

export default App;
