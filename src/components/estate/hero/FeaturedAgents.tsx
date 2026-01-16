'use client';

import { motion } from 'motion/react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { featuredAgentStats } from '../../../data/stats';
import { featuredAgents } from '../../../data/agents';

export function FeaturedAgents() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 1.2 }}
      className="mt-16 text-center"
    >
      <div className="flex items-center justify-center gap-2 mb-4">
        {/* Agent Avatars */}
        <div className="flex -space-x-4">
          {featuredAgents.map((agent, index) => (
            <motion.div
              key={agent.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: 1.3 + index * 0.1 }}
              whileHover={{ scale: 1.1, zIndex: 10 }}
              className="relative"
            >
              <Avatar className="w-12 h-12 md:w-14 md:h-14 border-2 border-white dark:border-gray-900">
                <AvatarImage src={agent.image} alt={agent.name} />
                <AvatarFallback>{agent.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center justify-center gap-6 text-white">
        {featuredAgentStats.map((stat, index) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.5 + index * 0.1 }}
            className="flex items-center gap-2"
          >
            <span className="text-2xl md:text-3xl font-bold">{stat.value}</span>
            <span className="text-sm md:text-base text-gray-300">{stat.label}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
