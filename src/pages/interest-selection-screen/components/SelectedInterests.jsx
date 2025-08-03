import React from 'react';
import InterestChip from './InterestChip';

const SelectedInterests = ({ 
  selectedInterests, 
  customInterests, 
  onRemoveInterest,
  onRemoveCustomInterest 
}) => {
  if (selectedInterests?.length === 0 && customInterests?.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <h3 className="text-lg font-medium text-foreground">Selected Interests</h3>
        <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
          <span className="text-xs font-medium text-primary-foreground">
            {selectedInterests?.length + customInterests?.length}
          </span>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {/* Predefined Selected Interests */}
        {selectedInterests?.map((interest) => (
          <InterestChip
            key={interest}
            interest={interest}
            isSelected={true}
            onClick={onRemoveInterest}
          />
        ))}
        
        {/* Custom Selected Interests */}
        {customInterests?.map((interest, index) => (
          <InterestChip
            key={`custom-${index}`}
            interest={interest}
            isSelected={true}
            isCustom={true}
            onRemove={onRemoveCustomInterest}
          />
        ))}
      </div>
    </div>
  );
};

export default SelectedInterests;