import { motion } from 'motion/react';

interface StatCardProps {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

export function StatCard({ value, label, icon }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
      className="flex flex-col items-center justify-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow"
    >
      {icon && (
        <div className="mb-3 text-blue-600 dark:text-blue-400">
          {icon}
        </div>
      )}
      <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
        {value}
      </div>
      <div className="text-sm md:text-base text-gray-600 dark:text-gray-300 text-center">
        {label}
      </div>
    </motion.div>
  );
}
