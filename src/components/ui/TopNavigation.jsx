import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const TopNavigation = ({ 
  sessionActive = false, 
  onReportClick, 
  onLanguageChange, 
  onThemeToggle 
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  const handleLogoClick = () => {
    navigate('/landing-page');
  };

  const handleLanguageSelect = (lang) => {
    setSelectedLanguage(lang);
    onLanguageChange?.(lang);
    setIsMenuOpen(false);
  };

  const handleReportClick = () => {
    onReportClick?.();
    setIsMenuOpen(false);
  };

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
    { code: 'de', name: 'Deutsch' },
    { code: 'zh', name: '中文' },
  ];

  const navigationItems = [
    { 
      label: 'About', 
      path: '/about', 
      icon: 'Info', 
      alwaysVisible: true 
    },
    { 
      label: 'Report', 
      action: 'openReport', 
      icon: 'Flag', 
      sessionOnly: false 
    },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-1000 bg-surface border-b border-border elevation-1">
      <div className="flex items-center justify-between h-16 px-4">
        {/* Logo/Brand */}
        <div className="flex items-center">
          <button
            onClick={handleLogoClick}
            className="flex items-center space-x-2 hover:opacity-80 spring-transition"
          >
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Video" size={20} color="white" />
            </div>
            <span className="text-xl font-medium text-text-primary hidden sm:block">
              AnonChat
            </span>
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          <Button
            variant="ghost"
            size="sm"
            iconName="Info"
            iconPosition="left"
            onClick={() => navigate('/about-us')}
          >
            About
          </Button>

          <Button
            variant="ghost"
            size="sm"
            iconName="Flag"
            iconPosition="left"
            onClick={handleReportClick}
          >
            Report
          </Button>

          {/* Language Selector */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              iconName="Globe"
              iconPosition="left"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {languages?.find(lang => lang?.code === selectedLanguage)?.name}
            </Button>
            
            {isMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-lg elevation-6 py-2">
                {languages?.map((lang) => (
                  <button
                    key={lang?.code}
                    onClick={() => handleLanguageSelect(lang?.code)}
                    className={`w-full px-4 py-2 text-left text-sm hover:bg-muted spring-transition ${
                      selectedLanguage === lang?.code ? 'bg-muted text-primary' : 'text-popover-foreground'
                    }`}
                  >
                    {lang?.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            iconName="Sun"
            onClick={onThemeToggle}
          />
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            iconName={isMenuOpen ? "X" : "Menu"}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          />
        </div>
      </div>
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-surface border-t border-border">
          <div className="px-4 py-2 space-y-2">
            <Button
              variant="ghost"
              size="sm"
              iconName="Info"
              iconPosition="left"
              fullWidth
              onClick={() => {
                navigate('/about-us');
                setIsMenuOpen(false);
              }}
            >
              About
            </Button>

            <Button
              variant="ghost"
              size="sm"
              iconName="Flag"
              iconPosition="left"
              fullWidth
              onClick={handleReportClick}
            >
              Report
            </Button>

            {/* Mobile Language Options */}
            <div className="border-t border-border pt-2 mt-2">
              <div className="text-xs text-muted-foreground px-3 py-1">Language</div>
              {languages?.map((lang) => (
                <button
                  key={lang?.code}
                  onClick={() => handleLanguageSelect(lang?.code)}
                  className={`w-full px-3 py-2 text-left text-sm hover:bg-muted spring-transition ${
                    selectedLanguage === lang?.code ? 'bg-muted text-primary' : 'text-foreground'
                  }`}
                >
                  {lang?.name}
                </button>
              ))}
            </div>

            <div className="border-t border-border pt-2">
              <Button
                variant="ghost"
                size="sm"
                iconName="Sun"
                iconPosition="left"
                fullWidth
                onClick={() => {
                  onThemeToggle?.();
                  setIsMenuOpen(false);
                }}
              >
                Toggle Theme
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Backdrop for mobile menu */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-20 z-[-1] md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </nav>
  );
};

export default TopNavigation;