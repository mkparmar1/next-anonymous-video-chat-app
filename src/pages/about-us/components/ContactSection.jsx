import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ContactSection = () => {
  const [feedback, setFeedback] = useState({
    type: 'general',
    message: '',
    email: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const contactMethods = [
    {
      icon: 'Mail',
      title: 'Email Support',
      description: 'Get help with technical issues or account problems',
      contact: 'support@anonchat.com',
      color: 'primary'
    },
    {
      icon: 'Shield',
      title: 'Safety Team',
      description: 'Report safety concerns or policy violations',
      contact: 'safety@anonchat.com',
      color: 'error'
    },
    {
      icon: 'MessageSquare',
      title: 'Feedback',
      description: 'Share suggestions or feature requests',
      contact: 'feedback@anonchat.com',
      color: 'secondary'
    },
    {
      icon: 'Users',
      title: 'Partnership',
      description: 'Business inquiries and partnership opportunities',
      contact: 'partners@anonchat.com',
      color: 'accent'
    }
  ];

  const socialLinks = [
    { icon: 'Twitter', url: 'https://twitter.com/anonchat', label: '@AnonChat' },
    { icon: 'Github', url: 'https://github.com/anonchat', label: 'GitHub' },
    { icon: 'MessageCircle', url: 'https://discord.gg/anonchat', label: 'Discord' }
  ];

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setSubmitted(true);
    setIsSubmitting(false);
    
    // Reset form after showing success
    setTimeout(() => {
      setSubmitted(false);
      setFeedback({ type: 'general', message: '', email: '' });
    }, 3000);
  };

  const handleInputChange = (field, value) => {
    setFeedback(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section className="py-16 md:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Contact Us
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              We're here to help! Reach out with questions, feedback, or just to say hello.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Methods */}
            <div>
              <h3 className="text-2xl font-bold text-text-primary mb-6">
                Get in Touch
              </h3>
              
              <div className="space-y-4 mb-8">
                {contactMethods?.map((method, index) => (
                  <div 
                    key={index}
                    className="bg-card border border-border rounded-xl p-4 hover:elevation-3 spring-transition"
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 bg-${method?.color}/10 rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <Icon 
                          name={method?.icon} 
                          size={24} 
                          color={`var(--color-${method?.color})`} 
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-text-primary mb-1">
                          {method?.title}
                        </h4>
                        <p className="text-text-secondary text-sm mb-2">
                          {method?.description}
                        </p>
                        <a 
                          href={`mailto:${method?.contact}`}
                          className="text-primary hover:text-primary/80 font-medium text-sm spring-transition"
                        >
                          {method?.contact}
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div>
                <h4 className="font-semibold text-text-primary mb-4">
                  Follow Us
                </h4>
                <div className="flex space-x-4">
                  {socialLinks?.map((social, index) => (
                    <a
                      key={index}
                      href={social?.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 px-4 py-2 bg-card border border-border rounded-lg hover:elevation-3 spring-transition"
                    >
                      <Icon name={social?.icon} size={20} color="var(--color-text-primary)" />
                      <span className="text-text-primary text-sm">{social?.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Feedback Form */}
            <div className="bg-card border border-border rounded-2xl p-8 elevation-1">
              <h3 className="text-2xl font-bold text-text-primary mb-6">
                Send us Feedback
              </h3>

              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name="Check" size={32} color="var(--color-success)" />
                  </div>
                  <h4 className="text-xl font-semibold text-text-primary mb-2">
                    Thank you!
                  </h4>
                  <p className="text-text-secondary">
                    Your feedback has been submitted. We'll get back to you soon!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Feedback Type
                    </label>
                    <select
                      value={feedback?.type}
                      onChange={(e) => handleInputChange('type', e?.target?.value)}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent spring-transition"
                    >
                      <option value="general">General Feedback</option>
                      <option value="bug">Bug Report</option>
                      <option value="feature">Feature Request</option>
                      <option value="safety">Safety Concern</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Email (Optional)
                    </label>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      value={feedback?.email}
                      onChange={(e) => handleInputChange('email', e?.target?.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Message
                    </label>
                    <textarea
                      value={feedback?.message}
                      onChange={(e) => handleInputChange('message', e?.target?.value)}
                      placeholder="Tell us what's on your mind..."
                      rows={4}
                      required
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent spring-transition resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="default"
                    fullWidth
                    disabled={isSubmitting || !feedback?.message?.trim()}
                    iconName={isSubmitting ? "Loader2" : "Send"}
                    iconPosition="right"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Feedback'}
                  </Button>
                </form>
              )}
            </div>
          </div>

          {/* Bottom Notice */}
          <div className="mt-12 text-center">
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-6">
              <Icon name="Clock" size={24} color="var(--color-primary)" className="mx-auto mb-3" />
              <p className="text-text-primary font-medium mb-2">
                Response Time
              </p>
              <p className="text-text-secondary text-sm">
                We typically respond to all inquiries within 24 hours. 
                Safety-related reports are prioritized and reviewed immediately.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;