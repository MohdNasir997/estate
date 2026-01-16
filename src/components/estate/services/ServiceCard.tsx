'use client';

import { motion } from 'motion/react';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Home, User, Calendar, DollarSign, TrendingUp, FileText } from 'lucide-react';
import type { Service } from '../../../data/services';

interface ServiceCardProps {
  service: Service;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Home,
  User,
  Calendar,
  DollarSign,
  TrendingUp,
  FileText,
};

export function ServiceCard({ service }: ServiceCardProps) {
  const IconComponent = iconMap[service.iconName];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
    >
      <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer group">
        <CardContent className="p-6 h-full flex flex-col">
          {/* Icon */}
          <div className="mb-4">
            {IconComponent && (
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                <IconComponent className="w-7 h-7" />
              </div>
            )}
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
            {service.title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 dark:text-gray-300 flex-1">
            {service.description}
          </p>

          {/* Arrow */}
          <div className="mt-4 flex items-center text-blue-600 dark:text-blue-400 font-medium group-hover:gap-2 transition-all">
            Learn More
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
