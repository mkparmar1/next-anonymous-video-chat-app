import React, { useRef, useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VideoFeed = ({ 
  isLocalVideo = false, 
  connectionStatus = 'connecting',
  onToggleCamera,
  isCameraOff = false,
  className = ""
}) => {
  const videoRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    // Mock video stream initialization
    if (videoRef?.current && !isLocalVideo) {
      // Simulate stranger video connection
      const canvas = document.createElement('canvas');
      const ctx = canvas?.getContext('2d');
      canvas.width = 640;
      canvas.height = 480;
      
      // Create gradient background for mock video
      const gradient = ctx?.createLinearGradient(0, 0, canvas?.width, canvas?.height);
      gradient?.addColorStop(0, '#667eea');
      gradient?.addColorStop(1, '#764ba2');
      ctx.fillStyle = gradient;
      ctx?.fillRect(0, 0, canvas?.width, canvas?.height);
      
      // Add mock user indicator
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.font = '24px Roboto';
      ctx.textAlign = 'center';
      ctx?.fillText('Stranger Video', canvas?.width / 2, canvas?.height / 2);
      
      const stream = canvas?.captureStream(30);
      videoRef.current.srcObject = stream;
    }
  }, [isLocalVideo, connectionStatus]);

  const handleFullscreenToggle = () => {
    if (!isLocalVideo) {
      setIsFullscreen(!isFullscreen);
    }
  };

  const getConnectionStatusOverlay = () => {
    if (connectionStatus === 'connecting') {
      return (
        <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col items-center justify-center text-white">
          <div className="animate-spin mb-4">
            <Icon name="Loader2" size={48} />
          </div>
          <h3 className="text-lg font-medium mb-2">Looking for a stranger...</h3>
          <p className="text-sm opacity-80">This may take a few moments</p>
        </div>
      );
    }
    
    if (connectionStatus === 'disconnected') {
      return (
        <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col items-center justify-center text-white">
          <Icon name="WifiOff" size={48} className="mb-4 opacity-60" />
          <h3 className="text-lg font-medium mb-2">Connection Lost</h3>
          <p className="text-sm opacity-80">Trying to reconnect...</p>
        </div>
      );
    }
    
    return null;
  };

  const getCameraOffOverlay = () => {
    if (isCameraOff) {
      return (
        <div className="absolute inset-0 bg-gray-900 flex flex-col items-center justify-center text-white">
          <Icon name="VideoOff" size={48} className="mb-4 opacity-60" />
          <p className="text-sm opacity-80">
            {isLocalVideo ? 'Your camera is off' : 'Stranger\'s camera is off'}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className={`relative bg-gray-900 rounded-lg overflow-hidden elevation-3 ${className}`}>
      {/* Video Element */}
      <video
        ref={videoRef}
        autoPlay
        muted={isLocalVideo}
        playsInline
        className="w-full h-full object-cover"
        onClick={handleFullscreenToggle}
      />
      
      {/* Connection Status Overlay */}
      {getConnectionStatusOverlay()}
      
      {/* Camera Off Overlay */}
      {getCameraOffOverlay()}
      
      {/* Local Video Controls */}
      {isLocalVideo && (
        <div className="absolute bottom-2 right-2">
          <Button
            variant="outline"
            size="icon"
            iconName={isCameraOff ? "VideoOff" : "Video"}
            onClick={onToggleCamera}
            className="bg-black bg-opacity-50 border-white border-opacity-30 text-white hover:bg-opacity-70"
          />
        </div>
      )}
      
      {/* Fullscreen Toggle for Stranger Video */}
      {!isLocalVideo && connectionStatus === 'connected' && (
        <div className="absolute top-2 right-2">
          <Button
            variant="ghost"
            size="icon"
            iconName={isFullscreen ? "Minimize2" : "Maximize2"}
            onClick={handleFullscreenToggle}
            className="bg-black bg-opacity-50 text-white hover:bg-opacity-70"
          />
        </div>
      )}
      
      {/* Connection Quality Indicator */}
      {!isLocalVideo && connectionStatus === 'connected' && (
        <div className="absolute top-2 left-2 flex items-center space-x-2 bg-black bg-opacity-50 rounded-full px-3 py-1">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-xs text-white">HD</span>
        </div>
      )}
      
      {/* Local Video Label */}
      {isLocalVideo && (
        <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 rounded px-2 py-1">
          <span className="text-xs text-white">You</span>
        </div>
      )}
    </div>
  );
};

export default VideoFeed;