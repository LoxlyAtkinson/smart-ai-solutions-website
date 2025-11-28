import { Metadata } from 'next';
import Link from 'next/link';
import { getAllLocations, getPagesByLocation } from '@/lib/data';
import { KEY_LOCATIONS } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Service Locations',
  description: 'AI development and automation services available across South Africa. Cape Town, Johannesburg, Durban, Pretoria, and 60+ other locations nationwide.',
};

export default function LocationsPage() {
  const allLocations = getAllLocations();

  // Group locations by province
  const locationsByProvince = allLocations.reduce((acc, loc) => {
    const province = loc.province || 'Other';
    if (!acc[province]) acc[province] = [];
    acc[province].push(loc);
    return acc;
  }, {} as Record<string, typeof allLocations>);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Service Locations
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              AI services available across all of South Africa - remote and on-site
            </p>
          </div>
        </div>
      </section>

      {/* Key Locations */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Major Service Areas
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {KEY_LOCATIONS.map((location) => {
              const locationPages = getPagesByLocation(location.slug);
              return (
                <Link
                  key={location.slug}
                  href={`/locations/${location.slug}`}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-xl text-gray-900 mb-1 group-hover:text-blue-600 transition">
                    {location.name}
                  </h3>
                  <p className="text-gray-500 mb-2">{location.province}</p>
                  {locationPages.length > 0 && (
                    <div className="text-sm text-blue-600">
                      {locationPages.length} services available →
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* All Locations by Province */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            All Service Areas
          </h2>
          <div className="space-y-12">
            {Object.entries(locationsByProvince).map(([province, locations]) => (
              <div key={province}>
                <h3 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b">
                  {province}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {locations.map((location) => (
                    <Link
                      key={location.id}
                      href={`/locations/${location.id}`}
                      className="text-gray-600 hover:text-blue-600 transition py-2"
                    >
                      {location.name}
                      {location.businessHub && (
                        <span className="ml-1 text-xs text-blue-500">★</span>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Remote Services Note */}
      <section className="py-12 bg-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Remote Services Available Nationwide
          </h3>
          <p className="text-gray-600">
            Our AI development and automation services are available remotely across South Africa.
            No matter where you're located, we can help transform your business with AI.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Need AI services in your area?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Contact us to discuss AI solutions for your specific location
          </p>
          <a
            href="https://calendly.com/loxly-lbtec/ai-partnership"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-medium text-lg hover:bg-gray-100 transition"
          >
            Book Free Consultation
          </a>
        </div>
      </section>
    </div>
  );
}
