import React from 'react';
import Icon from '../../../components/AppIcon';

const ConnectionStatus = ({ 
  status = 'connecting',
  quality = 'good',
  duration = 0,
  className = ""
}) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'connecting':
        return {
          icon: 'Loader2',
          text: 'Connecting...',
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning/20',
          animate: 'animate-spin'
        };
      case 'connected':
        return {
          icon: 'Wifi',
          text: 'Connected',
          color: 'text-success',
          bgColor: 'bg-success/10',
          borderColor: 'border-success/20',
          animate: ''
        };
      case 'disconnected':
        return {
          icon: 'WifiOff',
          text: 'Disconnected',
          color: 'text-error',
          bgColor: 'bg-error/10',
          borderColor: 'border-error/20',
          animate: ''
        };
      case 'reconnecting':
        return {
          icon: 'RefreshCw',
          text: 'Reconnecting...',
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning/20',
          animate: 'animate-spin'
        };
      default:
        return {
          icon: 'Wifi',
          text: 'Unknown',
          color: 'text-muted-foreground',
          bgColor: 'bg-muted',
          borderColor: 'border-border',
          animate: ''
        };
    }
  };

  const getQualityConfig = () => {
    switch (quality) {
      case 'excellent':
        return { bars: 4, color: 'text-success' };
      case 'good':
        return { bars: 3, color: 'text-success' };
      case 'fair':
        return { bars: 2, color: 'text-warning' };
      case 'poor':
        return { bars: 1, color: 'text-error' };
      default:
        return { bars: 0, color: 'text-muted-foreground' };
    }
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins?.toString()?.padStart(2, '0')}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const statusConfig = getStatusConfig();
  const qualityConfig = getQualityConfig();

  return (
    <div className={`flex items-center space-x-4 ${className}`}>
      {/* Connection Status */}
      <div className={`flex items-center space-x-2 px-3 py-2 rounded-full border ${statusConfig?.bgColor} ${statusConfig?.borderColor}`}>
        <Icon 
          name={statusConfig?.icon} 
          size={16} 
          className={`${statusConfig?.color} ${statusConfig?.animate}`} 
        />
        <span className={`text-sm font-medium ${statusConfig?.color}`}>
          {statusConfig?.text}
        </span>
      </div>
      {/* Connection Quality */}
      {status === 'connected' && (
        <div className="flex items-center space-x-2">
          <div className="flex items-end space-x-1">
            {[1, 2, 3, 4]?.map((bar) => (
              <div
                key={bar}
                className={`w-1 rounded-full ${
                  bar <= qualityConfig?.bars 
                    ? `${qualityConfig?.color?.replace('text-', 'bg-')}` 
                    : 'bg-muted'
                }`}
                style={{ height: `${bar * 3 + 4}px` }}
              />
            ))}
          </div>
          <span className={`text-xs ${qualityConfig?.color}`}>
            {quality?.charAt(0)?.toUpperCase() + quality?.slice(1)}
          </span>
        </div>
      )}
      {/* Session Duration */}
      {status === 'connected' && duration > 0 && (
        <div className="flex items-center space-x-2 text-muted-foreground">
          <Icon name="Clock" size={14} />
          <span className="text-sm font-mono">
            {formatDuration(duration)}
          </span>
        </div>
      )}
    </div>
  );
};

export default ConnectionStatus;