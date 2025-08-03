import React from 'react';
import InterestChip from './InterestChip';

const InterestGrid = ({ 
  interests, 
  selectedInterests, 
  onInterestToggle 
}) => {
  const handleInterestClick = (interest) => {
    onInterestToggle(interest);
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
      {interests?.map((interest) => (
        <InterestChip
          key={typeof interest === 'object' ? interest?.value : interest}
          interest={interest}
          isSelected={selectedInterests?.includes(
            typeof interest === 'object' ? interest?.value : interest
          )}
          onClick={handleInterestClick}
        />
      ))}
    </div>
  );
};

export default InterestGrid;