import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ChallengesSection } from './components/ChallengesSection';
import { ContactSection } from './components/ContactSection';
import { CreativeShowcaseSection } from './components/CreativeShowcaseSection';
import { CtaBannerSection } from './components/CtaBannerSection';
import { Footer } from './components/Footer';
import { GrowthFrameworkSection } from './components/GrowthFrameworkSection';
import { HeroSection } from './components/HeroSection';
import { IndustriesSection } from './components/IndustriesSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { WhyInfluRunnerSection } from './components/WhyInfluRunnerSection';

export default function App() {
  const [inquiryTopic, setInquiryTopic] = useState<string>('');

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectTopicForContact = useCallback(
    (topic: string) => {
      setInquiryTopic(topic);
      scrollToSection('contact');
    },
    [scrollToSection],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F3EE] text-[#1A1A1A]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-[#E8500A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar onNavigate={scrollToSection} />

        <main id="main-content">
          <HeroSection onNavigate={scrollToSection} />
          <ChallengesSection onNavigate={scrollToSection} />
          <ServicesSection
            onSelectServiceForBrief={handleSelectTopicForContact}
          />
          <IndustriesSection
            onSelectIndustryForBrief={handleSelectTopicForContact}
          />
          <GrowthFrameworkSection />
          <CreativeShowcaseSection
            onInquireFromConcept={handleSelectTopicForContact}
          />
          <WhyInfluRunnerSection />
          <CtaBannerSection onNavigate={scrollToSection} />
          <ContactSection
            inquiryTopic={inquiryTopic}
            onClearTopic={() => setInquiryTopic('')}
          />
        </main>

        <Footer onNavigate={scrollToSection} />
      </div>
    </MotionConfig>
  );
}
