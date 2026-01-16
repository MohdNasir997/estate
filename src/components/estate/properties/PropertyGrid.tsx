'use client';

import { PropertyCard } from './PropertyCard';
import { CTAButton } from '../ui/CTAButton';
import { featuredProperties } from '../../../data/properties';

export function PropertyGrid() {
  return (
    <section id="properties" className="py-20 bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Properties
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover our handpicked selection of premium properties that match your lifestyle and investment goals.
          </p>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <CTAButton variant="primary" size="lg">
            View All Properties
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
