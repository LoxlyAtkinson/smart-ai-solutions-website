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
      <div className="card-theme overflow-hidden h-full flex flex-col">
        {/* Image */}
        <div className="relative h-48 gradient-bg">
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
            <span className="inline-block bg-accent-cyan text-white text-xs font-medium px-2 py-1 rounded">
              {location}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <h3 className="font-bold text-xl text-theme-primary mb-2 group-hover:text-accent-cyan transition-colors">
            {service}
          </h3>
          <p className="text-theme-secondary text-sm mb-4 line-clamp-3 flex-1">
            {shortDescription}
          </p>

          {/* Benefits Preview */}
          {benefits && benefits.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {benefits.slice(0, 3).map((benefit, idx) => (
                <span key={idx} className="inline-block bg-theme-tertiary text-theme-secondary text-xs px-2 py-1 rounded">
                  {benefit.title}
                </span>
              ))}
            </div>
          )}

          {/* Price & CTA */}
          <div className="flex justify-between items-center pt-4 border-t border-theme-primary">
            {priceRange && (
              <span className="text-sm text-theme-tertiary">
                From {priceRange.split('|')[0].trim().split('-')[0].trim()}
              </span>
            )}
            <span className="text-accent-cyan font-medium text-sm group-hover:underline">
              Learn More →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
