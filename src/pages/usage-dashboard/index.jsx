import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Coins, TrendingUp, Calendar, MessageCircle, BarChart3 } from 'lucide-react';
import { coinHelpers } from '../../utils/supabase';
import { useAuth } from '../../contexts/AuthContext';
import TopNavigation from '../../components/ui/TopNavigation';
import { cn } from '../../utils/cn';
import UsageMetrics from './components/UsageMetrics';
import TransactionHistory from './components/TransactionHistory';
import UsageChart from './components/UsageChart';
import QuickActions from './components/QuickActions';
import UsageAlerts from './components/UsageAlerts';

const UsageDashboard = () => {
  const navigate = useNavigate();
  const { 
    user, 
    userProfile, 
    isPremium, 
    coinBalance, 
    monthlyChatsUsed, 
    planType,
    refreshUserProfile 
  } = useAuth();

  const [transactions, setTransactions] = useState([]);
  const [usageAnalytics, setUsageAnalytics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!user) {
      navigate('/landing-page', { state: { showAuth: true } });
      return;
    }

    loadDashboardData();
  }, [user, navigate]);

  const loadDashboardData = async () => {
    if (!user?.id) return;

    setLoading(true);
    try {
      // Load transactions and usage analytics
      const [transactionsResult, analyticsResult] = await Promise.all([
        coinHelpers?.getUserTransactions(user?.id, 20),
        coinHelpers?.getUserUsageAnalytics(user?.id, 30)
      ]);

      if (transactionsResult?.data) {
        setTransactions(transactionsResult?.data);
      }

      if (analyticsResult?.data) {
        setUsageAnalytics(analyticsResult?.data);
      }

      // Refresh user profile to get latest data
      await refreshUserProfile();
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getDaysUntilReset = () => {
    if (!userProfile?.monthly_reset_date) return 0;
    
    const resetDate = new Date(userProfile.monthly_reset_date);
    const today = new Date();
    const diffTime = resetDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return Math.max(0, diffDays);
  };

  const getUsagePercentage = () => {
    if (isPremium) return 0; // Premium users have unlimited
    
    const limit = planType === 'free' ? 15 : 100;
    return Math.min(100, (monthlyChatsUsed / limit) * 100);
  };

  const getUsageColor = () => {
    const percentage = getUsagePercentage();
    if (percentage >= 90) return 'text-red-500';
    if (percentage >= 70) return 'text-yellow-500';
    return 'text-green-500';
  };

  const getTotalSpentThisMonth = () => {
    const thisMonth = new Date()?.getMonth();
    const thisYear = new Date()?.getFullYear();
    
    return transactions
      ?.filter(transaction => {
        const transactionDate = new Date(transaction?.created_at);
        return transactionDate?.getMonth() === thisMonth && 
               transactionDate?.getFullYear() === thisYear &&
               transaction?.transaction_type === 'deduction';
      })
      ?.reduce((total, transaction) => total + Math.abs(transaction?.amount || 0), 0) || 0;
  };

  const handleBuyCoins = () => {
    navigate('/pricing-plans');
  };

  const handleStartChat = () => {
    navigate('/video-chat-interface');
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
        <title>Usage Dashboard - AnonChat</title>
        <meta name="description" content="Track your chat usage, coin balance, and session analytics on AnonChat." />
      </Helmet>
      <TopNavigation />
      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
              Usage Dashboard
            </h1>
            <p className="text-muted-foreground">
              Track your chat activity, manage your coins, and view detailed analytics
            </p>
          </div>

          {/* Quick Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Coin Balance */}
            <div className="bg-surface border border-border rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                  <Coins className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium text-muted-foreground capitalize">
                  {planType} Plan
                </span>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-foreground">{coinBalance}</p>
                <p className="text-sm text-muted-foreground">Available Coins</p>
              </div>
            </div>

            {/* Monthly Usage */}
            <div className="bg-surface border border-border rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <span className={cn("text-sm font-medium", getUsageColor())}>
                  {getUsagePercentage()?.toFixed(0)}%
                </span>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-foreground">
                  {monthlyChatsUsed}
                  {!isPremium && <span className="text-base text-muted-foreground">/15</span>}
                </p>
                <p className="text-sm text-muted-foreground">
                  {isPremium ? 'Chats This Month' : 'Monthly Chats Used'}
                </p>
              </div>
              {!isPremium && (
                <div className="mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={cn(
                        "h-2 rounded-full transition-all duration-300",
                        getUsagePercentage() >= 90 ? "bg-red-500" : 
                        getUsagePercentage() >= 70 ? "bg-yellow-500" : "bg-green-500"
                      )}
                      style={{ width: `${getUsagePercentage()}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>

            {/* Coins Spent */}
            <div className="bg-surface border border-border rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6" />
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-foreground">{getTotalSpentThisMonth()}</p>
                <p className="text-sm text-muted-foreground">Coins Spent This Month</p>
              </div>
            </div>

            {/* Days Until Reset */}
            <div className="bg-surface border border-border rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6" />
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-foreground">
                  {isPremium ? '∞' : getDaysUntilReset()}
                </p>
                <p className="text-sm text-muted-foreground">
                  {isPremium ? 'Unlimited Access' : 'Days Until Reset'}
                </p>
              </div>
            </div>
          </div>

          {/* Usage Alerts */}
          <UsageAlerts 
            userProfile={userProfile}
            isPremium={isPremium}
            usagePercentage={getUsagePercentage()}
            onBuyCoins={handleBuyCoins}
          />

          {/* Tab Navigation */}
          <div className="mb-8">
            <div className="border-b border-border">
              <nav className="flex space-x-8" aria-label="Tabs">
                {[
                  { id: 'overview', name: 'Overview', icon: BarChart3 },
                  { id: 'transactions', name: 'Transactions', icon: Coins },
                  { id: 'analytics', name: 'Analytics', icon: TrendingUp }
                ]?.map((tab) => {
                  const IconComponent = tab?.icon;
                  return (
                    <button
                      key={tab?.id}
                      onClick={() => setActiveTab(tab?.id)}
                      className={cn(
                        "flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors",
                        activeTab === tab?.id
                          ? "border-primary text-primary" :"border-transparent text-muted-foreground hover:text-foreground hover:border-gray-300"
                      )}
                    >
                      <IconComponent className="w-4 h-4" />
                      {tab?.name}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Tab Content */}
          <div className="space-y-8">
            {activeTab === 'overview' && (
              <>
                <UsageMetrics userProfile={userProfile} usageAnalytics={usageAnalytics} />
                <QuickActions 
                  onBuyCoins={handleBuyCoins}
                  onStartChat={handleStartChat}
                  isPremium={isPremium}
                  coinBalance={coinBalance}
                />
              </>
            )}

            {activeTab === 'transactions' && (
              <TransactionHistory transactions={transactions} />
            )}

            {activeTab === 'analytics' && (
              <UsageChart usageAnalytics={usageAnalytics} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UsageDashboard;