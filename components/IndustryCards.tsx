'use client';

import { useState } from 'react';

const INDUSTRIES = [
  {
    name: 'Teachers Unions',
    description: 'Streamline member management, automate communications, and enhance advocacy efforts with AI.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    stats: 'Member engagement up 340%',
  },
  {
    name: 'Real Estate',
    description: 'Automate property listings, client follow-ups, market analysis, and documentation.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    stats: 'Lead conversion up 280%',
  },
  {
    name: 'IT Industry',
    description: 'Enhance development workflows, automate testing, and improve deployment efficiency.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    stats: 'Deployment speed up 500%',
  },
  {
    name: 'FM Radio Stations',
    description: 'Automate content scheduling, listener analytics, and advertising management.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
      </svg>
    ),
    stats: 'Ad revenue up 220%',
  },
  {
    name: 'Healthcare',
    description: 'Streamline patient scheduling, medical records management, and billing automation.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    stats: 'Admin time reduced 60%',
  },
  {
    name: 'E-Commerce',
    description: 'Personalize customer experiences, automate inventory, and optimize pricing strategies.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    stats: 'Sales conversion up 180%',
  },
];

export default function IndustryCards() {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  return (
    <section className="py-20 bg-theme-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-theme-primary mb-4">
            Industries We <span className="gradient-text">Transform</span>
          </h2>
          <p className="text-theme-secondary max-w-2xl mx-auto">
            Our AI solutions are tailored for diverse industries across South Africa
          </p>
        </div>

        {/* Industry Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((industry) => (
            <div
              key={industry.name}
              className={`
                card-theme p-6 cursor-pointer
                transform transition-all duration-300
                ${activeCard === industry.name ? 'scale-105 border-accent-cyan' : ''}
              `}
              onMouseEnter={() => setActiveCard(industry.name)}
              onMouseLeave={() => setActiveCard(null)}
            >
              {/* Icon */}
              <div className={`
                w-16 h-16 rounded-xl flex items-center justify-center mb-4
                transition-all duration-300
                ${activeCard === industry.name
                  ? 'gradient-bg text-white'
                  : 'bg-theme-tertiary text-accent-cyan'
                }
              `}>
                {industry.icon}
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-theme-primary mb-2">
                {industry.name}
              </h3>
              <p className="text-theme-tertiary text-sm mb-4">
                {industry.description}
              </p>

              {/* Stats */}
              <div className={`
                inline-flex items-center gap-2 text-sm font-medium
                transition-all duration-300
                ${activeCard === industry.name ? 'text-accent-cyan' : 'text-theme-muted'}
              `}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                {industry.stats}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
