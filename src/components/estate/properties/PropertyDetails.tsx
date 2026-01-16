'use client';

import { motion } from 'motion/react';
import { Bed, Bath, Maximize, Calendar, Home, Car, MapPin } from 'lucide-react';
import type { Property } from '../../../data/properties';

interface PropertyDetailsProps {
  property: Property;
}

export function PropertyDetails({ property }: PropertyDetailsProps) {
  const details = [
    {
      icon: <Bed className="w-5 h-5" />,
      label: 'Bedrooms',
      value: property.bedrooms.toString(),
    },
    {
      icon: <Bath className="w-5 h-5" />,
      label: 'Bathrooms',
      value: property.bathrooms.toString(),
    },
    {
      icon: <Maximize className="w-5 h-5" />,
      label: 'Square Footage',
      value: `${property.sqft.toLocaleString()} sqft`,
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      label: 'Year Built',
      value: property.yearBuilt?.toString() || 'N/A',
    },
    {
      icon: <Home className="w-5 h-5" />,
      label: 'Property Type',
      value: property.propertyType || 'N/A',
    },
    {
      icon: <Car className="w-5 h-5" />,
      label: 'Garage Spaces',
      value: property.garageSpaces ? `${property.garageSpaces} cars` : 'N/A',
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: 'Lot Size',
      value: property.lotSize && property.lotSize > 0
        ? `${property.lotSize.toLocaleString()} sqft`
        : 'N/A',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 p-6 shadow-sm"
    >
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Property Details
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {details.map((detail, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="flex items-start gap-3 p-4 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <div className="flex-shrink-0 p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <div className="text-blue-600 dark:text-blue-400">
                {detail.icon}
              </div>
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                {detail.label}
              </p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {detail.value}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Full Address */}
      {property.address && property.city && property.state && property.zipCode && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.4 }}
          className="mt-6 p-4 rounded-lg bg-gray-50 dark:bg-gray-800"
        >
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                Full Address
              </p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {property.address}
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                {property.city}, {property.state} {property.zipCode}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
