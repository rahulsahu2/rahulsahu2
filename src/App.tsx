import { useState } from 'react';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ScrollProgress } from './components/common/ScrollProgress';
import { Toast } from './components/common/Toast';
import { ProjectDetailModal } from './components/modals/ProjectDetailModal';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { SkillsSection } from './sections/SkillsSection';
import { ThingsIBuildSection } from './sections/ThingsIBuildSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { GitHubActivitySection } from './sections/GitHubActivitySection';
import { BuildLogSection } from './sections/BuildLogSection';
import { MentorshipSection } from './sections/MentorshipSection';
import { SocialWorkSection } from './sections/SocialWorkSection';
import { ArticlesSection } from './sections/ArticlesSection';
import { ContactSection } from './sections/ContactSection';
import { ProjectItem } from './types/portfolio';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string>('');
  const [toastVisible, setToastVisible] = useState<boolean>(false);

  const showToast = (message: string) => {
    setToastMessage(message);
    setToastVisible(true);
  };

  return (
    <div className="min-h-screen bg-background text-zinc-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Scroll Progress Bar */}
      <ScrollProgress />

      {/* Navigation Header */}
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <HeroSection onShowToast={showToast} />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ThingsIBuildSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <GitHubActivitySection />
        <BuildLogSection />
        <MentorshipSection />
        <SocialWorkSection />
        <ArticlesSection />
        <ContactSection onShowToast={showToast} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Project Case Study Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Global Action Toast */}
      <Toast
        message={toastMessage}
        isVisible={toastVisible}
        onClose={() => setToastVisible(false)}
      />
    </div>
  );
}

export default App;
