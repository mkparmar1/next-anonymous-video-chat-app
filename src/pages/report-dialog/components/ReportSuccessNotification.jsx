import React, { useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ReportSuccessNotification = ({ 
  isVisible, 
  onClose, 
  autoCloseDelay = 4000 
}) => {
  useEffect(() => {
    if (isVisible && autoCloseDelay > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, autoCloseDelay);
      
      return () => clearTimeout(timer);
    }
  }, [isVisible, autoCloseDelay, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-1200 animate-in slide-in-from-top-2">
      <div className="bg-success text-success-foreground px-6 py-4 rounded-lg elevation-8 flex items-center space-x-3 max-w-sm">
        <Icon name="CheckCircle" size={20} color="white" />
        <div>
          <p className="font-medium text-sm">Report Submitted</p>
          <p className="text-xs opacity-90">
            Thank you for helping keep our community safe
          </p>
        </div>
        <button
          onClick={onClose}
          className="ml-2 hover:bg-white/20 rounded-full p-1 spring-transition"
        >
          <Icon name="X" size={16} color="white" />
        </button>
      </div>
    </div>
  );
};

export default ReportSuccessNotification;