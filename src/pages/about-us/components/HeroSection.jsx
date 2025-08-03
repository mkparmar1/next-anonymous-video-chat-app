import React from 'react';
import Icon from '../../../components/AppIcon';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Logo */}
          <div className="mb-8">
            <div className="w-20 h-20 md:w-24 md:h-24 bg-primary rounded-2xl flex items-center justify-center elevation-3 mb-4">
              <Icon name="Video" size={40} color="white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-text-primary mb-4">
              AnonChat
            </h1>
            <p className="text-xl md:text-2xl text-text-secondary font-medium">
              Connecting strangers safely and anonymously worldwide
            </p>
          </div>

          {/* Description */}
          <div className="max-w-2xl">
            <p className="text-lg text-text-secondary leading-relaxed">
              Welcome to AnonChat, the premier platform for anonymous video conversations. 
              We believe in the power of human connection while maintaining your privacy and safety. 
              Our mission is to create meaningful interactions between strangers from around the globe 
              in a secure, moderated environment.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 w-full max-w-2xl">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary">1M+</div>
              <div className="text-sm text-text-secondary">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary">150+</div>
              <div className="text-sm text-text-secondary">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary">24/7</div>
              <div className="text-sm text-text-secondary">Moderation</div>
            </div>
            <div class="text-center">
              <div class="text-2xl md:text-3xl font-bold text-primary">99.9%</div>
              <div class="text-sm text-text-secondary">Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;