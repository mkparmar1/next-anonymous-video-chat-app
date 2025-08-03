import React from 'react';
import Icon from '../AppIcon';

const Checkbox = ({
  checked = false,
  onChange,
  disabled = false,
  required = false,
  indeterminate = false,
  label,
  description,
  error,
  size = 'default',
  id,
  name,
  value,
  className = "",
  ...props
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    default: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  const iconSizes = {
    sm: 12,
    default: 14,
    lg: 16
  };

  const handleChange = (e) => {
    if (!disabled && onChange) {
      onChange(e);
    }
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-start space-x-3">
        {/* Checkbox Input */}
        <div className="relative flex items-center">
          <input
            type="checkbox"
            id={id}
            name={name}
            value={value}
            checked={checked}
            onChange={handleChange}
            disabled={disabled}
            required={required}
            className="sr-only"
            {...props}
          />
          
          {/* Custom Checkbox */}
          <label
            htmlFor={id}
            className={`
              ${sizeClasses?.[size]} border-2 rounded cursor-pointer
              flex items-center justify-center transition-all duration-200
              ${disabled ? 'cursor-not-allowed opacity-50' : 'hover:border-primary/60'}
              ${error ? 'border-destructive' : 'border-border'}
              ${checked || indeterminate ? 'bg-primary border-primary' : 'bg-input'}
              ${!disabled ? 'focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2' : ''}
            `}
          >
            {indeterminate ? (
              <Icon 
                name="Minus" 
                size={iconSizes?.[size]} 
                className="text-primary-foreground" 
              />
            ) : checked ? (
              <Icon 
                name="Check" 
                size={iconSizes?.[size]} 
                className="text-primary-foreground" 
              />
            ) : null}
          </label>
        </div>

        {/* Label and Description */}
        {(label || description) && (
          <div className="flex-1 min-w-0">
            {label && (
              <label
                htmlFor={id}
                className={`
                  block text-sm font-medium cursor-pointer
                  ${disabled ? 'text-muted-foreground' : 'text-foreground'}
                  ${error ? 'text-destructive' : ''}
                `}
              >
                {label}
                {required && <span className="text-destructive ml-1">*</span>}
              </label>
            )}
            
            {description && !error && (
              <p className="text-sm text-muted-foreground mt-1">
                {description}
              </p>
            )}
          </div>
        )}
      </div>
      {/* Error Message */}
      {error && (
        <p className="text-sm text-destructive flex items-center space-x-1 ml-8">
          <Icon name="AlertCircle" size={14} />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};

// Checkbox Group Component
const CheckboxGroup = ({
  label,
  description,
  error,
  required = false,
  children,
  className = ""
}) => {
  return (
    <fieldset className={`space-y-4 ${className}`}>
      {/* Group Label */}
      {label && (
        <legend className="text-sm font-medium text-foreground">
          {label}
          {required && <span className="text-destructive ml-1">*</span>}
        </legend>
      )}

      {/* Group Description */}
      {description && !error && (
        <p className="text-sm text-muted-foreground">
          {description}
        </p>
      )}

      {/* Checkboxes */}
      <div className="space-y-3">
        {children}
      </div>

      {/* Group Error */}
      {error && (
        <p className="text-sm text-destructive flex items-center space-x-1">
          <Icon name="AlertCircle" size={14} />
          <span>{error}</span>
        </p>
      )}
    </fieldset>
  );
};

export { Checkbox, CheckboxGroup };
export default Checkbox;