'use client';

import { motion } from 'motion/react';
import { Star, Phone, Mail, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import type { Agent } from '../../../data/agents';

interface PropertyAgentProps {
  agent: Agent;
}

export function PropertyAgent({ agent }: PropertyAgentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 p-6 shadow-sm"
    >
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Contact Agent
      </h2>

      <div className="space-y-6">
        {/* Agent Profile */}
        <div className="flex items-start gap-4">
          <div className="relative flex-shrink-0 w-20 h-20 rounded-full overflow-hidden border-2 border-gray-200 dark:border-gray-700">
            <Image
              src={agent.image}
              alt={agent.name}
              fill
              className="object-cover"
            />
          </div>

          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
              {agent.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              {agent.role}
            </p>
            
            {/* Rating */}
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < agent.rating
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300 dark:text-gray-600'
                  }`}
                />
              ))}
              <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                {agent.rating}/5
              </span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {agent.propertiesSold}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Properties Sold
            </p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {agent.rating}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Rating
            </p>
          </div>
        </div>

        {/* Contact Buttons */}
        <div className="space-y-3">
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={`tel:+1234567890`}
            className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-semibold transition-colors"
          >
            <Phone className="w-5 h-5" />
            <span>Call Now</span>
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={`mailto:${agent.name.toLowerCase().replace(' ', '.')}@vistahaven.com`}
            className="flex items-center justify-center gap-2 w-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white px-4 py-3 rounded-lg font-semibold transition-colors"
          >
            <Mail className="w-5 h-5" />
            <span>Send Email</span>
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={`https://wa.me/1234567890`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg font-semibold transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            <span>WhatsApp</span>
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}
