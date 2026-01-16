'use client';

import { motion } from 'motion/react';
import { Star, Mail, Phone, Linkedin, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Agent } from '../../../data/agents';
import Link from 'next/link';

interface AgentCardProps {
  agent: Agent;
}

export function AgentCard({ agent }: AgentCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group relative"
    >
      {/* Shining Light Effect Shadow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-transparent to-teal-400 opacity-0 group-hover:opacity-30 blur-2xl rounded-2xl transition-opacity duration-500 pointer-events-none" />

      {/* Card Container */}
      <Card className="relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700">
        {/* Agent Photo */}
        <div className="relative h-72 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700">
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            <Avatar className="w-full h-full rounded-none">
              <AvatarImage
                src={agent.image}
                alt={agent.name}
                className="object-fill"
              />
              <AvatarFallback className="w-full h-full rounded-none text-6xl font-bold bg-blue-600 text-white">
                {agent.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
          </motion.div>
        </div>

        {/* Agent Info */}
        <div className="p-6 text-center">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {agent.name}
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
            {agent.role}
          </p>

          {/* Rating */}
          <div className="flex items-center justify-center gap-1 mb-4">
            {[...Array(agent.rating)].map((_, i) => (
              <Star
                key={i}
                className="w-5 h-5 fill-yellow-400 text-yellow-400"
              />
            ))}
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              {agent.propertiesSold}
            </span>
            <span className="text-sm text-gray-600 dark:text-gray-300">
              Properties Sold
            </span>
          </div>

          {/* Social Buttons - Always Visible for Touch Accessibility */}
          <div className="flex items-center justify-center gap-3 mb-4">
            {agent.email && (
              <Link href={`mailto:${agent.email}`}>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white transition-colors"
                  aria-label={`Email ${agent.name}`}
                >
                  <Mail className="w-5 h-5" />
                </motion.button>
              </Link>
            )}
            {agent.phone && (
              <Link href={`tel:${agent.phone}`}>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white transition-colors"
                  aria-label={`Call ${agent.name}`}
                >
                  <Phone className="w-5 h-5" />
                </motion.button>
              </Link>
            )}
            {agent.linkedin && (
              <Link href={agent.linkedin} target="_blank" rel="noopener noreferrer">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white transition-colors"
                  aria-label={`View ${agent.name}'s LinkedIn`}
                >
                  <Linkedin className="w-5 h-5" />
                </motion.button>
              </Link>
            )}
          </div>

          {/* Contact Agent Button */}
          <Link href={`/contact/agent/${agent.id}`}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              Contact Agent
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </Link>
        </div>
      </Card>
    </motion.div>
  );
}
