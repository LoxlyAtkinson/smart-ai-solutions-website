import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPagesByService } from '@/lib/data';
import { SERVICES } from '@/lib/constants';
import ServiceCard from '@/components/ServiceCard';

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
    title: `${service.name} Services South Africa`,
    description: `Professional ${service.name} services across South Africa. AI development, automation and business intelligence by Smart AI Solutions.`,
  };
}

export default async function ServiceCategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const service = SERVICES.find(s => s.slug === slug);

  if (!service) {
    notFound();
  }

  const pages = getPagesByService(slug);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block bg-blue-600/20 text-blue-300 text-sm font-medium px-4 py-2 rounded-full mb-4">
              {service.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {service.name}
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Professional {service.name.toLowerCase()} services available across South Africa
            </p>
          </div>
        </div>
      </section>

      {/* Service Pages */}
      {pages.length > 0 ? (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              {service.name} by Location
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
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-gray-600 mb-8">
              {service.name} services are available across South Africa. Contact us for availability in your area.
            </p>
          </div>
        </section>
      )}

      {/* Service Description */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            About {service.name}
          </h2>
          <div className="prose prose-lg max-w-none text-gray-600">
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

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Get Started with {service.name}
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Book a free consultation to discuss your requirements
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
