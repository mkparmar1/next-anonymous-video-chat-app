import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { format } from 'date-fns';
import { BarChart3, TrendingUp } from 'lucide-react';
import { cn } from '../../../utils/cn';

const UsageChart = ({ usageAnalytics = [] }) => {
  const [chartType, setChartType] = useState('bar'); // 'bar' or 'line'
  const [timeRange, setTimeRange] = useState(7); // 7, 14, 30 days

  // Prepare chart data
  const getChartData = () => {
    const filteredData = usageAnalytics?.slice(0, timeRange) || [];
    
    return (
      // Show oldest to newest for charts
      filteredData?.reverse()?.map(day => ({
          date: format(new Date(day?.date), 'MMM dd'),
          fullDate: day?.date,
          chatSessions: day?.chat_sessions || 0,
          videoSessions: day?.video_sessions || 0,
          totalSessions: (day?.chat_sessions || 0) + (day?.video_sessions || 0),
          coinsSpent: day?.coins_spent || 0,
          sessionDuration: Math.round((day?.session_duration_minutes || 0) / 60 * 10) / 10 // Convert to hours
        }))
    );
  };

  const chartData = getChartData();

  // Custom tooltip for charts
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-surface border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {entry?.name}: {entry?.value}
              {entry?.dataKey === 'sessionDuration' ? 'h' : 
               entry?.dataKey === 'coinsSpent' ? ' coins' : ''}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  // Calculate summary stats
  const getSummaryStats = () => {
    const totalChats = chartData?.reduce((sum, day) => sum + day?.chatSessions, 0);
    const totalVideos = chartData?.reduce((sum, day) => sum + day?.videoSessions, 0);
    const totalCoins = chartData?.reduce((sum, day) => sum + day?.coinsSpent, 0);
    const totalHours = chartData?.reduce((sum, day) => sum + day?.sessionDuration, 0);
    
    return {
      totalChats,
      totalVideos,
      totalSessions: totalChats + totalVideos,
      totalCoins,
      totalHours: Math.round(totalHours * 10) / 10,
      avgSessionsPerDay: chartData?.length > 0 ? Math.round((totalChats + totalVideos) / chartData?.length * 10) / 10 : 0
    };
  };

  const stats = getSummaryStats();

  if (!chartData?.length) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-foreground">Usage Analytics</h2>
        <div className="bg-surface border border-border rounded-xl p-8 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <BarChart3 className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No Analytics Data</h3>
          <p className="text-muted-foreground">
            Start chatting to see your usage patterns and analytics here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-2xl font-bold text-foreground">Usage Analytics</h2>
        
        <div className="flex flex-wrap gap-3">
          {/* Time Range Selector */}
          <div className="flex bg-surface border border-border rounded-lg p-1">
            {[
              { value: 7, label: '7d' },
              { value: 14, label: '14d' }, 
              { value: 30, label: '30d' }
            ]?.map((option) => (
              <button
                key={option?.value}
                onClick={() => setTimeRange(option?.value)}
                className={cn(
                  "px-3 py-1 text-sm font-medium rounded transition-colors",
                  timeRange === option?.value
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {option?.label}
              </button>
            ))}
          </div>
          
          {/* Chart Type Selector */}
          <div className="flex bg-surface border border-border rounded-lg p-1">
            <button
              onClick={() => setChartType('bar')}
              className={cn(
                "p-2 rounded transition-colors",
                chartType === 'bar'
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <BarChart3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setChartType('line')}
              className={cn(
                "p-2 rounded transition-colors",
                chartType === 'line'
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <TrendingUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <div className="bg-surface border border-border rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-foreground">{stats?.totalSessions}</p>
          <p className="text-sm text-muted-foreground">Total Sessions</p>
        </div>
        <div className="bg-surface border border-border rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-blue-600">{stats?.totalChats}</p>
          <p className="text-sm text-muted-foreground">Chat Sessions</p>
        </div>
        <div className="bg-surface border border-border rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-green-600">{stats?.totalVideos}</p>
          <p className="text-sm text-muted-foreground">Video Sessions</p>
        </div>
        <div className="bg-surface border border-border rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-purple-600">{stats?.totalCoins}</p>
          <p className="text-sm text-muted-foreground">Coins Spent</p>
        </div>
        <div className="bg-surface border border-border rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-orange-600">{stats?.avgSessionsPerDay}</p>
          <p className="text-sm text-muted-foreground">Avg/Day</p>
        </div>
      </div>
      {/* Chart */}
      <div className="bg-surface border border-border rounded-xl p-6">
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'bar' ? (
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fontSize: 12 }}
                  className="text-muted-foreground"
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  className="text-muted-foreground"
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="chatSessions" stackId="a" fill="#3b82f6" name="Chat Sessions" />
                <Bar dataKey="videoSessions" stackId="a" fill="#10b981" name="Video Sessions" />
              </BarChart>
            ) : (
              <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fontSize: 12 }}
                  className="text-muted-foreground"
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  className="text-muted-foreground"
                />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="totalSessions" 
                  stroke="#8b5cf6" 
                  strokeWidth={2}
                  name="Total Sessions"
                  dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="coinsSpent" 
                  stroke="#f59e0b" 
                  strokeWidth={2}
                  name="Coins Spent"
                  dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default UsageChart;