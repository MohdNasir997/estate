'use client';

import { motion } from 'motion/react';
import { MapPin, Bed, Bath, Maximize, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { PropertyBadge } from './PropertyBadge';
import type { Property } from '../../../data/properties';
import Link from 'next/link';

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group"
    >
      <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow">
        <div className="relative">
          {/* Property Image */}
          <div className="relative h-64 overflow-hidden">
            <motion.img
              src={property.image}
              alt={property.name}
              className="w-full h-full  object-fill"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            />
            
            {/* Badge */}
            <div className="absolute top-4 left-4">
              <PropertyBadge type={property.type} />
            </div>

            {/* Hover Overlay - Desktop Only */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="hidden md:flex absolute inset-0 bg-black/40 items-center justify-center"
            >
              <Link href={`/properties/${property.id}`}>
              <motion.button
              
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-black px-6 py-3 rounded-full font-semibold flex items-center gap-2"
              >
                View Details
                <ArrowRight className="w-4 h-4" />
              </motion.button>
               </Link>
            </motion.div>
          </div>

          {/* Property Info */}
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              {property.name}
            </h3>
            
            {/* Location */}
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 mb-4">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{property.location}</span>
            </div>

            {/* Details */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="flex items-center gap-1 text-gray-600 dark:text-gray-300">
                <Bed className="w-4 h-4" />
                <span className="text-sm">{property.bedrooms}</span>
              </div>
              <div className="flex items-center gap-1 text-gray-600 dark:text-gray-300">
                <Bath className="w-4 h-4" />
                <span className="text-sm">{property.bathrooms}</span>
              </div>
              <div className="flex items-center gap-1 text-gray-600 dark:text-gray-300">
                <Maximize className="w-4 h-4" />
                <span className="text-sm">{property.sqft.toLocaleString()}</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                ${property.price.toLocaleString()}
                <span className="text-sm font-normal text-gray-600 dark:text-gray-300 ml-1">
                  {property.type === 'rent' ? '/mo' : ''}
                </span>
              </div>
            </div>

            {/* View Details Button - Always Visible for Touch Accessibility */}
            <div className="mt-4">
              <Link href={`/properties/${property.id}`}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  View Details
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
            </div>
          </CardContent>
        </div>
      </Card>
    </motion.div>
  );
}
