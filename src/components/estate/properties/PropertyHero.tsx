'use client';

import { motion } from 'motion/react';
import { MapPin, Home, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { PropertyBadge } from './PropertyBadge';
import type { Property } from '../../../data/properties';

interface PropertyHeroProps {
  property: Property;
}

export function PropertyHero({ property }: PropertyHeroProps) {
  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"
      >
        <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
          Home
        </Link>
        <ChevronRight className="w-4 h-4" />
        <Link href="/properties" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
          Properties
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 dark:text-white font-medium">
          {property.name}
        </span>
      </motion.div>

      {/* Property Title Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="space-y-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              {property.name}
            </h1>
            
            {/* Location */}
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <MapPin className="w-5 h-5" />
              <span className="text-lg">{property.location}</span>
            </div>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-2">
            <PropertyBadge type={property.type} />
            {property.status && (
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.3 }}
                className={`px-4 py-2 rounded-full text-sm font-semibold ${
                  property.status === 'available'
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                    : property.status === 'pending'
                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                    : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                }`}
              >
                {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
              </motion.span>
            )}
          </div>
        </div>

        {/* Price */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-baseline gap-2"
        >
          <span className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            ${property.price.toLocaleString()}
          </span>
          {property.type === 'rent' && (
            <span className="text-xl text-gray-600 dark:text-gray-400">
              /month
            </span>
          )}
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap gap-6 pt-4 border-t border-gray-200 dark:border-gray-700"
        >
          <div className="flex items-center gap-2">
            <Home className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span className="text-gray-900 dark:text-white font-semibold">
              {property.bedrooms} Bedrooms
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Home className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span className="text-gray-900 dark:text-white font-semibold">
              {property.bathrooms} Bathrooms
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Home className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span className="text-gray-900 dark:text-white font-semibold">
              {property.sqft.toLocaleString()} sqft
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
