import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';
import Select from './Select';

const ReportModal = ({ 
  isOpen = false, 
  onClose, 
  onSubmit,
  reportedUser = null 
}) => {
  const [reportData, setReportData] = useState({
    reason: '',
    description: '',
    severity: 'medium'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const reportReasons = [
    { value: 'inappropriate_content', label: 'Inappropriate Content' },
    { value: 'harassment', label: 'Harassment or Bullying' },
    { value: 'spam', label: 'Spam or Unwanted Content' },
    { value: 'violence', label: 'Violence or Threats' },
    { value: 'hate_speech', label: 'Hate Speech' },
    { value: 'nudity', label: 'Nudity or Sexual Content' },
    { value: 'impersonation', label: 'Impersonation' },
    { value: 'other', label: 'Other' }
  ];

  const severityOptions = [
    { value: 'low', label: 'Low Priority' },
    { value: 'medium', label: 'Medium Priority' },
    { value: 'high', label: 'High Priority' },
    { value: 'urgent', label: 'Urgent' }
  ];

  const handleInputChange = (field, value) => {
    setReportData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!reportData?.reason) {
      newErrors.reason = 'Please select a reason for reporting';
    }
    
    if (!reportData?.description?.trim()) {
      newErrors.description = 'Please provide a description of the issue';
    } else if (reportData?.description?.trim()?.length < 10) {
      newErrors.description = 'Description must be at least 10 characters long';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      await onSubmit?.({
        ...reportData,
        reportedUser,
        timestamp: new Date()?.toISOString(),
        reportId: `report_${Date.now()}_${Math.random()?.toString(36)?.substr(2, 9)}`
      });
      
      // Reset form
      setReportData({
        reason: '',
        description: '',
        severity: 'medium'
      });
      
      onClose?.();
    } catch (error) {
      console.error('Error submitting report:', error);
      setErrors({ submit: 'Failed to submit report. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setReportData({
        reason: '',
        description: '',
        severity: 'medium'
      });
      setErrors({});
      onClose?.();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-1100 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
        onClick={handleClose}
      />
      {/* Modal */}
      <div className="relative w-full max-w-md mx-4 md:max-w-lg bg-surface rounded-lg elevation-12 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
              <Icon name="Flag" size={20} color="white" />
            </div>
            <div>
              <h2 className="text-lg font-medium text-foreground">Report User</h2>
              <p className="text-sm text-muted-foreground">
                Help us keep AnonChat safe for everyone
              </p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            iconName="X"
            onClick={handleClose}
            disabled={isSubmitting}
          />
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Report Reason */}
            <Select
              label="Reason for Report"
              description="Select the primary reason for this report"
              required
              options={reportReasons}
              value={reportData?.reason}
              onChange={(value) => handleInputChange('reason', value)}
              error={errors?.reason}
              placeholder="Choose a reason..."
            />

            {/* Severity Level */}
            <Select
              label="Priority Level"
              description="How urgent is this issue?"
              options={severityOptions}
              value={reportData?.severity}
              onChange={(value) => handleInputChange('severity', value)}
            />

            {/* Description */}
            <div>
              <Input
                label="Description"
                type="text"
                placeholder="Please provide details about what happened..."
                description="Provide specific details to help us understand the issue"
                required
                value={reportData?.description}
                onChange={(e) => handleInputChange('description', e?.target?.value)}
                error={errors?.description}
                className="min-h-24"
              />
              <div className="text-xs text-muted-foreground mt-1">
                {reportData?.description?.length}/500 characters
              </div>
            </div>

            {/* Submit Error */}
            {errors?.submit && (
              <div className="p-3 bg-error/10 border border-error/20 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Icon name="AlertCircle" size={16} className="text-error" />
                  <span className="text-sm text-error">{errors?.submit}</span>
                </div>
              </div>
            )}

            {/* Privacy Notice */}
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-start space-x-3">
                <Icon name="Shield" size={16} className="text-primary mt-0.5" />
                <div className="text-sm text-muted-foreground">
                  <p className="font-medium text-foreground mb-1">Privacy Notice</p>
                  <p>
                    Your report will be reviewed by our moderation team. 
                    We take all reports seriously and will investigate accordingly.
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border bg-muted/30">
          <Button
            variant="ghost"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          
          <Button
            variant="destructive"
            loading={isSubmitting}
            iconName="Flag"
            iconPosition="left"
            onClick={handleSubmit}
          >
            Submit Report
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ReportModal;