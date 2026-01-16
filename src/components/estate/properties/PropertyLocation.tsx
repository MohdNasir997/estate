'use client';

import { motion } from 'motion/react';
import { MapPin, Navigation } from 'lucide-react';

interface PropertyLocationProps {
  address: string;
  city: string;
  state: string;
  zipCode: string;
}

export function PropertyLocation({ address, city, state, zipCode }: PropertyLocationProps) {
  const fullAddress = `${address}, ${city}, ${state} ${zipCode}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 p-6 shadow-sm"
    >
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Location
      </h2>

      <div className="space-y-6">
        {/* Address Details */}
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
            <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
              Property Address
            </p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {address}
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              {city}, {state} {zipCode}
            </p>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600 dark:text-gray-400 font-medium">
                Map View
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-500">
                {fullAddress}
              </p>
            </div>
          </div>

          {/* Get Directions Button */}
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 right-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-lg transition-colors"
          >
            <Navigation className="w-4 h-4" />
            <span className="font-medium">Get Directions</span>
          </motion.a>
        </div>

        {/* Nearby Locations Info */}
        <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            This property is located in a prime area with easy access to local amenities,
            restaurants, shopping centers, and entertainment venues.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
