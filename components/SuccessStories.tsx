'use client';

import { useState, useEffect } from 'react';
import posthog from 'posthog-js';

const SUCCESS_STORIES = [
  {
    industry: 'Teachers Unions',
    title: 'Automated Member Communications',
    description: 'Implemented AI-driven communication system that handles member inquiries, newsletter distribution, and advocacy campaign coordination.',
    result: '2000% increase in member engagement',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    industry: 'Real Estate',
    title: 'Smart Property Management',
    description: 'Deployed AI agents for property valuation, market analysis, and automated client follow-ups across multiple agencies.',
    result: '280% improvement in lead conversion',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    industry: 'IT Industry',
    title: 'DevOps Automation Suite',
    description: 'Built comprehensive AI-powered development pipeline including automated testing, code review, and deployment management.',
    result: '500% faster deployment cycles',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  {
    industry: 'FM Radio Station',
    title: 'Broadcast Intelligence System',
    description: 'Created AI system for content scheduling, listener analytics, advertising optimization, and automated social media management.',
    result: '220% increase in ad revenue',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
      </svg>
    ),
  },
];

export default function SuccessStories() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SUCCESS_STORIES.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    posthog.capture('success_story_selected', {
      navigation_method: 'dot',
      story_industry: SUCCESS_STORIES[index].industry,
    });
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    // Resume auto-play after 10 seconds
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrev = () => {
    const previousIndex = (currentIndex - 1 + SUCCESS_STORIES.length) % SUCCESS_STORIES.length;
    posthog.capture('success_story_selected', {
      navigation_method: 'previous',
      story_industry: SUCCESS_STORIES[previousIndex].industry,
    });
    setCurrentIndex(previousIndex);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToNext = () => {
    const nextIndex = (currentIndex + 1) % SUCCESS_STORIES.length;
    posthog.capture('success_story_selected', {
      navigation_method: 'next',
      story_industry: SUCCESS_STORIES[nextIndex].industry,
    });
    setCurrentIndex(nextIndex);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const currentStory = SUCCESS_STORIES[currentIndex];

  return (
    <section className="py-20 bg-theme-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-theme-primary mb-4">
            Success <span className="gradient-text">Stories</span>
          </h2>
          <p className="text-theme-secondary max-w-2xl mx-auto">
            Real results from businesses across South Africa
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Main Card */}
          <div className="card-theme p-8 md:p-12 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-full blur-3xl"></div>

            <div className="relative grid md:grid-cols-2 gap-8 items-center">
              {/* Content */}
              <div className="animate-fade-in-up" key={currentIndex}>
                {/* Industry Badge */}
                <span className="inline-block px-4 py-1 rounded-full text-sm font-medium gradient-bg text-white mb-4">
                  {currentStory.industry}
                </span>

                <h3 className="text-2xl md:text-3xl font-bold text-theme-primary mb-4">
                  {currentStory.title}
                </h3>

                <p className="text-theme-secondary mb-6">
                  {currentStory.description}
                </p>

                {/* Result */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-theme-muted">Result</p>
                    <p className="text-lg font-bold gradient-text">{currentStory.result}</p>
                  </div>
                </div>
              </div>

              {/* Icon Display */}
              <div className="hidden md:flex justify-center items-center">
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center animate-float">
                  <div className="w-32 h-32 rounded-full gradient-bg flex items-center justify-center text-white">
                    {currentStory.icon}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 rounded-full bg-theme-card border border-theme-primary shadow-lg flex items-center justify-center text-theme-secondary hover:text-accent-cyan transition-colors"
            aria-label="Previous story"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 rounded-full bg-theme-card border border-theme-primary shadow-lg flex items-center justify-center text-theme-secondary hover:text-accent-cyan transition-colors"
            aria-label="Next story"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center gap-2 mt-8">
          {SUCCESS_STORIES.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`
                w-3 h-3 rounded-full transition-all duration-300
                ${index === currentIndex
                  ? 'gradient-bg w-8'
                  : 'bg-theme-tertiary hover:bg-theme-secondary'
                }
              `}
              aria-label={`Go to story ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
