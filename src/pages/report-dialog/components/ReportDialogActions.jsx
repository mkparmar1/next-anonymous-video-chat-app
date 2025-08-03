import React from 'react';
import Button from '../../../components/ui/Button';

const ReportDialogActions = ({ 
  onCancel, 
  onSubmit, 
  isSubmitting, 
  canSubmit 
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-end space-y-3 sm:space-y-0 sm:space-x-3 p-6 border-t border-border bg-muted/30">
      <Button
        variant="outline"
        onClick={onCancel}
        disabled={isSubmitting}
        fullWidth
        className="sm:w-auto order-2 sm:order-1"
      >
        Cancel
      </Button>
      
      <Button
        variant="destructive"
        loading={isSubmitting}
        iconName="Flag"
        iconPosition="left"
        onClick={onSubmit}
        disabled={!canSubmit}
        fullWidth
        className="sm:w-auto order-1 sm:order-2"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Report'}
      </Button>
    </div>
  );
};

export default ReportDialogActions;