import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase, authHelpers, coinHelpers } from '../utils/supabase';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState(null);

  useEffect(() => {
    // Get initial session
    authHelpers?.getSession()?.then(({ session: initialSession }) => {
      setSession(initialSession);
      setUser(initialSession?.user ?? null);
      if (initialSession?.user?.id) {
        fetchUserProfile(initialSession?.user?.id);
      } else {
        setLoading(false);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase?.auth?.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        
        if (session?.user?.id) {
          fetchUserProfile(session?.user?.id);
        } else {
          setUserProfile(null);
          setLoading(false);
        }
      }
    );

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const fetchUserProfile = async (userId) => {
    try {
      const { data: profile, error } = await coinHelpers?.getUserProfile(userId);
      if (error) {
        console.error('Error fetching user profile:', error);
      } else {
        setUserProfile(profile);
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email, password, userData = {}) => {
    setLoading(true);
    try {
      const { data, error } = await authHelpers?.signUp(email, password, userData);
      return { data, error };
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email, password) => {
    setLoading(true);
    try {
      const { data, error } = await authHelpers?.signIn(email, password);
      return { data, error };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    setLoading(true);
    try {
      const { error } = await authHelpers?.signOut();
      if (!error) {
        setUser(null);
        setUserProfile(null);
        setSession(null);
      }
      return { error };
    } finally {
      setLoading(false);
    }
  };

  const refreshUserProfile = async () => {
    if (user?.id) {
      await fetchUserProfile(user?.id);
    }
  };

  const canStartSession = async (sessionType) => {
    if (!user?.id) return { canStart: false, error: 'Not authenticated' };
    
    const { canStart, error } = await coinHelpers?.canStartSession(user?.id, sessionType);
    return { canStart, error };
  };

  const deductCoinsForSession = async (cost) => {
    if (!user?.id) return { success: false, error: 'Not authenticated' };
    
    const { success, error } = await coinHelpers?.deductCoinsForSession(user?.id, cost);
    if (success) {
      await refreshUserProfile(); // Refresh profile to update coin balance
    }
    return { success, error };
  };

  const value = {
    user,
    userProfile,
    session,
    loading,
    signUp,
    signIn,
    signOut,
    refreshUserProfile,
    canStartSession,
    deductCoinsForSession,
    // Convenience getters
    isAuthenticated: !!user,
    isPremium: userProfile?.role === 'premium',
    coinBalance: userProfile?.coin_balance ?? 0,
    monthlyChatsUsed: userProfile?.monthly_chats_used ?? 0,
    planType: userProfile?.plan_type ?? 'free'
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;