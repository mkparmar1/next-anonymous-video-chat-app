import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const PermissionPrompt = ({ onPermissionGranted, onCancel, isVisible }) => {
  const [isRequesting, setIsRequesting] = useState(false);
  const [permissionError, setPermissionError] = useState('');

  const requestPermissions = async () => {
    setIsRequesting(true);
    setPermissionError('');

    try {
      // Request camera and microphone permissions
      const stream = await navigator.mediaDevices?.getUserMedia({
        video: true,
        audio: true
      });

      // Stop the stream immediately as we just needed to check permissions
      stream?.getTracks()?.forEach(track => track?.stop());

      onPermissionGranted();
    } catch (error) {
      console.error('Permission denied:', error);
      
      let errorMessage = 'Unable to access camera and microphone. ';
      
      if (error?.name === 'NotAllowedError') {
        errorMessage += 'Please allow camera and microphone access in your browser settings.';
      } else if (error?.name === 'NotFoundError') {
        errorMessage += 'No camera or microphone found on your device.';
      } else if (error?.name === 'NotReadableError') {
        errorMessage += 'Camera or microphone is already in use by another application.';
      } else {
        errorMessage += 'Please check your device settings and try again.';
      }
      
      setPermissionError(errorMessage);
    } finally {
      setIsRequesting(false);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-1100 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm" />
      
      {/* Modal */}
      <div className="relative w-full max-w-md mx-4 bg-surface rounded-lg elevation-12 p-6">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Camera" size={32} className="text-primary" />
          </div>
          <h2 className="text-xl font-bold text-foreground mb-2">
            Camera &amp; Microphone Access
          </h2>
          <p className="text-muted-foreground">
            AnonChat needs access to your camera and microphone to enable video chat
          </p>
        </div>

        {/* Permission Details */}
        <div className="space-y-4 mb-6">
          <div className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
            <Icon name="Video" size={20} className="text-primary mt-0.5" />
            <div>
              <h3 className="font-medium text-foreground">Camera Access</h3>
              <p className="text-sm text-muted-foreground">
                Required for video chat with strangers
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
            <Icon name="Mic" size={20} className="text-primary mt-0.5" />
            <div>
              <h3 className="font-medium text-foreground">Microphone Access</h3>
              <p className="text-sm text-muted-foreground">
                Required for audio communication
              </p>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {permissionError && (
          <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-lg">
            <div className="flex items-start space-x-2">
              <Icon name="AlertCircle" size={16} className="text-error mt-0.5" />
              <div>
                <h4 className="font-medium text-error mb-1">Permission Error</h4>
                <p className="text-sm text-error">{permissionError}</p>
              </div>
            </div>
          </div>
        )}

        {/* Privacy Notice */}
        <div className="mb-6 p-4 bg-success/10 border border-success/20 rounded-lg">
          <div className="flex items-start space-x-2">
            <Icon name="Shield" size={16} className="text-success mt-0.5" />
            <div>
              <h4 className="font-medium text-success mb-1">Privacy Protected</h4>
              <p className="text-sm text-success">
                Your video and audio are not recorded or stored. All connections are peer-to-peer.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="outline"
            onClick={onCancel}
            disabled={isRequesting}
            className="flex-1"
          >
            Cancel
          </Button>
          
          <Button
            variant="default"
            loading={isRequesting}
            iconName="Camera"
            iconPosition="left"
            onClick={requestPermissions}
            className="flex-1"
          >
            Allow Access
          </Button>
        </div>

        {/* Help Text */}
        <div className="mt-4 text-center">
          <p className="text-xs text-muted-foreground">
            If you accidentally denied access, click the camera icon in your browser's address bar
          </p>
        </div>
      </div>
    </div>
  );
};

export default PermissionPrompt;