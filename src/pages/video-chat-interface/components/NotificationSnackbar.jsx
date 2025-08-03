import React, { useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationSnackbar = ({ 
  notifications = [],
  onDismiss,
  className = ""
}) => {
  const [visibleNotifications, setVisibleNotifications] = useState([]);

  useEffect(() => {
    setVisibleNotifications(notifications);
  }, [notifications]);

  const handleDismiss = (notificationId) => {
    setVisibleNotifications(prev => 
      prev?.filter(notification => notification?.id !== notificationId)
    );
    onDismiss?.(notificationId);
  };

  const getNotificationConfig = (type) => {
    switch (type) {
      case 'success':
        return {
          icon: 'CheckCircle',
          bgColor: 'bg-success',
          textColor: 'text-success-foreground'
        };
      case 'error':
        return {
          icon: 'XCircle',
          bgColor: 'bg-error',
          textColor: 'text-error-foreground'
        };
      case 'warning':
        return {
          icon: 'AlertTriangle',
          bgColor: 'bg-warning',
          textColor: 'text-warning-foreground'
        };
      case 'info':
      default:
        return {
          icon: 'Info',
          bgColor: 'bg-primary',
          textColor: 'text-primary-foreground'
        };
    }
  };

  if (visibleNotifications?.length === 0) return null;

  return (
    <div className={`fixed top-20 left-1/2 transform -translate-x-1/2 z-1000 space-y-2 ${className}`}>
      {visibleNotifications?.map((notification) => {
        const config = getNotificationConfig(notification?.type);
        
        return (
          <div
            key={notification?.id}
            className={`flex items-center justify-between min-w-80 max-w-md px-4 py-3 rounded-lg elevation-6 ${config?.bgColor} ${config?.textColor} animate-in slide-in-from-top-2 duration-300`}
          >
            <div className="flex items-center space-x-3">
              <Icon name={config?.icon} size={20} />
              <div>
                <p className="font-medium text-sm">
                  {notification?.title}
                </p>
                {notification?.message && (
                  <p className="text-sm opacity-90 mt-1">
                    {notification?.message}
                  </p>
                )}
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              iconName="X"
              onClick={() => handleDismiss(notification?.id)}
              className={`${config?.textColor} hover:bg-white hover:bg-opacity-20 shrink-0 ml-2`}
            />
          </div>
        );
      })}
    </div>
  );
};

export default NotificationSnackbar;