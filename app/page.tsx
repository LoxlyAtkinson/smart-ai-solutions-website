import Link from 'next/link';
import { KEY_LOCATIONS } from '@/lib/constants';
import AIAutomationConsole from '@/components/AIAutomationConsole';
import ProcessSteps from '@/components/ProcessSteps';
import UniversalSolutions from '@/components/UniversalSolutions';
import SuccessStories from '@/components/SuccessStories';
import IndustryCards from '@/components/IndustryCards';
import PricingTiers from '@/components/PricingTiers';
import CTASection from '@/components/CTASection';

export default function HomePage() {
  return (
    <div className="bg-theme-primary">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-theme-primary">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <span className="inline-block px-4 py-2 rounded-full text-sm font-medium gradient-bg text-white mb-6 animate-fade-in-up">
                AI Development & Automation Services South Africa
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-theme-primary mb-6 leading-tight animate-fade-in-up animate-delay-100">
                Transform Your Business with{' '}
                <span className="gradient-text">
                  AI-Powered Automation
                </span>
              </h1>
              <p className="text-xl text-theme-secondary mb-8 max-w-xl animate-fade-in-up animate-delay-200">
                Rent dedicated AI developers, automate your workflows, and achieve 2000% productivity improvements.
                Serving Cape Town, Johannesburg, Durban & all of South Africa.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up animate-delay-300">
                <a
                  href="https://calendly.com/loxly-lbtec/ai-partnership"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gradient flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Book Free Consultation
                </a>
                <a
                  href="https://wa.me/27659595725"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp Us
                </a>
              </div>
            </div>

            {/* Right Content - AI Console */}
            <div className="animate-fade-in-up animate-delay-400">
              <AIAutomationConsole />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-theme-secondary border-y border-theme-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text">2000%</div>
              <div className="text-theme-tertiary">Productivity Increase</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text">20+</div>
              <div className="text-theme-tertiary">Years AI Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text">100+</div>
              <div className="text-theme-tertiary">Projects Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text">63+</div>
              <div className="text-theme-tertiary">Locations Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Universal AI Solutions Section */}
      <UniversalSolutions />

      {/* Success Stories Carousel */}
      <SuccessStories />

      {/* Industries We Transform */}
      <IndustryCards />

      {/* Process Steps */}
      <ProcessSteps />

      {/* Pricing Tiers */}
      <PricingTiers />

      {/* Locations Section */}
      <section className="py-20 bg-theme-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-theme-primary mb-4">
              Serving All of <span className="gradient-text">South Africa</span>
            </h2>
            <p className="text-theme-secondary max-w-2xl mx-auto">
              Remote and on-site AI services available nationwide
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {KEY_LOCATIONS.map((location) => (
              <Link
                key={location.slug}
                href={`/locations/${location.slug}`}
                className="card-theme p-4 text-center group"
              >
                <div className="font-semibold text-lg text-theme-primary group-hover:text-accent-cyan transition">
                  {location.name}
                </div>
                <div className="text-sm text-theme-muted">{location.province}</div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/locations" className="btn-outline inline-flex items-center gap-2">
              View All Locations
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-theme-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-theme-primary mb-4">
              Why Choose <span className="gradient-text">Smart AI Solutions</span>?
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card-theme p-8">
              <div className="w-14 h-14 gradient-bg rounded-xl flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-theme-primary mb-2">Dedicated AI Developers</h3>
              <p className="text-theme-tertiary">
                Rent skilled AI developers who work exclusively on your projects, fully integrated with your team.
              </p>
            </div>
            <div className="card-theme p-8">
              <div className="w-14 h-14 gradient-bg-reverse rounded-xl flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-theme-primary mb-2">Proven Results</h3>
              <p className="text-theme-tertiary">
                Our clients achieve up to 2000% productivity improvements through strategic AI implementation.
              </p>
            </div>
            <div className="card-theme p-8">
              <div className="w-14 h-14 gradient-bg rounded-xl flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-theme-primary mb-2">South African Expertise</h3>
              <p className="text-theme-tertiary">
                Local team understanding South African business needs, regulations, and market dynamics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  );
}
