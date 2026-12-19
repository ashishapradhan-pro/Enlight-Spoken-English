/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { CurriculumSection } from './components/CurriculumSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProgramsSection } from './components/ProgramsSection';
import { TrainerAndReviewsSection } from './components/TrainerAndReviewsSection';

export default function App() {
  const [selectedProgramId, setSelectedProgramId] = useState('group-batch');

  const scrollToContact = (programId?: string) => {
    if (programId) {
      setSelectedProgramId(programId);
    }
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Navbar onBookDemo={() => scrollToContact()} />

      <main className="flex-1">
        <HeroSection onBookDemo={() => scrollToContact('group-batch')} />
        <ProgramsSection onSelectProgram={(programId) => scrollToContact(programId)} />
        <CurriculumSection />
        <TrainerAndReviewsSection />
        <FaqSection />
        <ContactSection
          selectedProgramId={selectedProgramId}
          onProgramChange={setSelectedProgramId}
        />
      </main>

      <Footer />
    </div>
  );
}
