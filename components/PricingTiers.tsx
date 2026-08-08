'use client';

import { useState } from 'react';
import posthog from 'posthog-js';

const PRICING_TIERS = [
  {
    name: 'Starter',
    description: 'Perfect for small businesses starting their AI journey',
    price: 'R15,000',
    period: '/month',
    features: [
      'Part-time AI Developer (20 hrs/week)',
      'Basic automation setup',
      'Email support',
      'Monthly progress reports',
      '1 AI integration',
    ],
    highlighted: false,
    cta: 'Get Started',
  },
  {
    name: 'Professional',
    description: 'Ideal for growing businesses with complex needs',
    price: 'R35,000',
    period: '/month',
    features: [
      'Full-time AI Developer (40 hrs/week)',
      'Advanced automation workflows',
      'Priority support',
      'Weekly progress reports',
      'Up to 5 AI integrations',
      'Custom dashboard',
    ],
    highlighted: true,
    cta: 'Most Popular',
  },
  {
    name: 'Enterprise',
    description: 'For large organizations requiring dedicated teams',
    price: 'Custom',
    period: '',
    features: [
      'Dedicated AI Team',
      'Enterprise-grade solutions',
      '24/7 dedicated support',
      'Real-time reporting',
      'Unlimited integrations',
      'On-site consultation',
      'SLA guarantee',
    ],
    highlighted: false,
    cta: 'Contact Us',
  },
];

export default function PricingTiers() {
  const [hoveredTier, setHoveredTier] = useState<string | null>(null);

  return (
    <section className="py-20 bg-theme-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-theme-primary mb-4">
            Developer <span className="gradient-text">Tiers</span>
          </h2>
          <p className="text-theme-secondary max-w-2xl mx-auto">
            Flexible pricing options to match your business needs and budget
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`
                relative rounded-2xl p-8 transition-all duration-300
                ${tier.highlighted
                  ? 'bg-gradient-to-b from-cyan-500/10 to-purple-500/10 border-2 border-accent-cyan'
                  : 'card-theme'
                }
                ${hoveredTier === tier.name ? 'transform -translate-y-2 shadow-xl' : ''}
              `}
              onMouseEnter={() => setHoveredTier(tier.name)}
              onMouseLeave={() => setHoveredTier(null)}
            >
              {/* Popular Badge */}
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="gradient-bg px-4 py-1 rounded-full text-sm font-medium text-white">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Tier Name & Description */}
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-theme-primary mb-2">{tier.name}</h3>
                <p className="text-theme-tertiary text-sm">{tier.description}</p>
              </div>

              {/* Price */}
              <div className="text-center mb-8">
                <span className="text-4xl font-bold gradient-text">{tier.price}</span>
                <span className="text-theme-tertiary">{tier.period}</span>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-accent-cyan flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-theme-secondary text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href="https://calendly.com/loxly-lbtec/ai-partnership"
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  block w-full py-3 px-6 rounded-xl text-center font-semibold transition-all
                  ${tier.highlighted
                    ? 'btn-gradient'
                    : 'btn-outline'
                  }
                `}
                onClick={() => posthog.capture('pricing_tier_selected', { tier_name: tier.name, tier_price: tier.price })}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-theme-muted text-sm mt-8">
          All plans include a 14-day trial. No credit card required.
        </p>
      </div>
    </section>
  );
}
