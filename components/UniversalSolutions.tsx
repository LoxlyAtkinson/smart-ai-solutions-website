'use client';

import { useState } from 'react';
import Link from 'next/link';
import posthog from 'posthog-js';

const SOLUTIONS = [
  {
    title: 'AI Developer Rental',
    description: 'Get a dedicated AI developer working exclusively on your projects. Full-time or part-time options available.',
    features: ['Dedicated developer', 'Custom solutions', 'Ongoing support'],
    slug: 'ai-developer-rental',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    title: 'Business Automation',
    description: 'Automate repetitive tasks and workflows to save time and reduce human error across your operations.',
    features: ['Workflow automation', 'Data processing', 'Email automation'],
    slug: 'business-automation',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
  {
    title: 'Custom AI Agents',
    description: 'Build intelligent agents that handle customer inquiries, process documents, and make decisions autonomously.',
    features: ['Chatbots', 'Voice assistants', 'Decision engines'],
    slug: 'custom-ai-agents',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Data Analytics & BI',
    description: 'Transform raw data into actionable insights with custom dashboards and predictive analytics.',
    features: ['Custom dashboards', 'Predictive models', 'Real-time analytics'],
    slug: 'data-analytics',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: 'Machine Learning',
    description: 'Custom ML models trained on your data for predictions, classifications, and pattern recognition.',
    features: ['Custom models', 'Model training', 'Integration support'],
    slug: 'machine-learning',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    title: 'Process Optimization',
    description: 'Analyze and optimize your business processes using AI to identify bottlenecks and improvements.',
    features: ['Process mapping', 'Efficiency analysis', 'Implementation'],
    slug: 'process-optimization',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
];

export default function UniversalSolutions() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const toggleSolution = (slug: string) => {
    const isExpanding = expandedCard !== slug;
    setExpandedCard(isExpanding ? slug : null);

    if (isExpanding) {
      posthog.capture('solution_details_expanded', { solution_slug: slug });
    }
  };

  return (
    <section className="py-20 bg-theme-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-theme-primary mb-4">
            Universal AI <span className="gradient-text">Solutions</span>
          </h2>
          <p className="text-theme-secondary max-w-2xl mx-auto">
            Comprehensive AI services designed to transform every aspect of your business
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOLUTIONS.map((solution) => (
            <div
              key={solution.slug}
              className={`
                card-theme p-6 transition-all duration-300 cursor-pointer
                ${expandedCard === solution.slug ? 'ring-2 ring-accent-cyan' : ''}
              `}
              onClick={() => toggleSolution(solution.slug)}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className={`
                  w-14 h-14 rounded-xl flex items-center justify-center transition-all
                  ${expandedCard === solution.slug
                    ? 'gradient-bg text-white'
                    : 'bg-theme-tertiary text-accent-cyan'
                  }
                `}>
                  {solution.icon}
                </div>

                {/* Toggle Button */}
                <button
                  className={`
                    w-8 h-8 rounded-full flex items-center justify-center transition-all
                    ${expandedCard === solution.slug
                      ? 'bg-accent-cyan text-white rotate-180'
                      : 'bg-theme-tertiary text-theme-muted'
                    }
                  `}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>

              {/* Title & Description */}
              <h3 className="text-lg font-semibold text-theme-primary mb-2">
                {solution.title}
              </h3>
              <p className="text-theme-tertiary text-sm mb-4">
                {solution.description}
              </p>

              {/* Expanded Content */}
              <div className={`
                overflow-hidden transition-all duration-300
                ${expandedCard === solution.slug ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}
              `}>
                <div className="pt-4 border-t border-theme-primary">
                  <p className="text-sm text-theme-muted mb-3">Key Features:</p>
                  <ul className="space-y-2 mb-4">
                    {solution.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm text-theme-secondary">
                        <svg className="w-4 h-4 text-accent-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services/${solution.slug}`}
                    className="inline-flex items-center gap-2 text-accent-cyan text-sm font-medium hover:underline"
                  >
                    Learn more
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Link href="/services" className="btn-outline inline-flex items-center gap-2">
            View All Services
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
