import React from 'react';
import Icon from '../../../components/AppIcon';

const ReportReasonSelector = ({ selectedReason, onReasonChange, reasons }) => {
  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h3 className="text-lg font-medium text-foreground mb-2">
          Why are you reporting this user?
        </h3>
        <p className="text-sm text-muted-foreground">
          Select the reason that best describes the issue
        </p>
      </div>
      <div className="space-y-3">
        {reasons?.map((reason) => (
          <label
            key={reason?.value}
            className={`flex items-start space-x-3 p-4 rounded-lg border cursor-pointer spring-transition hover:bg-muted/50 ${
              selectedReason === reason?.value
                ? 'border-primary bg-primary/5' :'border-border bg-surface'
            }`}
          >
            <div className="flex items-center h-5">
              <input
                type="radio"
                name="reportReason"
                value={reason?.value}
                checked={selectedReason === reason?.value}
                onChange={(e) => onReasonChange(e?.target?.value)}
                className="w-4 h-4 text-primary border-border focus:ring-primary focus:ring-2"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <Icon 
                  name={reason?.icon} 
                  size={16} 
                  className={selectedReason === reason?.value ? 'text-primary' : 'text-muted-foreground'} 
                />
                <span className="text-sm font-medium text-foreground">
                  {reason?.label}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                {reason?.description}
              </p>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};

export default ReportReasonSelector;