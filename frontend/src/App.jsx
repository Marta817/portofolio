import { useEffect, useState } from 'react';
import { portfolioData } from './data/portfolioData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutEducation from './components/AboutEducation';
import InternshipSection from './components/InternshipSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsCertificates from './components/SkillsCertificates';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CertificateLightbox from './components/CertificateLightbox';

export default function App() {
  const [activeCertificate, setActiveCertificate] = useState(null);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('marta-portfolio-theme-v2') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('marta-portfolio-theme-v2', theme);
  }, [theme]);

  return (
    <>
      <Navbar
        profile={portfolioData.profile}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
      />

      <main>
        <Hero profile={portfolioData.profile} stats={portfolioData.stats} />
        <AboutEducation
          profile={portfolioData.profile}
          education={portfolioData.education}
        />
        <InternshipSection
          internships={portfolioData.internships}
          onPreviewCertificate={setActiveCertificate}
        />
        <ProjectsSection
          projects={portfolioData.projects}
          githubUrl={portfolioData.profile.github}
          githubLabel={portfolioData.profile.githubLabel}
        />
        <ExperienceSection
          experiences={portfolioData.experiences}
          certificates={portfolioData.certificates}
          onPreviewCertificate={setActiveCertificate}
        />
        <SkillsCertificates
          skills={portfolioData.skills}
          certificates={portfolioData.certificates}
          onPreviewCertificate={setActiveCertificate}
        />
        <ContactSection profile={portfolioData.profile} />
      </main>

      <Footer profile={portfolioData.profile} />

      <CertificateLightbox
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />
    </>
  );
}
