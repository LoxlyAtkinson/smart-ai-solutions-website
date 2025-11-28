import Link from 'next/link';
import Image from 'next/image';

interface ServiceCardProps {
  id: string;
  service: string;
  location: string;
  shortDescription: string;
  heroImage?: { url: string; alt: string };
  priceRange?: string;
  benefits?: Array<{ title: string; description: string }>;
}

export default function ServiceCard({
  id,
  service,
  location,
  shortDescription,
  heroImage,
  priceRange,
  benefits
}: ServiceCardProps) {
  return (
    <Link href={`/s/${id}`} className="block group">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
        {/* Image */}
        <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600">
          {heroImage?.url && (
            <Image
              src={heroImage.url}
              alt={heroImage.alt || `${service} in ${location}`}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <span className="inline-block bg-blue-600 text-white text-xs font-medium px-2 py-1 rounded">
              {location}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <h3 className="font-bold text-xl text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
            {service}
          </h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-1">
            {shortDescription}
          </p>

          {/* Benefits Preview */}
          {benefits && benefits.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {benefits.slice(0, 3).map((benefit, idx) => (
                <span key={idx} className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                  {benefit.title}
                </span>
              ))}
            </div>
          )}

          {/* Price & CTA */}
          <div className="flex justify-between items-center pt-4 border-t border-gray-100">
            {priceRange && (
              <span className="text-sm text-gray-500">
                From {priceRange.split('|')[0].trim().split('-')[0].trim()}
              </span>
            )}
            <span className="text-blue-600 font-medium text-sm group-hover:underline">
              Learn More →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
