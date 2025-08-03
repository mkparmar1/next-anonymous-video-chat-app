import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// Declare Deno global object for type safety
declare const Deno: {
  env: {
    get(key: string): string | undefined;
  };
};

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req?.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { planId, userId } = await req?.json();

    // Initialize Supabase client
    const supabaseClient = createClient(
      Deno?.env?.get('SUPABASE_URL') ?? '',
      Deno?.env?.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // Get pricing plan details
    const { data: plan, error: planError } = await supabaseClient?.from('pricing_plans')?.select('*')?.eq('id', planId)?.single();

    if (planError || !plan) {
      throw new Error('Plan not found');
    }

    // Get user profile
    const { data: userProfile, error: userError } = await supabaseClient?.from('user_profiles')?.select('email')?.eq('id', userId)?.single();

    if (userError || !userProfile) {
      throw new Error('User not found');
    }

    // Create Stripe checkout session
    const stripeKey = Deno?.env?.get('STRIPE_SECRET_KEY');
    if (!stripeKey) {
      throw new Error('Stripe key not configured');
    }

    const stripeUrl = 'https://api.stripe.com/v1/checkout/sessions';
    const totalCoins = plan?.coin_amount + (plan?.bonus_coins || 0);

    const stripeBody = new URLSearchParams({
      'payment_method_types[0]': 'card',
      'line_items[0][price_data][currency]': 'usd',
      'line_items[0][price_data][product_data][name]': plan.name,
      'line_items[0][price_data][product_data][description]': `${totalCoins} coins (${plan.coin_amount} base + ${plan.bonus_coins || 0} bonus)`,
      'line_items[0][price_data][unit_amount]': Math.round(plan.price_usd * 100).toString(),
      'line_items[0][quantity]': '1',
      'mode': 'payment',
      'success_url': `${req.headers.get('origin')}/usage-dashboard?session_id={CHECKOUT_SESSION_ID}`,
      'cancel_url': `${req.headers.get('origin')}/pricing-plans`,
      'customer_email': userProfile.email,
      'metadata[user_id]': userId,
      'metadata[plan_id]': planId,
      'metadata[coin_amount]': totalCoins.toString(),
    });

    const stripeResponse = await fetch(stripeUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stripeKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: stripeBody,
    });

    if (!stripeResponse?.ok) {
      const error = await stripeResponse?.text();
      throw new Error(`Stripe error: ${error}`);
    }

    const session = await stripeResponse?.json();

    // Store the pending transaction
    await supabaseClient?.from('coin_transactions')?.insert({
        user_id: userId,
        plan_id: planId,
        amount: totalCoins,
        transaction_type: 'purchase',
        status: 'pending',
        stripe_session_id: session?.id,
        metadata: {
          stripe_session_id: session?.id,
          plan_name: plan?.name
        }
      });

    return new Response(
      JSON.stringify({ url: session.url }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );

  } catch (error) {
    console.error('Error creating checkout session:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    );
  }
});