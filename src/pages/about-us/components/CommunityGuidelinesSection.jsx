import React from 'react';
import Icon from '../../../components/AppIcon';

const CommunityGuidelinesSection = () => {
  const guidelines = [
    {
      icon: 'Heart',
      title: 'Be Respectful',
      description: 'Treat everyone with kindness and respect, regardless of their background, beliefs, or appearance.',
      color: 'error'
    },
    {
      icon: 'MessageCircle',
      title: 'Keep It Appropriate',
      description: 'Maintain appropriate conversations suitable for all ages. Adult content is strictly prohibited.',
      color: 'warning'
    },
    {
      icon: 'ShieldCheck',
      title: 'Stay Safe',
      description: 'Never share personal information like your name, address, or contact details.',
      color: 'primary'
    },
    {
      icon: 'Flag',
      title: 'Report Issues',
      description: 'Use the report feature immediately if you encounter inappropriate behavior or content.',
      color: 'accent'
    },
    {
      icon: 'Users',
      title: 'Be Inclusive',
      description: 'Welcome people from all cultures, countries, and walks of life. Discrimination is not tolerated.',
      color: 'secondary'
    },
    {
      icon: 'Volume2',
      title: 'Mind Your Language',
      description: 'Keep conversations clean and avoid profanity, hate speech, or offensive language.',
      color: 'success'
    }
  ];

  const violations = [
    'Harassment, bullying, or threatening behavior',
    'Sharing inappropriate or adult content',
    'Hate speech or discrimination based on race, religion, gender, or other characteristics',
    'Spamming, advertising, or promotional content',
    'Impersonation or misleading others about your identity',
    'Attempting to share personal contact information',
    'Using the platform for illegal activities'
  ];

  return (
    <section className="py-16 md:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Community Guidelines
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Help us maintain a positive, safe environment for everyone by following these simple guidelines.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {guidelines?.map((guideline, index) => (
              <div 
                key={index}
                className="bg-card border border-border rounded-2xl p-6 elevation-1"
              >
                <div className={`w-12 h-12 bg-${guideline?.color}/10 rounded-xl flex items-center justify-center mb-4`}>
                  <Icon 
                    name={guideline?.icon} 
                    size={24} 
                    color={`var(--color-${guideline?.color})`} 
                  />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-3">
                  {guideline?.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {guideline?.description}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-card border border-border rounded-2xl p-8 elevation-1">
            <div className="mb-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-error/10 rounded-lg flex items-center justify-center">
                  <Icon name="XCircle" size={24} color="var(--color-error)" />
                </div>
                <h3 className="text-xl font-bold text-text-primary">
                  Prohibited Activities
                </h3>
              </div>
              <p className="text-text-secondary mb-6">
                The following activities will result in immediate removal from the platform:
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {violations?.map((violation, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-error rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-text-secondary text-sm">{violation}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-primary/5 border border-primary/20 rounded-xl">
              <p className="text-text-primary text-sm font-medium text-center">
                <Icon name="Info" size={16} color="var(--color-primary)" className="inline mr-2" />
                Remember: These guidelines help create a welcoming space for everyone. 
                When in doubt, treat others as you'd like to be treated.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityGuidelinesSection;