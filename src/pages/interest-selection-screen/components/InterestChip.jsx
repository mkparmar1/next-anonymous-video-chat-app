import React from 'react';
import Icon from '../../../components/AppIcon';

const InterestChip = ({ 
  interest, 
  isSelected = false, 
  onClick, 
  isCustom = false,
  onRemove 
}) => {
  const handleClick = () => {
    onClick?.(interest);
  };

  const handleRemove = (e) => {
    e?.stopPropagation();
    onRemove?.(interest);
  };

  return (
    <div
      onClick={handleClick}
      className={`
        inline-flex items-center px-4 py-2 rounded-full cursor-pointer spring-transition
        ${isSelected 
          ? 'bg-primary text-primary-foreground elevation-3' 
          : 'bg-surface border border-border hover:bg-muted'
        }
        ${isCustom ? 'pr-2' : ''}
      `}
    >
      <span className="text-sm font-medium select-none">
        {typeof interest === 'object' ? interest?.label : interest}
      </span>
      {isSelected && !isCustom && (
        <Icon 
          name="Check" 
          size={16} 
          className="ml-2" 
          color="currentColor" 
        />
      )}
      {isCustom && (
        <button
          onClick={handleRemove}
          className="ml-2 p-1 rounded-full hover:bg-black/10 spring-transition"
        >
          <Icon 
            name="X" 
            size={14} 
            color="currentColor" 
          />
        </button>
      )}
    </div>
  );
};

export default InterestChip;