import React from 'react';
import { Coins, Plus, CreditCard } from 'lucide-react';


const OrderSummary = ({ plan, currentBalance, processing }) => {
  const subtotal = plan?.price_usd || 0;
  const tax = subtotal * 0.08; // 8% tax estimate
  const total = subtotal + tax;
  const newBalance = currentBalance + (plan?.coin_amount || 0) + (plan?.bonus_coins || 0);

  return (
    <div className="bg-surface border rounded-xl p-6">
      <h2 className="text-xl font-semibold text-foreground mb-6">Order Summary</h2>
      
      {/* Current Balance */}
      <div className="mb-6 p-4 bg-primary/5 rounded-lg">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Current Balance</span>
          <div className="flex items-center gap-1">
            <Coins className="w-4 h-4 text-primary" />
            <span className="font-medium text-foreground">{currentBalance}</span>
          </div>
        </div>
      </div>

      {/* Plan Details */}
      <div className="space-y-4 mb-6">
        <div className="flex items-center justify-between">
          <span className="text-foreground capitalize">{plan?.plan_type} Plan</span>
          <span className="font-medium text-foreground">${subtotal?.toFixed(2)}</span>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Base Coins</span>
          <div className="flex items-center gap-1">
            <Coins className="w-3 h-3 text-primary" />
            <span>{plan?.coin_amount}</span>
          </div>
        </div>
        
        {plan?.bonus_coins > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-green-600">Bonus Coins</span>
            <div className="flex items-center gap-1">
              <Plus className="w-3 h-3 text-green-600" />
              <Coins className="w-3 h-3 text-green-600" />
              <span className="text-green-600">{plan?.bonus_coins}</span>
            </div>
          </div>
        )}
        
        <div className="border-t border-border pt-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="text-foreground">${subtotal?.toFixed(2)}</span>
          </div>
          
          <div className="flex items-center justify-between text-sm mt-2">
            <span className="text-muted-foreground">Tax (estimated)</span>
            <span className="text-foreground">${tax?.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Total */}
      <div className="border-t border-border pt-4 mb-6">
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-foreground">Total</span>
          <span className="text-lg font-bold text-foreground">${total?.toFixed(2)}</span>
        </div>
      </div>

      {/* New Balance Preview */}
      <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-green-800">New Balance</span>
          <div className="flex items-center gap-1">
            <Coins className="w-4 h-4 text-green-600" />
            <span className="font-bold text-green-800">{newBalance}</span>
          </div>
        </div>
        <p className="text-xs text-green-600 mt-1">
          After successful payment
        </p>
      </div>

      {/* Security Badge */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <CreditCard className="w-4 h-4" />
        <span>Secured by Stripe SSL</span>
      </div>
    </div>
  );
};

export default OrderSummary;