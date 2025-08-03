import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: 'Is AnonChat really anonymous?',
      answer: 'Yes, absolutely. We do not collect, store, or require any personal information. You can use AnonChat without creating an account, providing an email, or sharing your identity. Even our own systems cannot identify who you are.'
    },
    {
      question: 'How do you ensure user safety?',
      answer: 'We use a combination of AI-powered content moderation, 24/7 human oversight, quick reporting systems, and instant blocking capabilities. Our zero-tolerance policy ensures immediate action against any inappropriate behavior.'
    },
    {
      question: 'Are conversations recorded or monitored?',
      answer: 'No, we do not record or store your video calls or text conversations. Our AI moderation only performs real-time safety checks without storing content. Once your conversation ends, no trace remains on our servers.'
    },
    {
      question: 'What age restrictions apply?',
      answer: 'AnonChat is designed for users 18 years and older. We have robust age verification systems in place and maintain strict policies to ensure the platform remains appropriate for adult users only.'
    },
    {
      question: 'Can I choose who I connect with?',
      answer: 'While connections are random to maintain anonymity, you can select interests to be matched with like-minded people. You can also instantly skip or disconnect from any conversation you\'re not comfortable with.'
    },
    {
      question: 'What should I do if I encounter inappropriate behavior?',
      answer: 'Use the report button immediately. Our team reviews all reports within minutes, and appropriate action is taken swiftly. You can also block users instantly without waiting for our review.'
    },
    {
      question: 'Is AnonChat free to use?',
      answer: 'Yes, AnonChat is completely free to use. We believe everyone should have access to safe, anonymous communication without any barriers or costs.'
    },
    {
      question: 'How do you make money if the service is free?',
      answer: 'We operate on a donation-based model and receive support from privacy-focused organizations. We do not use advertising, sell data, or charge users in any way.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-text-secondary">
              Find answers to common questions about AnonChat's features, safety, and privacy.
            </p>
          </div>

          <div className="space-y-4">
            {faqs?.map((faq, index) => (
              <div 
                key={index}
                className="bg-card border border-border rounded-2xl overflow-hidden elevation-1"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-muted/50 spring-transition"
                >
                  <h3 className="text-lg font-semibold text-text-primary pr-4">
                    {faq?.question}
                  </h3>
                  <div className={`transform spring-transition ${openFAQ === index ? 'rotate-180' : ''}`}>
                    <Icon 
                      name="ChevronDown" 
                      size={20} 
                      color="var(--color-text-secondary)" 
                    />
                  </div>
                </button>
                
                {openFAQ === index && (
                  <div className="px-6 pb-4">
                    <div className="border-t border-border pt-4">
                      <p className="text-text-secondary leading-relaxed">
                        {faq?.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="bg-muted/50 rounded-2xl p-8">
              <Icon name="HelpCircle" size={48} color="var(--color-primary)" className="mx-auto mb-4" />
              <h3 className="text-xl font-bold text-text-primary mb-4">
                Still have questions?
              </h3>
              <p className="text-text-secondary mb-6">
                Can't find the answer you're looking for? Our support team is here to help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 spring-transition">
                  Contact Support
                </button>
                <button className="px-6 py-3 border border-border text-text-primary rounded-xl font-medium hover:bg-muted spring-transition">
                  Browse Help Center
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;