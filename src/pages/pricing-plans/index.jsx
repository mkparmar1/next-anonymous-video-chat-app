import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Crown, Zap, Shield, Star, Check, X, Coins, Users } from 'lucide-react';
import { coinHelpers } from '../../utils/supabase';
import { useAuth } from '../../contexts/AuthContext';
import TopNavigation from '../../components/ui/TopNavigation';

import PricingCard from './components/PricingCard';
import FAQSection from './components/FAQSection';
import TrustSignals from './components/TrustSignals';

const PricingPlans = () => {
  const navigate = useNavigate();
  const { user, userProfile, isPremium, coinBalance } = useAuth();
  const [pricingPlans, setPricingPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [processingPayment, setProcessingPayment] = useState(false);

  useEffect(() => {
    loadPricingPlans();
  }, []);

  const loadPricingPlans = async () => {
    try {
      const { data: plans, error } = await coinHelpers?.getPricingPlans();
      if (error) {
        console.error('Error loading pricing plans:', error);
      } else {
        setPricingPlans(plans || []);
      }
    } catch (error) {
      console.error('Error loading pricing plans:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChoosePlan = async (plan) => {
    if (!user) {
      navigate('/landing-page', { state: { showAuth: true } });
      return;
    }

    if (plan?.plan_type === 'free') {
      navigate('/usage-dashboard');
      return;
    }

    // Navigate to payment checkout instead of direct Stripe
    navigate('/payment-checkout', { state: { plan } });
  };

  const getPlanIcon = (planType) => {
    switch (planType) {
      case 'starter':
        return <Zap className="w-6 h-6" />;
      case 'popular':
        return <Crown className="w-6 h-6" />;
      case 'ultimate':
        return <Star className="w-6 h-6" />;
      default:
        return <Shield className="w-6 h-6" />;
    }
  };

  const getCurrentPlanBadge = (plan) => {
    if (userProfile?.plan_type === plan?.plan_type) {
      return (
        <div className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium">
          Current Plan
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <TopNavigation />
        <div className="pt-20 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Pricing Plans - AnonChat</title>
        <meta name="description" content="Choose the perfect plan for your anonymous chat experience. From free to premium options with coins and advanced features." />
      </Helmet>

      <TopNavigation />

      <div className="pt-20 pb-12">
        {/* Header Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-4">
            <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
              <Coins className="w-4 h-4" />
              Coin-Based System
            </span>
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Choose Your <span className="text-primary">AnonChat</span> Plan
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Start with our free plan or upgrade to premium for unlimited chats and exclusive features. 
            Each plan comes with coins for seamless chat experiences.
          </p>

          {/* Current Balance Display for Authenticated Users */}
          {user && (
            <div className="mb-8 p-4 bg-surface border rounded-xl max-w-md mx-auto">
              <div className="flex items-center justify-between">
                <div className="text-left">
                  <p className="text-sm text-muted-foreground">Current Balance</p>
                  <p className="text-2xl font-bold text-primary flex items-center gap-2">
                    <Coins className="w-5 h-5" />
                    {coinBalance} coins
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Plan</p>
                  <p className="text-lg font-semibold capitalize">
                    {userProfile?.plan_type || 'Free'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Pricing Cards */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {pricingPlans?.map((plan) => (
              <PricingCard
                key={plan?.id}
                plan={plan}
                onChoosePlan={handleChoosePlan}
                isCurrentPlan={userProfile?.plan_type === plan?.plan_type}
                isProcessing={processingPayment && selectedPlan?.id === plan?.id}
                icon={getPlanIcon(plan?.plan_type)}
                currentPlanBadge={getCurrentPlanBadge(plan)}
              />
            ))}
          </div>

          {/* Features Comparison Table */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-8">Feature Comparison</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-surface rounded-xl overflow-hidden shadow-lg">
                <thead>
                  <tr className="bg-primary/5">
                    <th className="text-left p-4 font-semibold">Features</th>
                    <th className="text-center p-4 font-semibold">Free</th>
                    <th className="text-center p-4 font-semibold">Starter</th>
                    <th className="text-center p-4 font-semibold">Popular</th>
                    <th className="text-center p-4 font-semibold">Ultimate</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-border">
                    <td className="p-4 font-medium">Monthly Chat Limit</td>
                    <td className="text-center p-4">15 chats</td>
                    <td className="text-center p-4">100+ coins</td>
                    <td className="text-center p-4">575+ coins</td>
                    <td className="text-center p-4">1200+ coins</td>
                  </tr>
                  <tr className="border-t border-border bg-primary/2">
                    <td className="p-4 font-medium">Video Chat Support</td>
                    <td className="text-center p-4"><Check className="w-5 h-5 text-green-500 mx-auto" /></td>
                    <td className="text-center p-4"><Check className="w-5 h-5 text-green-500 mx-auto" /></td>
                    <td className="text-center p-4"><Check className="w-5 h-5 text-green-500 mx-auto" /></td>
                    <td className="text-center p-4"><Check className="w-5 h-5 text-green-500 mx-auto" /></td>
                  </tr>
                  <tr className="border-t border-border">
                    <td className="p-4 font-medium">Priority Matching</td>
                    <td className="text-center p-4"><X className="w-5 h-5 text-red-400 mx-auto" /></td>
                    <td className="text-center p-4"><Check className="w-5 h-5 text-green-500 mx-auto" /></td>
                    <td className="text-center p-4"><Check className="w-5 h-5 text-green-500 mx-auto" /></td>
                    <td className="text-center p-4"><Check className="w-5 h-5 text-green-500 mx-auto" /></td>
                  </tr>
                  <tr className="border-t border-border bg-primary/2">
                    <td className="p-4 font-medium">Advanced Filters</td>
                    <td className="text-center p-4"><X className="w-5 h-5 text-red-400 mx-auto" /></td>
                    <td className="text-center p-4"><X className="w-5 h-5 text-red-400 mx-auto" /></td>
                    <td className="text-center p-4"><Check className="w-5 h-5 text-green-500 mx-auto" /></td>
                    <td className="text-center p-4"><Check className="w-5 h-5 text-green-500 mx-auto" /></td>
                  </tr>
                  <tr className="border-t border-border">
                    <td className="p-4 font-medium">Usage Analytics</td>
                    <td className="text-center p-4"><X className="w-5 h-5 text-red-400 mx-auto" /></td>
                    <td className="text-center p-4"><X className="w-5 h-5 text-red-400 mx-auto" /></td>
                    <td className="text-center p-4"><Check className="w-5 h-5 text-green-500 mx-auto" /></td>
                    <td className="text-center p-4"><Check className="w-5 h-5 text-green-500 mx-auto" /></td>
                  </tr>
                  <tr className="border-t border-border bg-primary/2">
                    <td className="p-4 font-medium">24/7 Priority Support</td>
                    <td className="text-center p-4"><X className="w-5 h-5 text-red-400 mx-auto" /></td>
                    <td className="text-center p-4"><X className="w-5 h-5 text-red-400 mx-auto" /></td>
                    <td className="text-center p-4"><X className="w-5 h-5 text-red-400 mx-auto" /></td>
                    <td className="text-center p-4"><Check className="w-5 h-5 text-green-500 mx-auto" /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Trust Signals */}
          <TrustSignals />

          {/* FAQ Section */}
          <FAQSection />
        </div>
      </div>
    </div>
  );
};

export default PricingPlans;