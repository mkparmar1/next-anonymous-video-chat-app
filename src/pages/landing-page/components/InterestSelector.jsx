import React, { useState, useRef, useEffect } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const InterestSelector = ({ onInterestsSelected, onSkip }) => {
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [customInterest, setCustomInterest] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef(null);

  const predefinedInterests = [
    { id: 'music', label: 'Music', icon: 'Music' },
    { id: 'gaming', label: 'Gaming', icon: 'Gamepad2' },
    { id: 'movies', label: 'Movies', icon: 'Film' },
    { id: 'sports', label: 'Sports', icon: 'Trophy' },
    { id: 'travel', label: 'Travel', icon: 'Plane' },
    { id: 'food', label: 'Food', icon: 'UtensilsCrossed' },
    { id: 'books', label: 'Books', icon: 'Book' },
    { id: 'art', label: 'Art', icon: 'Palette' },
    { id: 'technology', label: 'Technology', icon: 'Laptop' },
    { id: 'fitness', label: 'Fitness', icon: 'Dumbbell' },
    { id: 'photography', label: 'Photography', icon: 'Camera' },
    { id: 'cooking', label: 'Cooking', icon: 'ChefHat' }
  ];

  const allSuggestions = [
    'Programming', 'Dancing', 'Singing', 'Drawing', 'Writing', 'Yoga', 
    'Meditation', 'Hiking', 'Swimming', 'Cycling', 'Running', 'Basketball',
    'Football', 'Tennis', 'Guitar', 'Piano', 'Drums', 'Violin', 'Anime',
    'Manga', 'Comics', 'Podcasts', 'Netflix', 'YouTube', 'TikTok'
  ];

  useEffect(() => {
    if (customInterest?.length > 0) {
      const filtered = allSuggestions?.filter(suggestion =>
        suggestion?.toLowerCase()?.includes(customInterest?.toLowerCase()) &&
        !selectedInterests?.some(interest => 
          interest?.label?.toLowerCase() === suggestion?.toLowerCase()
        )
      )?.slice(0, 5);
      setSuggestions(filtered);
      setShowSuggestions(filtered?.length > 0);
    } else {
      setShowSuggestions(false);
    }
  }, [customInterest, selectedInterests]);

  const handleInterestToggle = (interest) => {
    setSelectedInterests(prev => {
      const exists = prev?.find(item => item?.id === interest?.id);
      if (exists) {
        return prev?.filter(item => item?.id !== interest?.id);
      } else {
        return [...prev, interest];
      }
    });
  };

  const handleCustomInterestAdd = (interestLabel) => {
    if (interestLabel?.trim() && !selectedInterests?.some(interest => 
      interest?.label?.toLowerCase() === interestLabel?.toLowerCase()
    )) {
      const newInterest = {
        id: `custom_${Date.now()}`,
        label: interestLabel?.trim(),
        icon: 'Hash',
        custom: true
      };
      setSelectedInterests(prev => [...prev, newInterest]);
      setCustomInterest('');
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    handleCustomInterestAdd(suggestion);
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && customInterest?.trim()) {
      e?.preventDefault();
      handleCustomInterestAdd(customInterest);
    }
  };

  const handleContinue = () => {
    onInterestsSelected(selectedInterests);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
          What are you interested in?
        </h2>
        <p className="text-muted-foreground">
          Select your interests to find people with similar hobbies (optional)
        </p>
      </div>
      {/* Predefined Interest Chips */}
      <div className="mb-8">
        <h3 className="text-lg font-medium text-foreground mb-4">Popular Interests</h3>
        <div className="flex flex-wrap gap-3">
          {predefinedInterests?.map((interest) => {
            const isSelected = selectedInterests?.some(item => item?.id === interest?.id);
            return (
              <button
                key={interest?.id}
                onClick={() => handleInterestToggle(interest)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full border spring-transition ${
                  isSelected
                    ? 'bg-primary text-primary-foreground border-primary elevation-3'
                    : 'bg-surface text-foreground border-border hover:bg-muted'
                }`}
              >
                <Icon name={interest?.icon} size={16} />
                <span className="text-sm font-medium">{interest?.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      {/* Custom Interest Input */}
      <div className="mb-8 relative">
        <h3 className="text-lg font-medium text-foreground mb-4">Add Custom Interest</h3>
        <div className="relative">
          <Input
            ref={inputRef}
            type="text"
            placeholder="Type your interest and press Enter..."
            value={customInterest}
            onChange={(e) => setCustomInterest(e?.target?.value)}
            onKeyPress={handleKeyPress}
            className="pr-12"
          />
          <Button
            variant="ghost"
            size="icon"
            iconName="Plus"
            onClick={() => handleCustomInterestAdd(customInterest)}
            disabled={!customInterest?.trim()}
            className="absolute right-2 top-1/2 transform -translate-y-1/2"
          />
        </div>

        {/* Suggestions Dropdown */}
        {showSuggestions && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-lg elevation-6 py-2 z-50">
            {suggestions?.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full px-4 py-2 text-left text-sm hover:bg-muted spring-transition flex items-center space-x-2"
              >
                <Icon name="Hash" size={14} className="text-muted-foreground" />
                <span>{suggestion}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      {/* Selected Interests Display */}
      {selectedInterests?.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-medium text-foreground mb-4">
            Selected Interests ({selectedInterests?.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {selectedInterests?.map((interest) => (
              <div
                key={interest?.id}
                className="flex items-center space-x-2 px-3 py-2 bg-primary/10 text-primary rounded-full border border-primary/20"
              >
                <Icon name={interest?.icon} size={14} />
                <span className="text-sm font-medium">{interest?.label}</span>
                <button
                  onClick={() => handleInterestToggle(interest)}
                  className="hover:bg-primary/20 rounded-full p-1 spring-transition"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <Button
          variant="outline"
          size="lg"
          onClick={onSkip}
          className="w-full sm:w-auto"
        >
          Skip for now
        </Button>
        
        <Button
          variant="default"
          size="lg"
          iconName="ArrowRight"
          iconPosition="right"
          onClick={handleContinue}
          className="w-full sm:w-auto elevation-3"
        >
          Continue with {selectedInterests?.length} interest{selectedInterests?.length !== 1 ? 's' : ''}
        </Button>
      </div>
    </div>
  );
};

export default InterestSelector;