import React from 'react';
import { Video, MessageCircle, Clock, Calendar } from 'lucide-react';
import { format } from 'date-fns';

const UsageMetrics = ({ userProfile, usageAnalytics }) => {
  const getLast7DaysStats = () => {
    const last7Days = usageAnalytics?.slice(0, 7) || [];
    const totalChats = last7Days?.reduce((sum, day) => sum + (day?.chat_sessions || 0), 0);
    const totalVideos = last7Days?.reduce((sum, day) => sum + (day?.video_sessions || 0), 0);
    const totalMinutes = last7Days?.reduce((sum, day) => sum + (day?.session_duration_minutes || 0), 0);
    const totalCoinsSpent = last7Days?.reduce((sum, day) => sum + (day?.coins_spent || 0), 0);

    return {
      totalChats,
      totalVideos,
      totalMinutes,
      totalCoinsSpent,
      avgSessionLength: totalChats + totalVideos > 0 ? totalMinutes / (totalChats + totalVideos) : 0
    };
  };

  const getBusiestDay = () => {
    if (!usageAnalytics?.length) return null;
    
    return usageAnalytics?.reduce((busiest, current) => {
      const currentTotal = (current?.chat_sessions || 0) + (current?.video_sessions || 0);
      const busiestTotal = (busiest?.chat_sessions || 0) + (busiest?.video_sessions || 0);
      return currentTotal > busiestTotal ? current : busiest;
    });
  };

  const getUsageStreak = () => {
    if (!usageAnalytics?.length) return 0;
    
    let streak = 0;
    for (const day of usageAnalytics) {
      const totalSessions = (day?.chat_sessions || 0) + (day?.video_sessions || 0);
      if (totalSessions > 0) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  };

  const stats = getLast7DaysStats();
  const busiestDay = getBusiestDay();
  const usageStreak = getUsageStreak();

  const metricCards = [
    {
      title: "Total Chat Sessions",
      value: stats?.totalChats,
      icon: MessageCircle,
      color: "bg-blue-100 text-blue-600",
      description: "Last 7 days"
    },
    {
      title: "Total Video Sessions", 
      value: stats?.totalVideos,
      icon: Video,
      color: "bg-green-100 text-green-600", 
      description: "Last 7 days"
    },
    {
      title: "Total Session Time",
      value: `${Math.round(stats?.totalMinutes)} min`,
      icon: Clock,
      color: "bg-purple-100 text-purple-600",
      description: "Last 7 days"
    },
    {
      title: "Usage Streak",
      value: `${usageStreak} day${usageStreak !== 1 ? 's' : ''}`,
      icon: Calendar,
      color: "bg-orange-100 text-orange-600",
      description: "Consecutive active days"
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6">Usage Overview</h2>
        
        {/* Metric Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metricCards?.map((metric, index) => {
            const IconComponent = metric?.icon;
            return (
              <div key={index} className="bg-surface border border-border rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${metric?.color}`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-foreground">{metric?.value}</p>
                  <p className="text-sm font-medium text-foreground">{metric?.title}</p>
                  <p className="text-xs text-muted-foreground">{metric?.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Session Insights */}
          <div className="bg-surface border border-border rounded-xl p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Session Insights</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Average Session Length</span>
                <span className="font-semibold text-foreground">
                  {stats?.avgSessionLength > 0 ? `${Math.round(stats?.avgSessionLength)} min` : 'N/A'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Coins Spent (7 days)</span>
                <span className="font-semibold text-foreground">{stats?.totalCoinsSpent}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Session Preference</span>
                <span className="font-semibold text-foreground">
                  {stats?.totalVideos > stats?.totalChats ? 'Video' : 
                   stats?.totalChats > stats?.totalVideos ? 'Chat' : 'Mixed'}
                </span>
              </div>
            </div>
          </div>

          {/* Activity Summary */}
          <div className="bg-surface border border-border rounded-xl p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Activity Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Most Active Day</span>
                <span className="font-semibold text-foreground">
                  {busiestDay ? format(new Date(busiestDay.date), 'MMM dd') : 'N/A'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Current Streak</span>
                <span className="font-semibold text-foreground">
                  {usageStreak} day{usageStreak !== 1 ? 's' : ''}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Plan Status</span>
                <span className="font-semibold text-foreground capitalize">
                  {userProfile?.plan_type || 'Free'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UsageMetrics;