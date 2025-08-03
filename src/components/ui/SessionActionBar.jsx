import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const SessionActionBar = ({
  onNext,
  onReport,
  onMute,
  onCamera,
  onDisconnect,
  connectionStatus = 'connected',
  isMuted = false,
  isCameraOff = false
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleNext = () => {
    onNext?.();
  };

  const handleReport = () => {
    onReport?.();
  };

  const handleMute = () => {
    onMute?.();
  };

  const handleCamera = () => {
    onCamera?.();
  };

  const handleDisconnect = () => {
    onDisconnect?.();
  };

  const getConnectionStatusColor = () => {
    switch (connectionStatus) {
      case 'connecting':
        return 'text-warning';
      case 'connected':
        return 'text-success';
      case 'disconnected':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const getConnectionStatusIcon = () => {
    switch (connectionStatus) {
      case 'connecting':
        return 'Loader2';
      case 'connected':
        return 'Wifi';
      case 'disconnected':
        return 'WifiOff';
      default:
        return 'Wifi';
    }
  };

  return (
    <>
      {/* Mobile Bottom Toolbar */}
      <div className="fixed bottom-0 left-0 right-0 z-900 bg-surface border-t border-border elevation-8 md:hidden">
        <div className="flex items-center justify-around px-4 py-3">
          {/* Connection Status */}
          <div className="flex flex-col items-center">
            <div className={`${getConnectionStatusColor()} ${connectionStatus === 'connecting' ? 'animate-spin' : ''}`}>
              <Icon name={getConnectionStatusIcon()} size={20} />
            </div>
            <span className="text-xs text-muted-foreground mt-1 capitalize">
              {connectionStatus}
            </span>
          </div>

          {/* Mute Button */}
          <Button
            variant={isMuted ? "destructive" : "outline"}
            size="icon"
            iconName={isMuted ? "MicOff" : "Mic"}
            onClick={handleMute}
            className="scale-press active:scale-press spring-transition"
          />

          {/* Camera Button */}
          <Button
            variant={isCameraOff ? "destructive" : "outline"}
            size="icon"
            iconName={isCameraOff ? "VideoOff" : "Video"}
            onClick={handleCamera}
            className="scale-press active:scale-press spring-transition"
          />

          {/* Next Button - Primary Action */}
          <Button
            variant="default"
            size="lg"
            iconName="SkipForward"
            onClick={handleNext}
            className="scale-press active:scale-press spring-transition"
          >
            Next
          </Button>

          {/* More Actions */}
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              iconName="MoreVertical"
              onClick={() => setIsExpanded(!isExpanded)}
            />
            
            {isExpanded && (
              <div className="absolute bottom-full right-0 mb-2 w-40 bg-popover border border-border rounded-lg elevation-6 py-2">
                <button
                  onClick={() => {
                    handleReport();
                    setIsExpanded(false);
                  }}
                  className="w-full px-4 py-2 text-left text-sm hover:bg-muted spring-transition flex items-center space-x-2"
                >
                  <Icon name="Flag" size={16} />
                  <span>Report</span>
                </button>
                <button
                  onClick={() => {
                    handleDisconnect();
                    setIsExpanded(false);
                  }}
                  className="w-full px-4 py-2 text-left text-sm hover:bg-muted spring-transition flex items-center space-x-2 text-destructive"
                >
                  <Icon name="PhoneOff" size={16} />
                  <span>Disconnect</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Desktop Floating Actions */}
      <div className="hidden md:block fixed bottom-6 right-6 z-900">
        <div className="flex flex-col space-y-3">
          {/* Connection Status Indicator */}
          <div className="bg-surface border border-border rounded-full px-3 py-2 elevation-3 flex items-center space-x-2">
            <div className={`${getConnectionStatusColor()} ${connectionStatus === 'connecting' ? 'animate-spin' : ''}`}>
              <Icon name={getConnectionStatusIcon()} size={16} />
            </div>
            <span className="text-sm text-muted-foreground capitalize">
              {connectionStatus}
            </span>
          </div>

          {/* Action Buttons Cluster */}
          <div className="flex flex-col space-y-2">
            {/* Secondary Actions */}
            <div className="flex space-x-2">
              <Button
                variant={isMuted ? "destructive" : "outline"}
                size="icon"
                iconName={isMuted ? "MicOff" : "Mic"}
                onClick={handleMute}
                className="elevation-3 scale-press active:scale-press spring-transition"
              />
              
              <Button
                variant={isCameraOff ? "destructive" : "outline"}
                size="icon"
                iconName={isCameraOff ? "VideoOff" : "Video"}
                onClick={handleCamera}
                className="elevation-3 scale-press active:scale-press spring-transition"
              />
              
              <Button
                variant="outline"
                size="icon"
                iconName="Flag"
                onClick={handleReport}
                className="elevation-3 scale-press active:scale-press spring-transition"
              />
            </div>

            {/* Primary Actions */}
            <div className="flex space-x-2">
              <Button
                variant="destructive"
                size="icon"
                iconName="PhoneOff"
                onClick={handleDisconnect}
                className="elevation-6 scale-press active:scale-press spring-transition"
              />
              
              <Button
                variant="default"
                iconName="SkipForward"
                iconPosition="right"
                onClick={handleNext}
                className="elevation-6 scale-press active:scale-press spring-transition"
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Backdrop */}
      {isExpanded && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-20 z-[-1] md:hidden"
          onClick={() => setIsExpanded(false)}
        />
      )}
    </>
  );
};

export default SessionActionBar;