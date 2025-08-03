import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { ArrowLeft, Coins, CheckCircle, AlertCircle, Zap, Crown, Star } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { coinHelpers } from '../../utils/supabase';
import TopNavigation from '../../components/ui/TopNavigation';

import PlanSummaryCard from './components/PlanSummaryCard';
import PaymentMethodSelector from './components/PaymentMethodSelector';
import OrderSummary from './components/OrderSummary';
import TrustSignals from './components/TrustSignals';
import CheckoutForm from './components/CheckoutForm';

// Initialize Stripe
const stripePromise = loadStripe(import.meta.env?.VITE_STRIPE_PUBLISHABLE_KEY);

const PaymentCheckout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, userProfile, coinBalance, refreshUserProfile } = useAuth();
  
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [clientSecret, setClientSecret] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    // Get plan from navigation state or fetch default plan
    const planFromState = location?.state?.plan;
    if (planFromState) {
      setSelectedPlan(planFromState);
      initializePayment(planFromState);
    } else {
      // Redirect back to pricing if no plan selected
      navigate('/pricing-plans');
    }
    setLoading(false);
  }, [location?.state, navigate]);

  const initializePayment = async (plan) => {
    if (!user?.id || !plan?.id) return;

    try {
      setProcessing(true);
      const { data, error } = await coinHelpers?.createStripeCheckout(plan?.id, user?.id);
      
      if (error) {
        console.error('Payment initialization error:', error);
        return;
      }

      if (data?.client_secret) {
        setClientSecret(data?.client_secret);
      }
    } catch (error) {
      console.error('Payment initialization error:', error);
    } finally {
      setProcessing(false);
    }
  };

  const handlePaymentSuccess = async () => {
    setShowSuccess(true);
    await refreshUserProfile();
    
    // Redirect to dashboard after 3 seconds
    setTimeout(() => {
      navigate('/usage-dashboard', { 
        state: { message: 'Payment successful! Your coins have been added.' }
      });
    }, 3000);
  };

  const handleGoBack = () => {
    navigate('/pricing-plans');
  };

  const getPlanIcon = (planType) => {
    switch (planType) {
      case 'starter':
        return <Zap className="w-6 h-6 text-blue-500" />;
      case 'popular':
        return <Crown className="w-6 h-6 text-purple-500" />;
      case 'ultimate':
        return <Star className="w-6 h-6 text-yellow-500" />;
      default:
        return <Coins className="w-6 h-6 text-primary" />;
    }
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

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-background">
        <TopNavigation />
        <div className="pt-20 pb-12">
          <div className="max-w-md mx-auto px-4 text-center">
            <div className="bg-surface border rounded-xl p-8">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Payment Successful!
              </h2>
              <p className="text-muted-foreground mb-6">
                Your coins have been added to your account. Redirecting to dashboard...
              </p>
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!selectedPlan) {
    return (
      <div className="min-h-screen bg-background">
        <TopNavigation />
        <div className="pt-20 pb-12">
          <div className="max-w-md mx-auto px-4 text-center">
            <div className="bg-surface border rounded-xl p-8">
              <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-foreground mb-4">
                No Plan Selected
              </h2>
              <p className="text-muted-foreground mb-6">
                Please select a plan to continue with the payment.
              </p>
              <button
                onClick={handleGoBack}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-lg font-medium transition-colors duration-200"
              >
                Choose a Plan
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Payment Checkout - AnonChat</title>
        <meta name="description" content="Complete your coin package purchase securely with our encrypted payment system." />
      </Helmet>

      <TopNavigation />

      <div className="pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={handleGoBack}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4 transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Plans
            </button>
            
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Complete Your Purchase
            </h1>
            <p className="text-muted-foreground">
              Secure checkout powered by Stripe • SSL encrypted
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Plan Summary */}
              <PlanSummaryCard 
                plan={selectedPlan}
                icon={getPlanIcon(selectedPlan?.plan_type)}
                onModify={handleGoBack}
              />

              {/* Payment Method Selection */}
              <PaymentMethodSelector
                selectedMethod={paymentMethod}
                onMethodChange={setPaymentMethod}
              />

              {/* Stripe Elements Form */}
              {clientSecret && (
                <Elements 
                  stripe={stripePromise}
                  options={{
                    clientSecret,
                    appearance: {
                      theme: 'stripe',
                      variables: {
                        colorPrimary: '#3b82f6',
                      }
                    }
                  }}
                >
                  <CheckoutForm
                    clientSecret={clientSecret}
                    onSuccess={handlePaymentSuccess}
                    processing={processing}
                    setProcessing={setProcessing}
                  />
                </Elements>
              )}

              {/* Trust Signals */}
              <TrustSignals />
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <OrderSummary
                  plan={selectedPlan}
                  currentBalance={coinBalance}
                  processing={processing}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentCheckout;