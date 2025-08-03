import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PrivacyPolicySection = () => {
  const privacyPoints = [
    {
      title: 'No Personal Data Collection',
      description: 'We do not collect, store, or share any personal information including names, emails, or phone numbers.'
    },
    {
      title: 'Anonymous by Design',
      description: 'Our platform is built to ensure complete anonymity - even we cannot identify who you are.'
    },
    {
      title: 'Temporary Session Data',
      description: 'Connection data is only used during active sessions and is automatically deleted when you disconnect.'
    },
    {
      title: 'No Conversation Recording',
      description: 'Video calls and text chats are not recorded, stored, or monitored beyond real-time safety checks.'
    },
    {
      title: 'Cookie-Free Experience',
      description: 'We use minimal, essential cookies only for functionality - no tracking or advertising cookies.'
    },
    {
      title: 'Third-Party Protection',
      description: 'We do not share any data with third parties, advertisers, or analytics companies.'
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Privacy Policy Summary
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Your privacy is fundamental to our service. Here's how we protect it.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {privacyPoints?.map((point, index) => (
              <div 
                key={index}
                className="flex items-start space-x-4 p-4 bg-card border border-border rounded-xl"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="Check" size={20} color="var(--color-primary)" />
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary mb-2">
                    {point?.title}
                  </h3>
                  <p className="text-text-secondary text-sm">
                    {point?.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="FileText" size={32} color="var(--color-primary)" />
              </div>
              <h3 className="text-2xl font-bold text-text-primary mb-4">
                Full Privacy Policy
              </h3>
              <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
                For complete details about our privacy practices, data handling, 
                and your rights, please review our comprehensive privacy policy.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="default"
                  iconName="ExternalLink"
                  iconPosition="right"
                  onClick={() => window.open('/privacy-policy', '_blank')}
                >
                  Read Full Policy
                </Button>
                <Button 
                  variant="outline"
                  iconName="Download"
                  iconPosition="left"
                  onClick={() => window.open('/privacy-policy.pdf', '_blank')}
                >
                  Download PDF
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicySection;