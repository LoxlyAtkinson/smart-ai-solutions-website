'use client';

import { useState } from 'react';

const PROCESS_STEPS = [
  {
    number: 1,
    title: 'Initial Consultation',
    description: 'Free 30-minute discovery call to understand your business needs and challenges.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    number: 2,
    title: 'AI Audit',
    description: 'Comprehensive analysis of your current processes and AI transformation opportunities.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    number: 3,
    title: 'Custom Proposal',
    description: 'Tailored solution with timelines, resources, and investment details based on your needs.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    number: 4,
    title: 'Implementation',
    description: 'Your dedicated AI developer begins work with full project management support.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
];

export default function ProcessSteps() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <section className="py-20 bg-theme-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-theme-primary mb-4">
            Our <span className="gradient-text">Process</span>
          </h2>
          <p className="text-theme-secondary max-w-2xl mx-auto">
            A streamlined approach to transform your business with AI
          </p>
        </div>

        {/* Process Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((step, index) => (
            <div
              key={step.number}
              className="relative"
              onMouseEnter={() => setActiveStep(step.number)}
              onMouseLeave={() => setActiveStep(null)}
            >
              {/* Connector Line (hidden on last item and mobile) */}
              {index < PROCESS_STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-cyan-500/50 to-purple-500/50"></div>
              )}

              {/* Card */}
              <div className={`
                card-theme p-6 text-center relative z-10
                transform transition-all duration-300
                ${activeStep === step.number ? 'scale-105 shadow-xl' : ''}
              `}>
                {/* Number Circle */}
                <div className={`
                  w-16 h-16 mx-auto mb-4 rounded-full
                  flex items-center justify-center
                  font-bold text-2xl text-white
                  transition-all duration-300
                  ${activeStep === step.number
                    ? 'gradient-bg animate-pulse-glow'
                    : 'bg-theme-tertiary text-theme-tertiary border-2 border-accent-cyan'
                  }
                `}>
                  {activeStep === step.number ? (
                    <span className="text-white">{step.icon}</span>
                  ) : (
                    step.number
                  )}
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-theme-primary mb-2">
                  {step.title}
                </h3>
                <p className="text-theme-tertiary text-sm">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
