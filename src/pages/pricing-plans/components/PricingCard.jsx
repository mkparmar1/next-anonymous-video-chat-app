import React from 'react';
import { Check, Loader2 } from 'lucide-react';
import { cn } from '../../../utils/cn';

const PricingCard = ({ 
  plan, 
  onChoosePlan, 
  isCurrentPlan, 
  isProcessing, 
  icon, 
  currentPlanBadge 
}) => {
  const isPopular = plan?.is_popular;
  const isFree = plan?.plan_type === 'free';
  
  const features = plan?.features ? JSON.parse(plan?.features) : [];

  const handleChoosePlan = () => {
    if (isProcessing || isCurrentPlan) return;
    onChoosePlan?.(plan);
  };

  const getButtonText = () => {
    if (isProcessing) return 'Processing...';
    if (isCurrentPlan) return 'Current Plan';
    if (isFree) return 'Get Started Free';
    return 'Choose Plan';
  };

  const getButtonVariant = () => {
    if (isCurrentPlan) return 'secondary';
    if (isFree) return 'outline';
    return 'primary';
  };

  return (
    <div className={cn(
      "relative bg-surface border rounded-2xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl",
      isPopular && "border-primary shadow-primary/20 scale-105",
      isCurrentPlan && "ring-2 ring-green-500"
    )}>
      {/* Popular Badge */}
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
            Most Popular
          </span>
        </div>
      )}

      {/* Current Plan Badge */}
      {currentPlanBadge}

      {/* Plan Header */}
      <div className="text-center mb-6">
        <div className={cn(
          "w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center",
          isFree ? "bg-gray-100 text-gray-600" : "bg-primary/10 text-primary"
        )}>
          {icon}
        </div>
        
        <h3 className="text-xl font-bold text-foreground mb-2">
          {plan?.name}
        </h3>

        <div className="mb-4">
          {isFree ? (
            <div className="text-3xl font-bold text-foreground">Free</div>
          ) : (
            <div className="flex items-baseline justify-center">
              <span className="text-3xl font-bold text-foreground">
                ${plan?.price_usd}
              </span>
              <span className="text-muted-foreground ml-1">/month</span>
            </div>
          )}
        </div>

        {!isFree && (
          <div className="bg-primary/5 rounded-lg p-3 mb-4">
            <div className="text-lg font-semibold text-primary">
              {plan?.coin_amount + (plan?.bonus_coins || 0)} coins
            </div>
            <div className="text-sm text-muted-foreground">
              {plan?.coin_amount} base + {plan?.bonus_coins || 0} bonus
            </div>
          </div>
        )}
      </div>

      {/* Features List */}
      <div className="space-y-3 mb-8">
        {features?.map((feature, index) => (
          <div key={index} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
            <span className="text-sm text-muted-foreground">{feature}</span>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <button
        onClick={handleChoosePlan}
        disabled={isProcessing || isCurrentPlan}
        className={cn(
          "w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2",
          getButtonVariant() === 'primary' && "bg-primary text-primary-foreground hover:bg-primary/90",
          getButtonVariant() === 'outline' && "border border-border bg-transparent hover:bg-surface",
          getButtonVariant() === 'secondary' && "bg-green-500 text-white cursor-default",
          (isProcessing || isCurrentPlan) && "opacity-60 cursor-not-allowed"
        )}
      >
        {isProcessing && <Loader2 className="w-4 h-4 animate-spin" />}
        {getButtonText()}
      </button>

      {/* Money Back Guarantee */}
      {!isFree && (
        <div className="text-center mt-4">
          <p className="text-xs text-muted-foreground">
            30-day money back guarantee
          </p>
        </div>
      )}
    </div>
  );
};

export default PricingCard;