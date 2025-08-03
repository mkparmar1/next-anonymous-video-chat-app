import React from 'react';
import Icon from '../../../components/AppIcon';

const MissionSection = () => {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Our Mission
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Building bridges between cultures while prioritizing your privacy and security
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-2xl p-6 elevation-1">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon name="Shield" size={24} color="var(--color-primary)" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-text-primary mb-2">Privacy First</h3>
                    <p className="text-text-secondary">
                      Your identity remains completely anonymous. No personal information is stored, 
                      shared, or required to use our platform.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6 elevation-1">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon name="Users" size={24} color="var(--color-secondary)" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-text-primary mb-2">Global Community</h3>
                    <p className="text-text-secondary">
                      Connect with people from diverse backgrounds and cultures, 
                      fostering understanding and friendship across borders.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6 elevation-1">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon name="Heart" size={24} color="var(--color-accent)" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-text-primary mb-2">Safe Interactions</h3>
                    <p className="text-text-secondary">
                      Advanced AI moderation and human oversight ensure conversations 
                      remain respectful and appropriate for all users.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 text-center">
                <div className="w-32 h-32 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Icon name="Globe" size={64} color="var(--color-primary)" />
                </div>
                <blockquote className="text-lg italic text-text-secondary mb-4">
                  "In a world that's becoming increasingly connected yet divided, 
                  AnonChat provides a space where humanity can rediscover what unites us - 
                  our shared stories, dreams, and experiences."
                </blockquote>
                <cite className="text-primary font-medium">— AnonChat Team</cite>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;