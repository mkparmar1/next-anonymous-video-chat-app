import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ReportDialogHeader from './components/ReportDialogHeader';
import ReportReasonSelector from './components/ReportReasonSelector';
import ReportDetailsForm from './components/ReportDetailsForm';
import ReportDialogActions from './components/ReportDialogActions';
import ReportSuccessNotification from './components/ReportSuccessNotification';
import ReportPrivacyNotice from './components/ReportPrivacyNotice';

const ReportDialog = () => {
  const navigate = useNavigate();
  const [selectedReason, setSelectedReason] = useState('');
  const [reportDetails, setReportDetails] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  // Mock report reasons data
  const reportReasons = [
    {
      value: 'inappropriate_content',
      label: 'Inappropriate Content',
      description: 'Sharing offensive, disturbing, or unsuitable material',
      icon: 'AlertTriangle'
    },
    {
      value: 'harassment',
      label: 'Harassment or Bullying',
      description: 'Threatening, intimidating, or repeatedly bothering behavior',
      icon: 'UserX'
    },
    {
      value: 'spam',
      label: 'Spam or Unwanted Content',
      description: 'Sending repetitive messages or promotional content',
      icon: 'MessageSquareX'
    },
    {
      value: 'nudity',
      label: 'Nudity or Sexual Content',
      description: 'Displaying inappropriate sexual or nude content',
      icon: 'EyeOff'
    },
    {
      value: 'violence',
      label: 'Violence or Threats',
      description: 'Threatening harm or displaying violent behavior',
      icon: 'Zap'
    },
    {
      value: 'other',
      label: 'Other',
      description: 'Something else that violates our community guidelines',
      icon: 'MoreHorizontal'
    }
  ];

  // Handle form validation
  const validateForm = () => {
    const newErrors = {};
    
    if (!selectedReason) {
      newErrors.reason = 'Please select a reason for reporting';
    }
    
    if (reportDetails?.length > 200) {
      newErrors.details = 'Details must be 200 characters or less';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Mock API call - simulate report submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock report data that would be sent to backend
      const reportData = {
        reportId: `report_${Date.now()}_${Math.random()?.toString(36)?.substr(2, 9)}`,
        reason: selectedReason,
        details: reportDetails,
        timestamp: new Date()?.toISOString(),
        sessionId: `session_${Math.random()?.toString(36)?.substr(2, 9)}`,
        reportedAt: new Date(2025, 0, 3, 15, 0, 20)?.toISOString()
      };
      
      console.log('Report submitted:', reportData);
      
      // Show success notification
      setShowSuccess(true);
      
      // Reset form
      setSelectedReason('');
      setReportDetails('');
      setErrors({});
      
    } catch (error) {
      console.error('Error submitting report:', error);
      setErrors({ submit: 'Failed to submit report. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle dialog close
  const handleClose = () => {
    if (!isSubmitting) {
      navigate('/video-chat-interface');
    }
  };

  // Handle cancel
  const handleCancel = () => {
    navigate('/video-chat-interface');
  };

  // Handle success notification close
  const handleSuccessClose = () => {
    setShowSuccess(false);
    navigate('/video-chat-interface');
  };

  // Check if form can be submitted
  const canSubmit = selectedReason && !isSubmitting;

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isSubmitting) {
        handleClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isSubmitting]);

  return (
    <div className="min-h-screen bg-background">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-1000" />
      {/* Dialog Container */}
      <div className="fixed inset-0 z-1100 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl max-h-[90vh] bg-surface rounded-lg elevation-12 overflow-hidden">
          
          {/* Header */}
          <ReportDialogHeader 
            onClose={handleClose}
            isSubmitting={isSubmitting}
          />

          {/* Content */}
          <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
            <div className="p-6 space-y-6">
              
              {/* Reason Selection */}
              <ReportReasonSelector
                selectedReason={selectedReason}
                onReasonChange={setSelectedReason}
                reasons={reportReasons}
              />
              
              {/* Error for reason selection */}
              {errors?.reason && (
                <div className="text-sm text-error bg-error/10 border border-error/20 rounded-lg p-3">
                  {errors?.reason}
                </div>
              )}

              {/* Details Form */}
              <ReportDetailsForm
                details={reportDetails}
                onDetailsChange={setReportDetails}
                maxLength={200}
                error={errors?.details}
              />

              {/* Privacy Notice */}
              <ReportPrivacyNotice />

              {/* Submit Error */}
              {errors?.submit && (
                <div className="text-sm text-error bg-error/10 border border-error/20 rounded-lg p-3 flex items-center space-x-2">
                  <span>{errors?.submit}</span>
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <ReportDialogActions
            onCancel={handleCancel}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            canSubmit={canSubmit}
          />
        </div>
      </div>
      {/* Success Notification */}
      <ReportSuccessNotification
        isVisible={showSuccess}
        onClose={handleSuccessClose}
        autoCloseDelay={4000}
      />
    </div>
  );
};

export default ReportDialog;