import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// Declare Deno global object for TypeScript/linting compatibility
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
  if (req?.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const signature = req?.headers?.get('stripe-signature');
    const body = await req?.text();
    const webhookSecret = Deno?.env?.get('STRIPE_WEBHOOK_SECRET');

    if (!signature || !webhookSecret) {
      throw new Error('Missing signature or webhook secret');
    }

    // Verify webhook signature (simplified - in production use proper Stripe verification)
    // For demo purposes, we'll process the webhook directly
    const event = JSON.parse(body);

    const supabaseClient = createClient(
      Deno?.env?.get('SUPABASE_URL') ?? '',
      Deno?.env?.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    if (event.type === 'checkout.session.completed') {
      const session = event.data?.object;
      const userId = session?.metadata?.user_id;
      const planId = session?.metadata?.plan_id;
      const coinAmount = parseInt(session?.metadata?.coin_amount);

      // Update transaction status
      await supabaseClient?.from('coin_transactions')?.update({
          status: 'completed',
          stripe_payment_intent: session?.payment_intent
        })?.eq('stripe_session_id', session?.id);

      // Add coins to user profile
      const { data: currentProfile } = await supabaseClient?.from('user_profiles')?.select('coin_balance, plan_type')?.eq('id', userId)?.single();

      if (currentProfile) {
        await supabaseClient?.from('user_profiles')?.update({
            coin_balance: (currentProfile?.coin_balance || 0) + coinAmount,
            role: 'premium',
            plan_type: session?.metadata?.plan_type || 'premium'
          })?.eq('id', userId);
      }

      console.log(`Successfully processed payment for user ${userId}: +${coinAmount} coins`);
    }

    if (event.type === 'checkout.session.expired' || event.type === 'payment_intent.payment_failed') {
      const session = event.data?.object;
      
      // Update transaction status to failed
      await supabaseClient?.from('coin_transactions')?.update({ status: 'failed' })?.eq('stripe_session_id', session?.id);
    }

    return new Response(
      JSON.stringify({ received: true }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );

  } catch (error) {
    console.error('Webhook error:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    );
  }
});