import React, { useState } from 'react';
import {
  PaymentElement,
  useStripe,
  useElements
} from '@stripe/react-stripe-js';
import { CreditCard, Loader } from 'lucide-react';
import { cn } from '../../../utils/cn';

const CheckoutForm = ({ clientSecret, onSuccess, processing, setProcessing }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setProcessing(true);
    setErrorMessage('');

    const { error } = await stripe?.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location?.origin}/payment-success`,
      },
      redirect: 'if_required'
    });

    if (error) {
      setErrorMessage(error?.message);
      setProcessing(false);
    } else {
      // Payment succeeded
      onSuccess();
    }
  };

  return (
    <div className="bg-surface border rounded-xl p-6">
      <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
        <CreditCard className="w-5 h-5" />
        Payment Details
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="p-4 border rounded-lg bg-background">
          <PaymentElement 
            options={{
              layout: 'tabs',
              paymentMethodOrder: ['card', 'apple_pay', 'google_pay']
            }}
          />
        </div>

        {errorMessage && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-800">{errorMessage}</p>
          </div>
        )}

        <div className="space-y-4">
          <button
            type="submit"
            disabled={!stripe || processing}
            className={cn(
              "w-full flex items-center justify-center gap-2 px-6 py-4 rounded-lg font-semibold text-lg transition-all duration-200",
              processing
                ? "bg-muted text-muted-foreground cursor-not-allowed"
                : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl"
            )}
          >
            {processing ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Processing Payment...
              </>
            ) : (
              <>
                <CreditCard className="w-5 h-5" />
                Complete Purchase
              </>
            )}
          </button>

          <div className="text-center">
            <p className="text-xs text-muted-foreground">
              By completing your purchase, you agree to our{' '}
              <a href="/terms" className="text-primary hover:underline">Terms of Service</a>
              {' '}and{' '}
              <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CheckoutForm;