import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';

const CustomInterestInput = ({ 
  onAddInterest, 
  suggestions = [],
  placeholder = "Add your own interest..." 
}) => {
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);

  useEffect(() => {
    if (inputValue?.trim()) {
      const filtered = suggestions?.filter(suggestion =>
        suggestion?.toLowerCase()?.includes(inputValue?.toLowerCase()) &&
        suggestion?.toLowerCase() !== inputValue?.toLowerCase()
      );
      setFilteredSuggestions(filtered);
      setShowSuggestions(filtered?.length > 0);
    } else {
      setShowSuggestions(false);
      setFilteredSuggestions([]);
    }
  }, [inputValue, suggestions]);

  const handleInputChange = (e) => {
    setInputValue(e?.target?.value);
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && inputValue?.trim()) {
      e?.preventDefault();
      addInterest(inputValue?.trim());
    }
  };

  const addInterest = (interest) => {
    if (interest && interest?.length >= 2) {
      onAddInterest(interest);
      setInputValue('');
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    addInterest(suggestion);
  };

  const handleAddClick = () => {
    if (inputValue?.trim()) {
      addInterest(inputValue?.trim());
    }
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        suggestionsRef?.current && 
        !suggestionsRef?.current?.contains(event.target) &&
        !inputRef?.current?.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative">
      <div className="flex items-center space-x-2">
        <div className="flex-1 relative" ref={inputRef}>
          <Input
            type="text"
            placeholder={placeholder}
            value={inputValue}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            className="pr-10"
          />
          <button
            onClick={handleAddClick}
            disabled={!inputValue?.trim()}
            className={`
              absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full spring-transition
              ${inputValue?.trim() 
                ? 'text-primary hover:bg-primary/10' :'text-muted-foreground cursor-not-allowed'
              }
            `}
          >
            <Icon name="Plus" size={16} />
          </button>
        </div>
      </div>
      {/* Suggestions Dropdown */}
      {showSuggestions && (
        <div 
          ref={suggestionsRef}
          className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg elevation-6 py-2 z-50 max-h-48 overflow-y-auto"
        >
          {filteredSuggestions?.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className="w-full px-4 py-2 text-left text-sm hover:bg-muted spring-transition flex items-center space-x-2"
            >
              <Icon name="Search" size={14} className="text-muted-foreground" />
              <span>{suggestion}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomInterestInput;