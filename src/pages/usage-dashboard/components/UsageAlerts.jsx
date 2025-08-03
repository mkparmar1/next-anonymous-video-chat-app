import React from 'react';
import { AlertTriangle, Info, Crown } from 'lucide-react';
import { cn } from '../../../utils/cn';

const UsageAlerts = ({ userProfile, isPremium, usagePercentage, onBuyCoins }) => {
  const getAlerts = () => {
    const alerts = [];
    
    // Low coin balance alert
    if (userProfile?.coin_balance <= 5 && userProfile?.coin_balance > 0) {
      alerts?.push({
        type: 'warning',
        icon: AlertTriangle,
        title: 'Low Coin Balance',
        message: `You have ${userProfile?.coin_balance} coins remaining. Consider purchasing more to continue chatting.`,
        action: {
          text: 'Buy Coins',
          onClick: onBuyCoins
        }
      });
    }

    // No coins alert
    if (userProfile?.coin_balance === 0) {
      alerts?.push({
        type: 'error',
        icon: AlertTriangle,
        title: 'No Coins Remaining',
        message: 'You have no coins left. Purchase a coin package to continue using AnonChat.',
        action: {
          text: 'Buy Coins Now',
          onClick: onBuyCoins
        }
      });
    }

    // Free user approaching limit
    if (!isPremium && usagePercentage >= 80) {
      alerts?.push({
        type: 'warning',
        icon: AlertTriangle,
        title: 'Approaching Monthly Limit',
        message: `You've used ${usagePercentage?.toFixed(0)}% of your monthly free chats. Upgrade to premium for unlimited access.`,
        action: {
          text: 'Upgrade Now',
          onClick: onBuyCoins
        }
      });
    }

    // Free user limit reached
    if (!isPremium && usagePercentage >= 100) {
      alerts?.push({
        type: 'error',
        icon: AlertTriangle,
        title: 'Monthly Limit Reached',
        message: 'You have reached your monthly free chat limit. Upgrade to premium or wait for next month\'s reset.',
        action: {
          text: 'Upgrade to Premium',
          onClick: onBuyCoins
        }
      });
    }

    // Premium user benefits reminder
    if (isPremium && userProfile?.coin_balance > 100) {
      alerts?.push({
        type: 'success',
        icon: Crown,
        title: 'Premium Benefits Active',
        message: 'You\'re enjoying unlimited chats, priority matching, and advanced features as a premium user.',
        action: null
      });
    }

    // First time user tip
    if (userProfile?.coin_balance === 15 && userProfile?.monthly_chats_used === 0) {
      alerts?.push({
        type: 'info',
        icon: Info,
        title: 'Welcome to AnonChat!',
        message: 'You have 15 free chats this month. Each chat session costs 1 coin, video sessions cost 2 coins.',
        action: null
      });
    }

    return alerts;
  };

  const alerts = getAlerts();

  if (!alerts?.length) {
    return null;
  }

  const getAlertStyle = (type) => {
    switch (type) {
      case 'error':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'success':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'info':
      default:
        return 'bg-blue-50 border-blue-200 text-blue-800';
    }
  };

  const getIconStyle = (type) => {
    switch (type) {
      case 'error':
        return 'text-red-600';
      case 'warning':
        return 'text-yellow-600';
      case 'success':
        return 'text-green-600';
      case 'info':
      default:
        return 'text-blue-600';
    }
  };

  const getActionStyle = (type) => {
    switch (type) {
      case 'error':
        return 'bg-red-600 hover:bg-red-700 text-white';
      case 'warning':
        return 'bg-yellow-600 hover:bg-yellow-700 text-white';
      case 'success':
        return 'bg-green-600 hover:bg-green-700 text-white';
      case 'info':
      default:
        return 'bg-blue-600 hover:bg-blue-700 text-white';
    }
  };

  return (
    <div className="space-y-4 mb-8">
      {alerts?.map((alert, index) => {
        const IconComponent = alert?.icon;
        return (
          <div
            key={index}
            className={cn(
              "border rounded-xl p-4",
              getAlertStyle(alert?.type) 
            )}
          >
            <div className="flex items-start gap-4">
              <div className={cn("flex-shrink-0 mt-0.5", getIconStyle(alert?.type))}>
                <IconComponent className="w-5 h-5" />
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold mb-1">
                  {alert?.title}
                </h3>
                <p className="text-sm mb-3">
                  {alert?.message}
                </p>
                
                {alert?.action && (
                  <button
                    onClick={alert.action?.onClick}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                      getActionStyle(alert?.type)
                    )}
                  >
                    {alert.action?.text}
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default UsageAlerts;