import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '../../../utils/cn';

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "How does the coin system work?",
      answer: "Each chat or video session costs coins. Chat sessions cost 1 coin, video sessions cost 2 coins. Free users get 15 chats per month, while premium users purchase coin packages for unlimited access."
    },
    {
      question: "What happens when I run out of coins?",
      answer: "Free users will need to wait until their monthly limit resets or upgrade to a premium plan. Premium users can purchase additional coin packages anytime to continue chatting."
    },
    {
      question: "Can I get a refund?",
      answer: "Yes, we offer a 30-day money-back guarantee on all premium plans. Contact our support team if you're not satisfied with your purchase."
    },
    {
      question: "Do coins expire?",
      answer: "No, purchased coins never expire. They remain in your account until you use them for chat or video sessions."
    },
    {
      question: "Can I change my plan anytime?",
      answer: "Yes, you can upgrade your plan at any time. If you downgrade, you'll keep any remaining coins but won't receive new monthly allocations until your current billing cycle ends."
    },
    {
      question: "Is my payment information secure?",
      answer: "Absolutely. We use Stripe for secure payment processing, which is PCI DSS compliant. We never store your payment information on our servers."
    },
    {
      question: "What's the difference between chat and video sessions?",
      answer: "Chat sessions are text-based conversations (1 coin), while video sessions include both video and audio (2 coins). Both offer the same anonymous matching experience."
    },
    {
      question: "How do I track my usage?",
      answer: "Premium users can access detailed usage analytics in the Usage Dashboard, showing daily/weekly patterns, coin spending, and session history."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="mb-16">
      <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
      <div className="max-w-3xl mx-auto space-y-4">
        {faqs?.map((faq, index) => (
          <div
            key={index}
            className="bg-surface border border-border rounded-lg overflow-hidden"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-primary/5 transition-colors"
            >
              <span className="font-semibold text-foreground">{faq?.question}</span>
              {openFAQ === index ? (
                <ChevronUp className="w-5 h-5 text-muted-foreground" />
              ) : (
                <ChevronDown className="w-5 h-5 text-muted-foreground" />
              )}
            </button>
            <div
              className={cn(
                "px-6 overflow-hidden transition-all duration-300",
                openFAQ === index ? "pb-4 max-h-96" : "max-h-0"
              )}
            >
              <p className="text-muted-foreground leading-relaxed">
                {faq?.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQSection;