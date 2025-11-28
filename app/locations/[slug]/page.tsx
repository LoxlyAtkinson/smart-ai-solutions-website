import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllLocations, getPagesByLocation } from '@/lib/data';
import { KEY_LOCATIONS, SERVICES } from '@/lib/constants';
import ServiceCard from '@/components/ServiceCard';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const allLocations = getAllLocations();
  const keyLocationSlugs = KEY_LOCATIONS.map(l => l.slug);
  const allSlugs = [...new Set([...keyLocationSlugs, ...allLocations.map(l => l.id)])];

  return allSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const keyLoc = KEY_LOCATIONS.find(l => l.slug === slug);
  const allLoc = getAllLocations().find(l => l.id === slug);

  if (!keyLoc && !allLoc) {
    return { title: 'Location Not Found' };
  }

  const name = keyLoc?.name || allLoc?.name || 'Unknown';

  return {
    title: `AI Services in ${name}`,
    description: `Professional AI development, automation and business intelligence services in ${name}, South Africa. Transform your business with Smart AI Solutions.`,
  };
}

export default async function LocationPage({ params }: PageProps) {
  const { slug } = await params;
  const keyLocation = KEY_LOCATIONS.find(l => l.slug === slug);
  const allLocation = getAllLocations().find(l => l.id === slug);

  if (!keyLocation && !allLocation) {
    notFound();
  }

  const locationName = keyLocation?.name || allLocation?.name || 'Unknown';
  const pages = getPagesByLocation(slug);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              AI Services in {locationName}
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Professional AI development and automation services for businesses in {locationName}
            </p>
          </div>
        </div>
      </section>

      {/* Available Services */}
      {pages.length > 0 ? (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Available Services in {locationName}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pages.map((page) => (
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
      ) : (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Services Available in {locationName}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-blue-600 transition">
                    {service.name}
                  </h3>
                  <p className="text-sm text-gray-500">{service.category}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Location Info */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            About Our Services in {locationName}
          </h2>
          <div className="prose prose-lg max-w-none text-gray-600">
            <p>
              Smart AI Solutions provides comprehensive AI development and automation services
              to businesses in {locationName}. Our remote-first approach means we can deliver
              the same high-quality solutions regardless of your location in South Africa.
            </p>
            <p>
              From AI developer rental and team enablement to chatbots, process automation,
              and predictive analytics, we offer a full suite of AI services tailored to
              {locationName} businesses.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready for AI Services in {locationName}?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Book a free consultation to discuss your AI requirements
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://calendly.com/loxly-lbtec/ai-partnership"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-medium text-lg hover:bg-gray-100 transition"
            >
              Book Free Consultation
            </a>
            <a
              href="https://wa.me/27722831551"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border-2 border-white text-white px-8 py-4 rounded-lg font-medium text-lg hover:bg-white/10 transition"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
