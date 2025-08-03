import React from 'react';
import { Edit, Coins } from 'lucide-react';


const PlanSummaryCard = ({ plan, icon, onModify }) => {
  return (
    <div className="bg-surface border rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-foreground">Selected Plan</h2>
        <button
          onClick={onModify}
          className="flex items-center gap-2 text-primary hover:text-primary/80 text-sm font-medium transition-colors duration-200"
        >
          <Edit className="w-4 h-4" />
          Modify
        </button>
      </div>

      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 p-3 bg-primary/10 rounded-lg">
          {icon}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-foreground capitalize">
              {plan?.name || `${plan?.plan_type} Plan`}
            </h3>
            {plan?.is_popular && (
              <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full font-medium">
                Most Popular
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-2 mb-2">
            <Coins className="w-5 h-5 text-primary" />
            <span className="text-lg font-semibold text-foreground">
              {plan?.coin_amount} coins
            </span>
            {plan?.bonus_coins > 0 && (
              <span className="text-green-600 text-sm">
                +{plan?.bonus_coins} bonus
              </span>
            )}
          </div>
          
          <p className="text-muted-foreground text-sm mb-3">
            {plan?.description || `Get ${plan?.coin_amount} coins for unlimited chats and premium features.`}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-foreground">
              ${plan?.price_usd?.toFixed(2)}
            </div>
            <div className="text-sm text-muted-foreground">
              ~${(plan?.price_usd / plan?.coin_amount)?.toFixed(3)} per coin
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanSummaryCard;