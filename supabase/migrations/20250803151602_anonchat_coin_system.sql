-- AnonChat Coin-Based Pricing System Migration
-- Integration Type: Complete auth + monetization system
-- Dependencies: Fresh installation, no existing schema

-- 1. Core Types
CREATE TYPE public.user_role AS ENUM ('admin', 'premium', 'free');
CREATE TYPE public.plan_type AS ENUM ('free', 'starter', 'popular', 'ultimate');
CREATE TYPE public.session_type AS ENUM ('chat', 'video');
CREATE TYPE public.transaction_status AS ENUM ('pending', 'completed', 'failed', 'refunded');

-- 2. Core Tables
CREATE TABLE public.user_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id),
    email TEXT NOT NULL UNIQUE,
    full_name TEXT,
    role public.user_role DEFAULT 'free'::public.user_role,
    coin_balance INTEGER DEFAULT 15,
    plan_type public.plan_type DEFAULT 'free'::public.plan_type,
    monthly_chats_used INTEGER DEFAULT 0,
    monthly_reset_date TIMESTAMPTZ DEFAULT (date_trunc('month', CURRENT_TIMESTAMP) + interval '1 month'),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE public.pricing_plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    plan_type public.plan_type NOT NULL UNIQUE,
    coin_amount INTEGER NOT NULL,
    price_usd DECIMAL(10,2) NOT NULL,
    bonus_coins INTEGER DEFAULT 0,
    features JSONB NOT NULL DEFAULT '[]'::jsonb,
    is_popular BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE public.chat_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    session_type public.session_type NOT NULL,
    coin_cost INTEGER NOT NULL DEFAULT 1,
    duration_seconds INTEGER DEFAULT 0,
    partner_user_id UUID REFERENCES public.user_profiles(id) ON DELETE SET NULL,
    interests TEXT[] DEFAULT '{}',
    started_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    ended_at TIMESTAMPTZ,
    is_active BOOLEAN DEFAULT true
);

CREATE TABLE public.coin_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    plan_id UUID REFERENCES public.pricing_plans(id) ON DELETE SET NULL,
    amount INTEGER NOT NULL,
    transaction_type TEXT NOT NULL CHECK (transaction_type IN ('purchase', 'deduction', 'refund', 'bonus')),
    status public.transaction_status DEFAULT 'completed'::public.transaction_status,
    stripe_payment_intent TEXT,
    stripe_session_id TEXT,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE public.usage_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    chat_sessions INTEGER DEFAULT 0,
    video_sessions INTEGER DEFAULT 0,
    coins_spent INTEGER DEFAULT 0,
    session_duration_minutes INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, date)
);

-- 3. Indexes
CREATE INDEX idx_user_profiles_email ON public.user_profiles(email);
CREATE INDEX idx_user_profiles_role ON public.user_profiles(role);
CREATE INDEX idx_user_profiles_plan_type ON public.user_profiles(plan_type);
CREATE INDEX idx_chat_sessions_user_id ON public.chat_sessions(user_id);
CREATE INDEX idx_chat_sessions_started_at ON public.chat_sessions(started_at);
CREATE INDEX idx_coin_transactions_user_id ON public.coin_transactions(user_id);
CREATE INDEX idx_coin_transactions_created_at ON public.coin_transactions(created_at);
CREATE INDEX idx_usage_analytics_user_date ON public.usage_analytics(user_id, date);

-- 4. Helper Functions
CREATE OR REPLACE FUNCTION public.can_start_session(requesting_user_id UUID, session_type_param public.session_type)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    user_record RECORD;
    monthly_limit INTEGER;
BEGIN
    SELECT * INTO user_record 
    FROM public.user_profiles 
    WHERE id = requesting_user_id;
    
    IF NOT FOUND THEN
        RETURN false;
    END IF;
    
    -- Premium users have unlimited access
    IF user_record.role = 'premium' THEN
        RETURN true;
    END IF;
    
    -- Free users have monthly limits
    monthly_limit := CASE 
        WHEN session_type_param = 'video' THEN 10
        ELSE 15
    END;
    
    RETURN user_record.monthly_chats_used < monthly_limit;
END;
$$;

CREATE OR REPLACE FUNCTION public.deduct_coins_for_session(session_user_id UUID, cost INTEGER)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    user_balance INTEGER;
BEGIN
    SELECT coin_balance, monthly_chats_used 
    INTO user_balance 
    FROM public.user_profiles 
    WHERE id = session_user_id;
    
    IF user_balance >= cost THEN
        UPDATE public.user_profiles 
        SET 
            coin_balance = coin_balance - cost,
            monthly_chats_used = monthly_chats_used + 1,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = session_user_id;
        
        INSERT INTO public.coin_transactions (user_id, amount, transaction_type)
        VALUES (session_user_id, -cost, 'deduction');
        
        RETURN true;
    END IF;
    
    RETURN false;
END;
$$;

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO public.user_profiles (id, email, full_name, role)
    VALUES (
        NEW.id, 
        NEW.email, 
        COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
        COALESCE(NEW.raw_user_meta_data->>'role', 'free')::public.user_role
    );
    RETURN NEW;
END;
$$;

-- 5. RLS Setup
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pricing_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coin_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usage_analytics ENABLE ROW LEVEL SECURITY;

-- 6. RLS Policies
CREATE POLICY "users_manage_own_user_profiles"
ON public.user_profiles
FOR ALL
TO authenticated
USING (id = auth.uid())
WITH CHECK (id = auth.uid());

CREATE POLICY "public_can_read_pricing_plans"
ON public.pricing_plans
FOR SELECT
TO public
USING (is_active = true);

CREATE POLICY "users_manage_own_chat_sessions"
ON public.chat_sessions
FOR ALL
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

CREATE POLICY "users_manage_own_coin_transactions"
ON public.coin_transactions
FOR ALL
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

CREATE POLICY "users_manage_own_usage_analytics"
ON public.usage_analytics
FOR ALL
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- 7. Triggers
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 8. Mock Data
DO $$
DECLARE
    user1_auth_id UUID := gen_random_uuid();
    user2_auth_id UUID := gen_random_uuid();
    starter_plan_id UUID := gen_random_uuid();
    popular_plan_id UUID := gen_random_uuid();
    ultimate_plan_id UUID := gen_random_uuid();
BEGIN
    -- Create auth users
    INSERT INTO auth.users (
        id, instance_id, aud, role, email, encrypted_password, email_confirmed_at,
        created_at, updated_at, raw_user_meta_data, raw_app_meta_data,
        is_sso_user, is_anonymous, confirmation_token, confirmation_sent_at,
        recovery_token, recovery_sent_at, email_change_token_new, email_change,
        email_change_sent_at, email_change_token_current, email_change_confirm_status,
        reauthentication_token, reauthentication_sent_at, phone, phone_change,
        phone_change_token, phone_change_sent_at
    ) VALUES
        (user1_auth_id, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'demo@anonchat.com', crypt('demo123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Demo User"}'::jsonb, '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null),
        (user2_auth_id, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'premium@anonchat.com', crypt('premium123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Premium User"}'::jsonb, '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null);

    -- Create pricing plans
    INSERT INTO public.pricing_plans (id, name, plan_type, coin_amount, price_usd, bonus_coins, features, is_popular) VALUES
        (gen_random_uuid(), 'Free Plan', 'free', 0, 0.00, 0, '["15 chats per month", "Basic matching", "Standard support"]'::jsonb, false),
        (starter_plan_id, 'Starter Pack', 'starter', 100, 9.99, 10, '["100 coins + 10 bonus", "Priority matching", "Chat history", "Email support"]'::jsonb, false),
        (popular_plan_id, 'Popular Pack', 'popular', 500, 39.99, 75, '["500 coins + 75 bonus", "Premium matching", "Advanced filters", "Priority support", "Monthly analytics"]'::jsonb, true),
        (ultimate_plan_id, 'Ultimate Pack', 'ultimate', 1000, 69.99, 200, '["1000 coins + 200 bonus", "Unlimited features", "VIP matching", "24/7 priority support", "Advanced analytics", "Custom interests"]'::jsonb, false);

    -- Create sample chat sessions
    INSERT INTO public.chat_sessions (user_id, session_type, coin_cost, duration_seconds, interests) VALUES
        (user1_auth_id, 'chat', 1, 1800, '{"technology", "gaming"}'),
        (user1_auth_id, 'video', 2, 2400, '{"music", "movies"}'),
        (user2_auth_id, 'chat', 1, 3600, '{"travel", "food"}');

    -- Create sample coin transactions
    INSERT INTO public.coin_transactions (user_id, plan_id, amount, transaction_type, status) VALUES
        (user2_auth_id, popular_plan_id, 575, 'purchase', 'completed'),
        (user1_auth_id, NULL, -1, 'deduction', 'completed'),
        (user1_auth_id, NULL, -2, 'deduction', 'completed');

    -- Update user profiles with premium status
    UPDATE public.user_profiles SET 
        role = 'premium',
        plan_type = 'popular',
        coin_balance = 572,
        monthly_chats_used = 5
    WHERE id = user2_auth_id;

END $$;