'use client';

import { motion } from 'motion/react';
import { teamStats } from '../../../data/stats';

export function TeamStats() {
  return (
    <div className="grid grid-cols-2 gap-6">
      {teamStats.map((stat, index) => (
        <motion.div
          key={stat.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ scale: 1.05 }}
          className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg"
        >
          <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            {stat.value}
          </div>
          <div className="text-sm md:text-base text-gray-600 dark:text-gray-300">
            {stat.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
