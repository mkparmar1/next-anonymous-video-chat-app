import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import TopNavigation from '../../components/ui/TopNavigation';
import ReportModal from '../../components/ui/ReportModal';
import HeroSection from './components/HeroSection';
import InterestSelector from './components/InterestSelector';
import PermissionPrompt from './components/PermissionPrompt';

const LandingPage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState('hero'); // 'hero', 'interests', 'permissions'
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState([]);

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

  const handleStartChat = () => {
    setCurrentStep('interests');
  };

  const handleInterestsSelected = (interests) => {
    setSelectedInterests(interests);
    setCurrentStep('permissions');
  };

  const handleSkipInterests = () => {
    setSelectedInterests([]);
    setCurrentStep('permissions');
  };

  const handlePermissionGranted = () => {
    // Store selected interests for the chat session
    if (selectedInterests?.length > 0) {
      localStorage.setItem('chat-interests', JSON.stringify(selectedInterests));
    }
    
    // Navigate to video chat interface
    navigate('/video-chat-interface');
  };

  const handlePermissionCancel = () => {
    setCurrentStep('hero');
  };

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
    // Mock report submission
    console.log('Report submitted:', reportData);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setShowReportModal(false);
    
    // Show success notification (could be implemented with a toast system)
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
        {currentStep === 'hero' && (
          <HeroSection
            onStartChat={handleStartChat}
            isDarkMode={isDarkMode}
          />
        )}

        {currentStep === 'interests' && (
          <div className="min-h-screen flex items-center justify-center bg-background">
            <InterestSelector
              onInterestsSelected={handleInterestsSelected}
              onSkip={handleSkipInterests}
            />
          </div>
        )}

        {currentStep === 'permissions' && (
          <div className="min-h-screen flex items-center justify-center bg-background">
            <PermissionPrompt
              isVisible={true}
              onPermissionGranted={handlePermissionGranted}
              onCancel={handlePermissionCancel}
            />
          </div>
        )}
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

export default LandingPage;