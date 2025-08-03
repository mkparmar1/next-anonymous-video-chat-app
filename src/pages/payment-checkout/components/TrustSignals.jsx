import React from 'react';
import { Shield, Lock, RefreshCw, Headphones } from 'lucide-react';

const TrustSignals = () => {
  const trustFeatures = [
    {
      icon: <Shield className="w-5 h-5 text-green-600" />,
      title: "256-bit SSL Encryption",
      description: "Your payment information is fully encrypted and secure"
    },
    {
      icon: <RefreshCw className="w-5 h-5 text-blue-600" />,
      title: "30-Day Money Back",
      description: "Not satisfied? Get a full refund within 30 days"
    },
    {
      icon: <Lock className="w-5 h-5 text-purple-600" />,
      title: "PCI DSS Compliant",
      description: "Meets the highest security standards for payment processing"
    },
    {
      icon: <Headphones className="w-5 h-5 text-orange-600" />,
      title: "24/7 Support",
      description: "Our team is here to help with any payment issues"
    }
  ];

  return (
    <div className="bg-surface border rounded-xl p-6">
      <h2 className="text-xl font-semibold text-foreground mb-4">Secure & Trusted</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {trustFeatures?.map((feature, index) => (
          <div key={index} className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-0.5">
              {feature?.icon}
            </div>
            <div>
              <h3 className="font-medium text-foreground text-sm">{feature?.title}</h3>
              <p className="text-xs text-muted-foreground mt-1">{feature?.description}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Shield className="w-3 h-3" />
            Stripe Verified
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Lock className="w-3 h-3" />
            Bank-Level Security
          </span>
        </div>
      </div>
    </div>
  );
};

export default TrustSignals;