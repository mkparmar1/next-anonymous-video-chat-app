import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import TopNavigation from '../../components/ui/TopNavigation';
import ReportModal from '../../components/ui/ReportModal';
import HeroSection from './components/HeroSection';
import MissionSection from './components/MissionSection';
import SafetyFeaturesSection from './components/SafetyFeaturesSection';
import PrivacyPolicySection from './components/PrivacyPolicySection';
import CommunityGuidelinesSection from './components/CommunityGuidelinesSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';

const AboutUs = () => {
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [showReportModal, setShowReportModal] = useState(false);

  // Load saved preferences on mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language');
    const savedTheme = localStorage.getItem('theme-mode');
    
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
    }
    
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark');
    }
  }, []);

  // Save preferences to localStorage
  useEffect(() => {
    localStorage.setItem('preferred-language', currentLanguage);
  }, [currentLanguage]);

  useEffect(() => {
    localStorage.setItem('theme-mode', isDarkMode ? 'dark' : 'light');
    
    // Apply theme to document
    if (isDarkMode) {
      document.documentElement?.classList?.add('dark');
    } else {
      document.documentElement?.classList?.remove('dark');
    }
  }, [isDarkMode]);

  const handleLanguageChange = (language) => {
    setCurrentLanguage(language);
  };

  const handleThemeToggle = () => {
    setIsDarkMode(prev => !prev);
  };

  const handleReportClick = () => {
    setShowReportModal(true);
  };

  const handleReportSubmit = async (reportData) => {
    console.log('Report submitted:', reportData);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setShowReportModal(false);
    alert('Report submitted successfully. Thank you for helping keep AnonChat safe.');
  };

  return (
    <div className={`min-h-screen bg-background ${isDarkMode ? 'dark' : ''}`}>
      {/* Top Navigation */}
      <TopNavigation
        onReportClick={handleReportClick}
        onLanguageChange={handleLanguageChange}
        onThemeToggle={handleThemeToggle}
      />

      {/* Main Content */}
      <main className="pt-16">
        <HeroSection />
        <MissionSection />
        <SafetyFeaturesSection />
        <PrivacyPolicySection />
        <CommunityGuidelinesSection />
        <FAQSection />
        <ContactSection />
      </main>

      {/* Report Modal */}
      <ReportModal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        onSubmit={handleReportSubmit}
        reportedUser={null}
      />
    </div>
  );
};

export default AboutUs;