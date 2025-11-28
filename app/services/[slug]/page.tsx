import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getPagesByService, SERVICE_IMAGES } from '@/lib/data';
import { SERVICES } from '@/lib/constants';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find(s => s.slug === slug);

  if (!service) {
    return { title: 'Service Not Found' };
  }

  return {
    title: `${service.name} Services South Africa | Pricing & Locations`,
    description: `Professional ${service.name} services across South Africa. Compare prices by location. AI development, automation and business intelligence by Smart AI Solutions.`,
  };
}

export default async function ServiceCategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const service = SERVICES.find(s => s.slug === slug);

  if (!service) {
    notFound();
  }

  const pages = getPagesByService(slug);
  const serviceImage = SERVICE_IMAGES[slug];

  // Extract pricing info from all pages
  const pricingByLocation = pages.map(page => {
    let setupMin = '', setupMax = '', monthlyMin = '', monthlyMax = '';
    if (page.priceRange) {
      const setupMatch = page.priceRange.match(/Setup:\s*(R[\d,]+)\s*-\s*(R[\d,]+)/i);
      const monthlyMatch = page.priceRange.match(/Monthly:\s*(R[\d,]+)\s*-\s*(R[\d,]+)/i);
      const hourlyMatch = page.priceRange.match(/(R[\d,]+)\s*-\s*(R[\d,]+)\/month/i);

      if (setupMatch) {
        setupMin = setupMatch[1];
        setupMax = setupMatch[2];
      }
      if (monthlyMatch) {
        monthlyMin = monthlyMatch[1];
        monthlyMax = monthlyMatch[2];
      }
      if (hourlyMatch && !setupMatch) {
        monthlyMin = hourlyMatch[1];
        monthlyMax = hourlyMatch[2];
      }
    }
    return {
      id: page.id,
      location: page.location,
      province: page.province || 'South Africa',
      setupMin,
      setupMax,
      monthlyMin,
      monthlyMax,
      priceRange: page.priceRange || 'Contact for pricing'
    };
  });

  return (
    <div className="bg-theme-primary transition-colors duration-300">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {service.name}
            </h1>
            <p className="text-lg text-gray-100 max-w-2xl mx-auto mb-8">
              Professional {service.name.toLowerCase()} services available across South Africa.
              Compare pricing by location below.
            </p>

            {/* Location Tabs */}
            <div className="flex flex-wrap justify-center gap-1 border-b border-white/20 pb-0">
              {pages.map((page, idx) => (
                <Link
                  key={page.id}
                  href={`#${page.locationSlug}`}
                  className={`px-4 py-3 text-sm font-medium transition-colors border-b-2 -mb-[2px] ${
                    idx === 0
                      ? 'text-white border-white'
                      : 'text-gray-300 border-transparent hover:text-white hover:border-gray-400'
                  }`}
                >
                  {page.location}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing by Location Table */}
      {pages.length > 0 && (
        <section className="py-16 bg-theme-secondary transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-theme-primary mb-2 text-center">
              {service.name} Pricing by Location
            </h2>
            <p className="text-theme-tertiary text-center mb-8">
              Click on any location to view full details and book a consultation
            </p>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-hidden rounded-xl border border-theme-primary bg-theme-card shadow-sm">
              <table className="w-full">
                <thead>
                  <tr className="gradient-bg">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Location</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Province</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Pricing</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-white">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-theme-primary">
                  {pricingByLocation.map((item, idx) => (
                    <tr key={item.id} className="bg-theme-card hover:bg-theme-card-hover transition-colors">
                      <td className="px-6 py-4">
                        <span className="font-semibold text-theme-primary">{item.location}</span>
                      </td>
                      <td className="px-6 py-4 text-theme-secondary">{item.province}</td>
                      <td className="px-6 py-4">
                        <span className="text-accent-cyan font-medium text-sm">{item.priceRange}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Link
                          href={`/s/${item.id}`}
                          className="btn-gradient text-sm px-5 py-2"
                        >
                          View Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-4">
              {pricingByLocation.map((item) => (
                <Link
                  key={item.id}
                  href={`/s/${item.id}`}
                  className="card-theme block p-5"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-lg text-theme-primary">{item.location}</h3>
                      <p className="text-sm text-theme-tertiary">{item.province}</p>
                    </div>
                    <span className="bg-accent-cyan/20 text-accent-cyan text-xs font-medium px-2 py-1 rounded">
                      View →
                    </span>
                  </div>
                  <div className="text-accent-cyan font-medium text-sm">
                    {item.priceRange}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Service Cards Grid */}
      {pages.length > 0 && (
        <section className="py-16 bg-theme-primary transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-theme-primary mb-2 text-center">
              Explore {service.name} by Location
            </h2>
            <p className="text-theme-tertiary text-center mb-10">
              Select a location to view detailed service information and pricing
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pages.map((page) => (
                <Link
                  key={page.id}
                  href={`/s/${page.id}`}
                  id={page.locationSlug}
                  className="block group"
                >
                  <div className="card-theme overflow-hidden h-full flex flex-col">
                    {/* Image */}
                    <div className="relative h-52 gradient-bg">
                      {page.images?.heroImage?.url && (
                        <Image
                          src={page.images.heroImage.url}
                          alt={page.images.heroImage.alt || `${page.service} in ${page.location}`}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <span className="inline-block bg-accent-cyan text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                          {page.location}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="font-bold text-lg text-theme-primary mb-3 group-hover:text-accent-cyan transition-colors">
                        {page.service} in {page.location}
                      </h3>
                      <p className="text-theme-secondary text-sm mb-4 line-clamp-2">
                        {page.shortDescription}
                      </p>

                      {/* Benefits as bullet points */}
                      {page.benefits && page.benefits.length > 0 && (
                        <ul className="space-y-2 mb-4 flex-1">
                          {page.benefits.slice(0, 3).map((benefit, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-theme-secondary">
                              <svg className="w-4 h-4 text-accent-cyan mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                              {benefit.title}
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Price & CTA */}
                      <div className="pt-4 border-t border-theme-primary">
                        {page.priceRange && (
                          <p className="text-sm text-theme-tertiary mb-2">
                            <span className="font-semibold text-accent-cyan">{page.priceRange.split('|')[0].trim()}</span>
                          </p>
                        )}
                        <span className="text-accent-cyan font-medium text-sm group-hover:underline inline-flex items-center gap-1">
                          Learn More
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* No Pages State */}
      {pages.length === 0 && (
        <section className="py-16 bg-theme-secondary transition-colors duration-300">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-theme-secondary mb-8">
              {service.name} services are available across South Africa. Contact us for availability in your area.
            </p>
          </div>
        </section>
      )}

      {/* Service Description */}
      <section className="py-16 bg-theme-secondary transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-theme-primary mb-6">
            About {service.name}
          </h2>
          <div className="prose prose-lg max-w-none text-theme-secondary space-y-4">
            <p>
              Smart AI Solutions provides professional {service.name.toLowerCase()} services
              to businesses across South Africa. Our team of experienced AI developers and
              automation specialists can help transform your operations with cutting-edge
              technology solutions.
            </p>
            <p>
              Whether you're in Cape Town, Johannesburg, Durban, or anywhere else in South Africa,
              our remote-first approach means we can deliver exceptional {service.name.toLowerCase()}
              solutions tailored to your specific business needs.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-bg text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get Started with {service.name}
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Book a free consultation to discuss your requirements
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://calendly.com/loxly-lbtec/ai-partnership"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-cyan-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition shadow-lg hover:shadow-xl"
            >
              Book Free Consultation
            </a>
            <a
              href="https://wa.me/27722831551"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-green-600 transition shadow-lg"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
