import React from 'react';
import { ShoppingCart, MessageCircle, Video, BarChart3 } from 'lucide-react';
import { cn } from '../../../utils/cn';

const QuickActions = ({ onBuyCoins, onStartChat, isPremium, coinBalance }) => {
  const actions = [
    {
      id: 'buy-coins',
      title: 'Buy More Coins',
      description: 'Purchase coin packages for unlimited chatting',
      icon: ShoppingCart,
      color: 'bg-primary text-primary-foreground hover:bg-primary/90',
      onClick: onBuyCoins,
      show: true
    },
    {
      id: 'start-chat',
      title: 'Start Chat Session',
      description: `Start a new chat (${coinBalance > 0 ? '1 coin' : 'Insufficient coins'})`,
      icon: MessageCircle,
      color: coinBalance > 0 
        ? 'bg-blue-600 text-white hover:bg-blue-700' :'bg-gray-300 text-gray-500 cursor-not-allowed',
      onClick: coinBalance > 0 ? onStartChat : undefined,
      show: true,
      disabled: coinBalance === 0
    },
    {
      id: 'start-video',
      title: 'Start Video Session',
      description: `Start a video chat (${coinBalance >= 2 ? '2 coins' : 'Insufficient coins'})`,
      icon: Video,
      color: coinBalance >= 2 
        ? 'bg-green-600 text-white hover:bg-green-700' :'bg-gray-300 text-gray-500 cursor-not-allowed',
      onClick: coinBalance >= 2 ? onStartChat : undefined,
      show: true,
      disabled: coinBalance < 2
    },
    {
      id: 'view-analytics',
      title: 'View Analytics',
      description: 'Access detailed usage analytics and insights',
      icon: BarChart3,
      color: 'bg-purple-600 text-white hover:bg-purple-700',
      onClick: () => {
        const analyticsTab = document.querySelector('[data-tab="analytics"]');
        analyticsTab?.click();
      },
      show: isPremium
    }
  ];

  const visibleActions = actions?.filter(action => action?.show);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Quick Actions</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleActions?.map((action) => {
          const IconComponent = action?.icon;
          return (
            <button
              key={action?.id}
              onClick={action?.onClick}
              disabled={action?.disabled}
              className={cn(
                "p-6 rounded-xl text-left transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                action?.color,
                action?.disabled && "cursor-not-allowed transform-none hover:scale-100"
              )}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <IconComponent className="w-8 h-8" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold mb-2">
                    {action?.title}
                  </h3>
                  <p className="text-sm opacity-90">
                    {action?.description}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Helpful Tips */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-3">💡 Tips for Better Experience</h3>
        <div className="space-y-2 text-sm text-blue-800">
          <p>• Chat sessions cost 1 coin, video sessions cost 2 coins</p>
          <p>• Premium users get bonus coins and priority matching</p>
          <p>• Your coins never expire - use them whenever you want</p>
          {!isPremium && (
            <p>• Free users get 15 chats per month, upgrade for unlimited access</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuickActions;