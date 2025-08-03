import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env?.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env?.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Auth helpers
export const authHelpers = {
  async signUp(email, password, userData = {}) {
    const { data, error } = await supabase?.auth?.signUp({
      email,
      password,
      options: {
        data: userData
      }
    });
    return { data, error };
  },

  async signIn(email, password) {
    const { data, error } = await supabase?.auth?.signInWithPassword({
      email,
      password
    });
    return { data, error };
  },

  async signOut() {
    const { error } = await supabase?.auth?.signOut();
    return { error };
  },

  async getCurrentUser() {
    const { data: { user }, error } = await supabase?.auth?.getUser();
    return { user, error };
  },

  async getSession() {
    const { data: { session }, error } = await supabase?.auth?.getSession();
    return { session, error };
  }
};

// Coin system helpers
export const coinHelpers = {
  async getUserProfile(userId) {
    const { data, error } = await supabase?.from('user_profiles')?.select('*')?.eq('id', userId)?.single();
    return { data, error };
  },

  async canStartSession(userId, sessionType) {
    const { data, error } = await supabase?.rpc('can_start_session', {
      requesting_user_id: userId,
      session_type_param: sessionType
    });
    return { canStart: data, error };
  },

  async deductCoinsForSession(userId, cost) {
    const { data, error } = await supabase?.rpc('deduct_coins_for_session', {
      session_user_id: userId,
      cost
    });
    return { success: data, error };
  },

  async getPricingPlans() {
    const { data, error } = await supabase?.from('pricing_plans')?.select('*')?.eq('is_active', true)?.order('price_usd');
    return { data, error };
  },

  async createChatSession(userId, sessionType, interests = []) {
    const { data, error } = await supabase?.from('chat_sessions')?.insert({
        user_id: userId,
        session_type: sessionType,
        coin_cost: sessionType === 'video' ? 2 : 1,
        interests
      })?.select()?.single();
    return { data, error };
  },

  async endChatSession(sessionId, durationSeconds) {
    const { data, error } = await supabase?.from('chat_sessions')?.update({
        ended_at: new Date()?.toISOString(),
        duration_seconds: durationSeconds,
        is_active: false
      })?.eq('id', sessionId)?.select()?.single();
    return { data, error };
  },

  async getUserTransactions(userId, limit = 20) {
    const { data, error } = await supabase?.from('coin_transactions')?.select(`
        *,
        pricing_plans (
          name,
          plan_type
        )
      `)?.eq('user_id', userId)?.order('created_at', { ascending: false })?.limit(limit);
    return { data, error };
  },

  async getUserUsageAnalytics(userId, days = 30) {
    const { data, error } = await supabase?.from('usage_analytics')?.select('*')?.eq('user_id', userId)?.gte('date', new Date(Date.now() - days * 24 * 60 * 60 * 1000)?.toISOString()?.split('T')?.[0])?.order('date', { ascending: false });
    return { data, error };
  },

  async createStripeCheckout(planId, userId) {
    // This would call a Supabase Edge Function for Stripe integration
    const { data, error } = await supabase?.functions?.invoke('create-checkout-session', {
      body: { planId, userId }
    });
    return { data, error };
  }
};

export default supabase;