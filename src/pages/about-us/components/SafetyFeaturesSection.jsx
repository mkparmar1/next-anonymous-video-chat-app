import React from 'react';
import Icon from '../../../components/AppIcon';

const SafetyFeaturesSection = () => {
  const features = [
    {
      icon: 'Eye',
      title: 'AI-Powered Moderation',
      description: 'Advanced artificial intelligence monitors conversations in real-time to detect and prevent inappropriate content.',
      color: 'primary'
    },
    {
      icon: 'Flag',
      title: 'Quick Report System',
      description: 'One-click reporting allows users to immediately flag concerning behavior or content for review.',
      color: 'error'
    },
    {
      icon: 'UserX',
      title: 'Instant Blocking',
      description: 'Skip or block users instantly if you feel uncomfortable, with no questions asked.',
      color: 'warning'
    },
    {
      icon: 'Clock',
      title: '24/7 Human Support',
      description: 'Our dedicated safety team reviews reports and monitors the platform around the clock.',
      color: 'secondary'
    },
    {
      icon: 'Lock',
      title: 'Encrypted Connections',
      description: 'All video and text communications are encrypted end-to-end for maximum privacy.',
      color: 'accent'
    },
    {
      icon: 'UserCheck',
      title: 'Age Verification',
      description: 'Robust age verification systems ensure only appropriate users can access the platform.',
      color: 'success'
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Safety Features
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Your safety is our top priority. We've built comprehensive protection systems 
              to ensure every interaction is secure and appropriate.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features?.map((feature, index) => (
              <div 
                key={index}
                className="bg-card border border-border rounded-2xl p-6 elevation-1 hover:elevation-3 spring-transition"
              >
                <div className={`w-14 h-14 bg-${feature?.color}/10 rounded-xl flex items-center justify-center mb-4`}>
                  <Icon 
                    name={feature?.icon} 
                    size={28} 
                    color={`var(--color-${feature?.color})`} 
                  />
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-3">
                  {feature?.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {feature?.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-card border border-border rounded-2xl p-8 elevation-1">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-error/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon name="AlertTriangle" size={24} color="var(--color-error)" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  Zero Tolerance Policy
                </h3>
                <p className="text-text-secondary">
                  We maintain a strict zero-tolerance policy for harassment, hate speech, 
                  inappropriate content, or any behavior that makes users feel unsafe. 
                  Violations result in immediate and permanent bans from the platform.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SafetyFeaturesSection;