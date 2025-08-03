import React from 'react';
import { Shield, Lock, CreditCard, RefreshCw } from 'lucide-react';

const TrustSignals = () => {
  const trustItems = [
    {
      icon: Shield,
      title: "30-Day Guarantee",
      description: "Full money-back guarantee on all premium plans"
    },
    {
      icon: Lock,
      title: "Secure Payments",
      description: "PCI DSS compliant payment processing with Stripe"
    },
    {
      icon: CreditCard,
      title: "No Hidden Fees",
      description: "Transparent pricing with no surprise charges"
    },
    {
      icon: RefreshCw,
      title: "Cancel Anytime",
      description: "Change or cancel your plan whenever you want"
    }
  ];

  return (
    <div className="mb-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {trustItems?.map((item, index) => {
          const IconComponent = item?.icon;
          return (
            <div
              key={index}
              className="text-center p-6 bg-surface border border-border rounded-lg"
            >
              <div className="w-12 h-12 mx-auto mb-4 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <IconComponent className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                {item?.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {item?.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TrustSignals;