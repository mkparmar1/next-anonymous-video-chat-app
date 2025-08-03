import React from 'react';


const ReportDetailsForm = ({ 
  details, 
  onDetailsChange, 
  maxLength = 200,
  error 
}) => {
  const remainingChars = maxLength - details?.length;

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Additional Details (Optional)
        </label>
        <p className="text-xs text-muted-foreground mb-3">
          Provide more context to help us understand the issue better
        </p>
        
        <textarea
          value={details}
          onChange={(e) => onDetailsChange(e?.target?.value)}
          placeholder="Describe what happened in more detail..."
          maxLength={maxLength}
          rows={4}
          className={`w-full px-3 py-2 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent spring-transition ${
            error 
              ? 'border-error bg-error/5' :'border-border bg-input'
          }`}
        />
        
        <div className="flex justify-between items-center mt-2">
          {error && (
            <span className="text-xs text-error">{error}</span>
          )}
          <span className={`text-xs ml-auto ${
            remainingChars < 20 ? 'text-warning' : 'text-muted-foreground'
          }`}>
            {remainingChars} characters remaining
          </span>
        </div>
      </div>
    </div>
  );
};

export default ReportDetailsForm;