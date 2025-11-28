import { Metadata } from 'next';
import Link from 'next/link';
import { getAllServicePages, getPagesByService } from '@/lib/data';
import { SERVICES } from '@/lib/constants';
import ServiceCard from '@/components/ServiceCard';

export const metadata: Metadata = {
  title: 'AI Services',
  description: 'Comprehensive AI development, automation, and business intelligence services for South African businesses. AI Developer Rental, Chatbots, Process Automation, and more.',
};

export default function ServicesPage() {
  const allPages = getAllServicePages();

  return (
    <div className="bg-theme-primary transition-colors duration-300">
      {/* Hero */}
      <section className="gradient-bg text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Our AI Services
            </h1>
            <p className="text-xl text-gray-100 max-w-2xl mx-auto">
              Transform your business with comprehensive AI solutions tailored for South African enterprises
            </p>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-16 bg-theme-secondary transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => {
              const servicePages = getPagesByService(service.slug);
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="card-theme p-6 group"
                >
                  <div className="w-14 h-14 gradient-bg rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h2 className="font-bold text-xl text-theme-primary mb-2 group-hover:text-accent-cyan transition">
                    {service.name}
                  </h2>
                  <p className="text-theme-tertiary mb-3">{service.category}</p>
                  <div className="text-sm text-accent-cyan">
                    Available in {servicePages.length} locations →
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* All Service Pages */}
      {allPages.length > 0 && (
        <section className="py-16 bg-theme-primary transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-theme-primary mb-8 text-center">
              All Service Locations
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {allPages.map((page) => (
                <ServiceCard
                  key={page.id}
                  id={page.id}
                  service={page.service}
                  location={page.location}
                  shortDescription={page.shortDescription}
                  heroImage={page.images?.heroImage}
                  priceRange={page.priceRange}
                  benefits={page.benefits}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 gradient-bg text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Not sure which service you need?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Book a free consultation and we'll help you find the right AI solution
          </p>
          <a
            href="https://calendly.com/loxly-lbtec/ai-partnership"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-cyan-600 px-8 py-4 rounded-lg font-medium text-lg hover:bg-gray-100 transition"
          >
            Book Free Consultation
          </a>
        </div>
      </section>
    </div>
  );
}
