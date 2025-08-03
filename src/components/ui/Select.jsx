import React, { useState, useRef, useEffect } from 'react';
import Icon from '../AppIcon';

const Select = ({
  options = [],
  value,
  onChange,
  placeholder = "Select an option...",
  label,
  description,
  error,
  disabled = false,
  required = false,
  loading = false,
  multiple = false,
  searchable = false,
  clearable = false,
  id,
  name,
  className = ""
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredOptions, setFilteredOptions] = useState(options);
  const selectRef = useRef(null);
  const searchInputRef = useRef(null);

  // Filter options based on search term
  useEffect(() => {
    if (searchable && searchTerm) {
      const filtered = options?.filter(option =>
        option?.label?.toLowerCase()?.includes(searchTerm?.toLowerCase())
      );
      setFilteredOptions(filtered);
    } else {
      setFilteredOptions(options);
    }
  }, [options, searchTerm, searchable]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectRef?.current && !selectRef?.current?.contains(event.target)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && searchable && searchInputRef?.current) {
      searchInputRef?.current?.focus();
    }
  }, [isOpen, searchable]);

  const handleToggle = () => {
    if (!disabled && !loading) {
      setIsOpen(!isOpen);
      setSearchTerm('');
    }
  };

  const handleOptionClick = (option) => {
    if (option?.disabled) return;

    if (multiple) {
      const currentValues = Array.isArray(value) ? value : [];
      const isSelected = currentValues?.some(v => v === option?.value);
      
      if (isSelected) {
        const newValues = currentValues?.filter(v => v !== option?.value);
        onChange(newValues);
      } else {
        onChange([...currentValues, option?.value]);
      }
    } else {
      onChange(option?.value);
      setIsOpen(false);
      setSearchTerm('');
    }
  };

  const handleClear = (e) => {
    e?.stopPropagation();
    onChange(multiple ? [] : '');
  };

  const getDisplayValue = () => {
    if (multiple) {
      const selectedOptions = options?.filter(opt => 
        Array.isArray(value) && value?.includes(opt?.value)
      );
      if (selectedOptions?.length === 0) return placeholder;
      if (selectedOptions?.length === 1) return selectedOptions?.[0]?.label;
      return `${selectedOptions?.length} selected`;
    } else {
      const selectedOption = options?.find(opt => opt?.value === value);
      return selectedOption ? selectedOption?.label : placeholder;
    }
  };

  const hasValue = multiple ? 
    (Array.isArray(value) && value?.length > 0) : 
    (value !== undefined && value !== null && value !== '');

  return (
    <div className={`space-y-2 ${className}`}>
      {/* Label */}
      {label && (
        <label 
          htmlFor={id}
          className="block text-sm font-medium text-foreground"
        >
          {label}
          {required && <span className="text-destructive ml-1">*</span>}
        </label>
      )}
      {/* Select Container */}
      <div className="relative" ref={selectRef}>
        <button
          type="button"
          id={id}
          name={name}
          onClick={handleToggle}
          disabled={disabled || loading}
          className={`
            relative w-full min-h-10 px-3 py-2 text-left bg-input border rounded-md
            focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent
            disabled:cursor-not-allowed disabled:opacity-50
            ${error ? 'border-destructive' : 'border-border'}
            ${isOpen ? 'ring-2 ring-ring border-transparent' : ''}
          `}
        >
          <span className={`block truncate ${!hasValue ? 'text-muted-foreground' : 'text-foreground'}`}>
            {getDisplayValue()}
          </span>
          
          <span className="absolute inset-y-0 right-0 flex items-center pr-2 space-x-1">
            {clearable && hasValue && !disabled && (
              <button
                type="button"
                onClick={handleClear}
                className="p-1 hover:bg-muted rounded"
              >
                <Icon name="X" size={14} />
              </button>
            )}
            
            {loading ? (
              <Icon name="Loader2" size={16} className="animate-spin text-muted-foreground" />
            ) : (
              <Icon 
                name="ChevronDown" 
                size={16} 
                className={`text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} 
              />
            )}
          </span>
        </button>

        {/* Dropdown */}
        {isOpen && (
          <div className="absolute z-50 w-full mt-1 bg-popover border border-border rounded-md shadow-lg max-h-60 overflow-auto">
            {/* Search Input */}
            {searchable && (
              <div className="p-2 border-b border-border">
                <div className="relative">
                  <Icon name="Search" size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Search options..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e?.target?.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm bg-input border border-border rounded focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>
            )}

            {/* Options */}
            <div className="py-1">
              {filteredOptions?.length === 0 ? (
                <div className="px-3 py-2 text-sm text-muted-foreground">
                  {searchTerm ? 'No options found' : 'No options available'}
                </div>
              ) : (
                filteredOptions?.map((option) => {
                  const isSelected = multiple ?
                    (Array.isArray(value) && value?.includes(option?.value)) :
                    (value === option?.value);

                  return (
                    <button
                      key={option?.value}
                      type="button"
                      onClick={() => handleOptionClick(option)}
                      disabled={option?.disabled}
                      className={`
                        w-full px-3 py-2 text-left text-sm hover:bg-muted
                        disabled:cursor-not-allowed disabled:opacity-50
                        ${isSelected ? 'bg-accent text-accent-foreground' : 'text-popover-foreground'}
                      `}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">{option?.label}</div>
                          {option?.description && (
                            <div className="text-xs text-muted-foreground mt-1">
                              {option?.description}
                            </div>
                          )}
                        </div>
                        
                        {multiple && isSelected && (
                          <Icon name="Check" size={16} className="text-accent-foreground" />
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
      {/* Description */}
      {description && !error && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
      {/* Error Message */}
      {error && (
        <p className="text-sm text-destructive flex items-center space-x-1">
          <Icon name="AlertCircle" size={14} />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};

export default Select;