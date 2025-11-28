import { Metadata } from 'next';
import { getBusinessProfile } from '@/lib/data';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Smart AI Solutions - your partner for AI development, automation, and business intelligence in South Africa.',
};

export default function AboutPage() {
  const profile = getBusinessProfile();

  return (
    <div className="bg-theme-primary transition-colors duration-300">
      {/* Hero */}
      <section className="gradient-bg text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              About Smart AI Solutions
            </h1>
            <p className="text-xl text-gray-100 max-w-2xl mx-auto">
              {profile.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-theme-primary transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-theme-primary mb-6">Our Mission</h2>
            <p className="text-xl text-theme-secondary leading-relaxed">
              To empower South African businesses with cutting-edge AI technology,
              making advanced automation and machine learning accessible to organizations
              of all sizes. We believe every business deserves access to the productivity
              gains that AI can deliver.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-theme-secondary transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-accent-cyan">2000%</div>
              <div className="text-theme-secondary mt-1">Productivity Increase</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent-cyan">20+</div>
              <div className="text-theme-secondary mt-1">Years Combined Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent-cyan">100+</div>
              <div className="text-theme-secondary mt-1">Projects Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent-cyan">63+</div>
              <div className="text-theme-secondary mt-1">Locations Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-16 bg-theme-primary transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-theme-primary mb-12 text-center">What We Do</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card-theme p-8">
              <div className="w-14 h-14 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-accent-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-theme-primary mb-2">AI Developer Rental</h3>
              <p className="text-theme-secondary">
                Rent dedicated AI developers who work exclusively on your projects,
                fully integrated with your team.
              </p>
            </div>
            <div className="card-theme p-8">
              <div className="w-14 h-14 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-theme-primary mb-2">Process Automation</h3>
              <p className="text-theme-secondary">
                Automate repetitive tasks and workflows to save time, reduce errors,
                and free your team for higher-value work.
              </p>
            </div>
            <div className="card-theme p-8">
              <div className="w-14 h-14 bg-green-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-theme-primary mb-2">AI Chatbots</h3>
              <p className="text-theme-secondary">
                Deploy intelligent chatbots for customer service, sales,
                and internal support across WhatsApp, web, and more.
              </p>
            </div>
            <div className="card-theme p-8">
              <div className="w-14 h-14 bg-orange-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-theme-primary mb-2">Predictive Analytics</h3>
              <p className="text-theme-secondary">
                Leverage machine learning to forecast trends, optimize operations,
                and make data-driven decisions.
              </p>
            </div>
            <div className="card-theme p-8">
              <div className="w-14 h-14 bg-red-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-theme-primary mb-2">Team Enablement</h3>
              <p className="text-theme-secondary">
                Train your team to leverage AI tools effectively, boosting
                productivity across your organization.
              </p>
            </div>
            <div className="card-theme p-8">
              <div className="w-14 h-14 bg-indigo-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-theme-primary mb-2">AI Integration</h3>
              <p className="text-theme-secondary">
                Seamlessly integrate AI capabilities into your existing systems
                and workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-theme-secondary transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-theme-primary mb-12 text-center">Why Choose Us</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-accent-cyan/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-accent-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg text-theme-primary mb-2">Local Expertise</h3>
                <p className="text-theme-secondary">
                  We understand South African business needs, regulations, and market dynamics.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-accent-cyan/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-accent-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg text-theme-primary mb-2">Proven Results</h3>
                <p className="text-theme-secondary">
                  Our clients consistently achieve significant productivity improvements and ROI.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-accent-cyan/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-accent-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg text-theme-primary mb-2">Dedicated Support</h3>
                <p className="text-theme-secondary">
                  Personal attention and ongoing support throughout your AI journey.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-accent-cyan/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-accent-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg text-theme-primary mb-2">Flexible Solutions</h3>
                <p className="text-theme-secondary">
                  Tailored AI solutions that scale with your business needs and budget.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 gradient-bg text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Book a free consultation to discuss how AI can transform your business
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://calendly.com/loxly-lbtec/ai-partnership"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-cyan-600 px-8 py-4 rounded-lg font-medium text-lg hover:bg-gray-100 transition"
            >
              Book Free Consultation
            </a>
            <a
              href="/contact"
              className="inline-block border-2 border-white text-white px-8 py-4 rounded-lg font-medium text-lg hover:bg-white/10 transition"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
