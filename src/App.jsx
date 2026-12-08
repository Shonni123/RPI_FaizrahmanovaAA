import { useState } from 'react';
import Header from './components/Header/Navbar.jsx';
import Hero from './components/Hero/Hero.jsx';
import ProcessCards from './components/Features/FeatureCards.jsx';
import SectionStub from './components/Sections/SectionPlaceholder.jsx';
import ContactModal from './components/Modal/ContactModal.jsx';

export default function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="app">
      <Header
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        onOpenContact={() => setIsContactOpen(true)}
      />

      <main className="main-content">
        {activeSection === 'about' ? (
          <Hero onExplore={() => setActiveSection('practices')} />
        ) : (
          <SectionStub
            sectionId={activeSection}
            onBackHome={() => setActiveSection('about')}
            onOpenContact={() => setIsContactOpen(true)}
          />
        )}
      </main>

      <ProcessCards />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
