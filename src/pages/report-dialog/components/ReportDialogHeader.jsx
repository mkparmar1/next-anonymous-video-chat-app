import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReportDialogHeader = ({ onClose, isSubmitting }) => {
  return (
    <div className="flex items-center justify-between p-6 border-b border-border bg-surface">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-error rounded-full flex items-center justify-center">
          <Icon name="Flag" size={20} color="white" />
        </div>
        <div>
          <h2 className="text-xl font-medium text-foreground">Report User</h2>
          <p className="text-sm text-muted-foreground">
            Help us keep AnonChat safe for everyone
          </p>
        </div>
      </div>
      
      <Button
        variant="ghost"
        size="icon"
        iconName="X"
        onClick={onClose}
        disabled={isSubmitting}
        className="hover:bg-muted"
      />
    </div>
  );
};

export default ReportDialogHeader;