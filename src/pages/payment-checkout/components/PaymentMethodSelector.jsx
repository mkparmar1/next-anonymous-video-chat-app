import React from 'react';
import { CreditCard, Smartphone, Wallet, Check } from 'lucide-react';
import { cn } from '../../../utils/cn';

const PaymentMethodSelector = ({ selectedMethod, onMethodChange }) => {
  const paymentMethods = [
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: <CreditCard className="w-5 h-5" />,
      description: 'Visa, Mastercard, American Express',
      popular: true
    },
    {
      id: 'apple_pay',
      name: 'Apple Pay',
      icon: <Smartphone className="w-5 h-5" />,
      description: 'Pay with Touch ID or Face ID'
    },
    {
      id: 'google_pay',
      name: 'Google Pay',
      icon: <Wallet className="w-5 h-5" />,
      description: 'Quick and secure payments'
    }
  ];

  return (
    <div className="bg-surface border rounded-xl p-6">
      <h2 className="text-xl font-semibold text-foreground mb-4">Payment Method</h2>
      <div className="space-y-3">
        {paymentMethods?.map((method) => (
          <label
            key={method?.id}
            className={cn(
              "flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-all duration-200",
              selectedMethod === method?.id
                ? "border-primary bg-primary/5" :"border-border hover:border-primary/50 hover:bg-primary/2"
            )}
          >
            <input
              type="radio"
              name="payment-method"
              value={method?.id}
              checked={selectedMethod === method?.id}
              onChange={(e) => onMethodChange(e?.target?.value)}
              className="sr-only"
            />
            
            <div className="flex-shrink-0 text-muted-foreground">
              {method?.icon}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-medium text-foreground">{method?.name}</span>
                {method?.popular && (
                  <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                    Popular
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground">{method?.description}</p>
            </div>
            
            {selectedMethod === method?.id && (
              <Check className="w-5 h-5 text-primary flex-shrink-0" />
            )}
          </label>
        ))}
      </div>
      <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-800">
          <span className="font-medium">Secure Payment:</span> All payments are processed securely through Stripe with industry-standard encryption.
        </p>
      </div>
    </div>
  );
};

export default PaymentMethodSelector;