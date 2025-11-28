import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getAllServicePages, getServicePage } from '@/lib/data';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const pages = getAllServicePages();
  return pages.map((page) => ({
    id: page.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const page = getServicePage(id);

  if (!page) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: page.pageTitle,
    description: page.metaDescription,
    openGraph: {
      title: page.pageTitle,
      description: page.metaDescription,
      type: 'website',
      locale: 'en_ZA',
      images: page.images?.heroImage ? [{ url: page.images.heroImage.url }] : [],
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { id } = await params;
  const page = getServicePage(id);

  if (!page) {
    notFound();
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 text-white py-20 lg:py-28">
        {page.images?.heroImage?.url && (
          <div className="absolute inset-0">
            <Image
              src={page.images.heroImage.url}
              alt={page.images.heroImage.alt || page.heroHeadline}
              fill
              className="object-cover opacity-20"
              priority
            />
          </div>
        )}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Link href="/services" className="text-blue-300 hover:text-blue-200">
                Services
              </Link>
              <span className="text-gray-400">/</span>
              <Link href={`/locations/${page.locationSlug}`} className="text-blue-300 hover:text-blue-200">
                {page.location}
              </Link>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {page.heroHeadline}
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              {page.heroSubheadline}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://calendly.com/loxly-lbtec/ai-partnership"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-medium text-lg hover:opacity-90 transition text-center"
              >
                {page.ctaPrimary || 'Book Free Consultation'}
              </a>
              {page.ctaPhone && (
                <a
                  href={`tel:${page.ctaPhone.replace(/\s/g, '')}`}
                  className="bg-white/10 backdrop-blur text-white px-8 py-4 rounded-lg font-medium text-lg hover:bg-white/20 transition text-center"
                >
                  Call {page.ctaPhone}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Price & Quick Info */}
      {(page.priceRange || page.yearsExperience) && (
        <section className="py-8 bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-8 justify-center">
              {page.priceRange && (
                <div className="text-center">
                  <div className="text-sm text-gray-500">Starting from</div>
                  <div className="text-2xl font-bold text-blue-600">
                    {page.priceRange.split('|')[0].trim().split('-')[0].trim()}
                  </div>
                </div>
              )}
              {page.yearsExperience && (
                <div className="text-center">
                  <div className="text-sm text-gray-500">Years Experience</div>
                  <div className="text-2xl font-bold text-blue-600">{page.yearsExperience}+</div>
                </div>
              )}
              <div className="text-center">
                <div className="text-sm text-gray-500">Location</div>
                <div className="text-2xl font-bold text-blue-600">{page.location}</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Description */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            About {page.service} in {page.location}
          </h2>
          <div className="prose prose-lg max-w-none text-gray-600">
            <p>{page.description}</p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      {page.benefits && page.benefits.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              Key Benefits
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {page.benefits.map((benefit, idx) => (
                <div key={idx} className="bg-gray-50 p-6 rounded-xl">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Client Results */}
      {page.clientResults && page.clientResults.length > 0 && (
        <section className="py-16 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-12 text-center">
              Proven Results
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {page.clientResults.map((result, idx) => (
                <div key={idx} className="bg-white/10 p-6 rounded-xl text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">{result.metric}</div>
                  <p className="text-gray-300">{result.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Guarantees */}
      {page.guarantees && page.guarantees.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Our Guarantees
            </h2>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <ul className="space-y-4">
                {page.guarantees.map((guarantee, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <span className="text-gray-700">{guarantee}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {page.faq && page.faq.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {page.faq.map((item, idx) => (
                <div key={idx} className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">{item.question}</h3>
                  <p className="text-gray-600">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready for {page.service} in {page.location}?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Get started with a free consultation to discuss your requirements
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://calendly.com/loxly-lbtec/ai-partnership"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-medium text-lg hover:bg-gray-100 transition"
            >
              Book Free Consultation
            </a>
            <a
              href="https://wa.me/27722831551"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-medium text-lg hover:bg-white/10 transition flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Structured Data */}
      {page.structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(page.structuredData) }}
        />
      )}
    </div>
  );
}
