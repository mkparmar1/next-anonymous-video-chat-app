import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import TopNavigation from '../../components/ui/TopNavigation';
import InterestGrid from './components/InterestGrid';
import CustomInterestInput from './components/CustomInterestInput';
import SelectedInterests from './components/SelectedInterests';
import ActionButtons from './components/ActionButtons';
import Icon from '../../components/AppIcon';

const InterestSelectionScreen = () => {
  const navigate = useNavigate();
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [customInterests, setCustomInterests] = useState([]);
  const [currentLanguage, setCurrentLanguage] = useState('en');

  // Mock data for predefined interests
  const predefinedInterests = [
    "Music", "Gaming", "Movies", "Sports", "Technology", 
    "Travel", "Food", "Art", "Books", "Fitness",
    "Photography", "Cooking", "Dancing", "Science", "History",
    "Fashion", "Nature", "Comedy", "Anime", "Pets"
  ];

  // Mock suggestions for custom interests
  const interestSuggestions = [
    "Programming", "Cryptocurrency", "Meditation", "Yoga", "Hiking",
    "Painting", "Guitar", "Piano", "Chess", "Gardening",
    "Astronomy", "Philosophy", "Psychology", "Languages", "Writing",
    "Podcasts", "Streaming", "Board Games", "Volunteering", "Entrepreneurship"
  ];

  // Load saved language preference
  useEffect(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  // Load saved interests from session storage
  useEffect(() => {
    const savedInterests = sessionStorage.getItem('selectedInterests');
    const savedCustomInterests = sessionStorage.getItem('customInterests');
    
    if (savedInterests) {
      try {
        setSelectedInterests(JSON.parse(savedInterests));
      } catch (error) {
        console.error('Error loading saved interests:', error);
      }
    }
    
    if (savedCustomInterests) {
      try {
        setCustomInterests(JSON.parse(savedCustomInterests));
      } catch (error) {
        console.error('Error loading saved custom interests:', error);
      }
    }
  }, []);

  // Save interests to session storage
  useEffect(() => {
    sessionStorage.setItem('selectedInterests', JSON.stringify(selectedInterests));
  }, [selectedInterests]);

  useEffect(() => {
    sessionStorage.setItem('customInterests', JSON.stringify(customInterests));
  }, [customInterests]);

  const handleInterestToggle = (interest) => {
    const interestValue = typeof interest === 'object' ? interest?.value : interest;
    
    setSelectedInterests(prev => {
      if (prev?.includes(interestValue)) {
        return prev?.filter(item => item !== interestValue);
      } else {
        return [...prev, interestValue];
      }
    });
  };

  const handleAddCustomInterest = (interest) => {
    const trimmedInterest = interest?.trim();
    
    // Check if interest already exists in predefined or custom lists
    if (
      !selectedInterests?.includes(trimmedInterest) &&
      !customInterests?.includes(trimmedInterest) &&
      !predefinedInterests?.includes(trimmedInterest)
    ) {
      setCustomInterests(prev => [...prev, trimmedInterest]);
    }
  };

  const handleRemoveCustomInterest = (interest) => {
    setCustomInterests(prev => prev?.filter(item => item !== interest));
  };

  const handleStartChat = () => {
    // Save final selections
    const allInterests = [...selectedInterests, ...customInterests];
    sessionStorage.setItem('chatInterests', JSON.stringify(allInterests));
    sessionStorage.setItem('interestMatchingEnabled', 'true');
  };

  const handleSkip = () => {
    // Clear interest-based matching
    sessionStorage.removeItem('chatInterests');
    sessionStorage.setItem('interestMatchingEnabled', 'false');
  };

  const handleLanguageChange = (language) => {
    setCurrentLanguage(language);
    localStorage.setItem('selectedLanguage', language);
  };

  const handleBackNavigation = () => {
    navigate('/landing-page');
  };

  const hasSelections = selectedInterests?.length > 0 || customInterests?.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <TopNavigation
        onLanguageChange={handleLanguageChange}
      />

      {/* Main Content */}
      <div className="pt-16">
        <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <button
                onClick={handleBackNavigation}
                className="absolute left-4 sm:left-6 p-2 rounded-full hover:bg-black/5 spring-transition"
              >
                <Icon name="ArrowLeft" size={24} className="text-muted-foreground" />
              </button>
              
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center elevation-3">
                <Icon name="Heart" size={32} color="white" />
              </div>
            </div>
            
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              What would you like to talk about?
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Select your interests to get matched with people who share similar passions. 
              This helps us find more meaningful conversations for you.
            </p>
          </div>

          {/* Selected Interests Display */}
          {hasSelections && (
            <div className="mb-8">
              <SelectedInterests
                selectedInterests={selectedInterests}
                customInterests={customInterests}
                onRemoveInterest={handleInterestToggle}
                onRemoveCustomInterest={handleRemoveCustomInterest}
              />
            </div>
          )}

          {/* Popular Interests Section */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-6">
              <Icon name="TrendingUp" size={20} className="text-primary" />
              <h2 className="text-xl font-semibold text-foreground">Popular Interests</h2>
            </div>
            
            <InterestGrid
              interests={predefinedInterests}
              selectedInterests={selectedInterests}
              onInterestToggle={handleInterestToggle}
            />
          </div>

          {/* Custom Interest Input */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Icon name="Plus" size={20} className="text-secondary" />
              <h3 className="text-lg font-medium text-foreground">Add Your Own</h3>
            </div>
            
            <CustomInterestInput
              onAddInterest={handleAddCustomInterest}
              suggestions={interestSuggestions}
              placeholder="Type your interest and press Enter..."
            />
            
            <p className="text-sm text-muted-foreground mt-2">
              Can't find what you're looking for? Add your own interests to find like-minded people.
            </p>
          </div>

          {/* Skip Option */}
          <div className="mb-8 p-4 bg-muted/50 rounded-lg border border-border">
            <div className="flex items-start space-x-3">
              <Icon name="Shuffle" size={20} className="text-accent mt-0.5" />
              <div>
                <h4 className="font-medium text-foreground mb-1">Prefer Random Matching?</h4>
                <p className="text-sm text-muted-foreground">
                  Skip interest selection to chat with anyone randomly. 
                  You can always set interests later in your next session.
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="max-w-md mx-auto">
            <ActionButtons
              hasSelections={hasSelections}
              onStartChat={handleStartChat}
              onSkip={handleSkip}
            />
          </div>

          {/* Footer Info */}
          <div className="text-center mt-12 pt-8 border-t border-border">
            <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={16} />
                <span>Safe & Secure</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={16} />
                <span>Global Community</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Zap" size={16} />
                <span>Instant Matching</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterestSelectionScreen;