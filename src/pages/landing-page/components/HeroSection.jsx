import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const HeroSection = ({ onStartChat, isDarkMode }) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-20">
      {/* Background Gradient */}
      <div className={`absolute inset-0 ${
        isDarkMode 
          ? 'bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20' :'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'
      }`} />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute top-1/4 left-1/4 w-64 h-64 rounded-full blur-3xl opacity-20 ${
          isDarkMode ? 'bg-blue-500' : 'bg-blue-300'
        } animate-pulse`} />
        <div className={`absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-15 ${
          isDarkMode ? 'bg-purple-500' : 'bg-purple-300'
        } animate-pulse`} style={{ animationDelay: '1s' }} />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Main Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
          Talk to Strangers
          <span className="block text-primary">Instantly</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
          Connect with people from around the world through anonymous video chat. 
          No registration required, just instant connections.
        </p>

        {/* Primary CTA Button */}
        <div className="mb-6">
          <Button
            variant="default"
            size="xl"
            iconName="Video"
            iconPosition="left"
            onClick={onStartChat}
            className="elevation-6 scale-press active:scale-press spring-transition text-lg px-8 py-4"
          >
            Start Chat Now
          </Button>
        </div>

        {/* Privacy Text */}
        <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Shield" size={16} className="text-success" />
          <span>No login required. Safe &amp; Secure.</span>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-3xl mx-auto">
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
              <Icon name="Zap" size={24} className="text-primary" />
            </div>
            <h3 className="font-medium text-foreground mb-2">Instant Connection</h3>
            <p className="text-sm text-muted-foreground">
              Connect with strangers in seconds, no waiting time
            </p>
          </div>

          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mb-3">
              <Icon name="UserX" size={24} className="text-secondary" />
            </div>
            <h3 className="font-medium text-foreground mb-2">Anonymous Chat</h3>
            <p className="text-sm text-muted-foreground">
              Stay completely anonymous, no personal info required
            </p>
          </div>

          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-3">
              <Icon name="Globe" size={24} className="text-accent" />
            </div>
            <h3 className="font-medium text-foreground mb-2">Global Reach</h3>
            <p className="text-sm text-muted-foreground">
              Meet people from different countries and cultures
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;