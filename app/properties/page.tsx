'use client';

import { useState, useMemo } from 'react';
import { Navbar } from '@/src/components/estate/layout/Navbar';
import { Footer } from '@/src/components/estate/layout/Footer';
import { MobileNav } from '@/src/components/estate/layout/MobileNav';
import { PropertyCard } from '@/src/components/estate/properties/PropertyCard';
import { SectionHeader } from '@/src/components/estate/ui/SectionHeader';
import { PropertyFilters, type PropertyFilterState } from '@/src/components/estate/properties/PropertyFilters';
import { properties } from '@/src/data/properties';
import { motion, AnimatePresence } from 'motion/react';

export default function PropertiesPage() {
  const [filters, setFilters] = useState<PropertyFilterState>({
    type: 'all',
    propertyType: 'all',
    bedrooms: 'all',
    priceRange: 'all',
  });

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      // Filter by type (sale/rent)
      if (filters.type !== 'all' && property.type !== filters.type) {
        return false;
      }

      // Filter by property type (Single Family/Condo)
      if (filters.propertyType !== 'all' && property.propertyType !== filters.propertyType) {
        return false;
      }

      // Filter by bedrooms
      if (filters.bedrooms !== 'all') {
        const minBedrooms = parseInt(filters.bedrooms);
        if (property.bedrooms < minBedrooms) {
          return false;
        }
      }

      // Filter by price range
      if (filters.priceRange !== 'all') {
        const [minPrice, maxPrice] = filters.priceRange.split('-').map(Number);
        if (property.price < minPrice || property.price > maxPrice) {
          return false;
        }
      }

      return true;
    });
  }, [filters]);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-900 dark:to-blue-950 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                Our Properties
              </h1>
              <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
                Discover our complete collection of premium properties for sale and rent in the most desirable locations.
              </p>
            </div>
          </div>
        </div>

        {/* Properties Grid */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <SectionHeader
              title="All Properties"
              subtitle="Explore our complete portfolio of luxury properties, from stunning single-family homes to modern condos and beachfront estates."
            />

            {/* Filters */}
            <PropertyFilters onFilterChange={setFilters} />

            {/* Results Count */}
            <div className="mb-6">
              <p className="text-gray-600 dark:text-gray-300">
                Showing <span className="font-semibold text-gray-900 dark:text-white">{filteredProperties.length}</span> of{' '}
                <span className="font-semibold text-gray-900 dark:text-white">{properties.length}</span> properties
              </p>
            </div>

            {/* Responsive Grid Layout */}
            <AnimatePresence mode="popLayout">
              {filteredProperties.length > 0 ? (
                <motion.div
                  layout
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8"
                >
                  {filteredProperties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-20"
                >
                  <p className="text-xl text-gray-600 dark:text-gray-300">
                    No properties match your current filters. Try adjusting your criteria.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>
      <Footer />
      <MobileNav />
    </>
  );
}
