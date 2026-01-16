'use client';

import { motion } from 'motion/react';
import { agents } from '../../../data/agents';
import { SectionHeader } from '../ui/SectionHeader';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Mail, Phone, Linkedin } from 'lucide-react';
import Link from 'next/link';

export function AgentsSection() {
  return (
    <section id="agents" className="py-20 bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            title="Meet Our Expert Agents"
            subtitle="Our team of experienced professionals is dedicated to helping you find your perfect property"
          />
        </motion.div>

        {/* Agents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {agents.map((agent, index) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              {/* Shining Light Effect Shadow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-transparent to-teal-400 opacity-0 group-hover:opacity-30 blur-2xl rounded-2xl transition-opacity duration-500 pointer-events-none" />
              
              {/* Card Container */}
              <div className="relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700">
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

                  {/* Hover Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end justify-center pb-6"
                  >
                    <div className="flex gap-3">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white text-gray-900 p-2 rounded-full hover:bg-blue-600 hover:text-white transition-colors"
                        aria-label={`Email ${agent.name}`}
                      >
                        <Mail className="w-5 h-5" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white text-gray-900 p-2 rounded-full hover:bg-blue-600 hover:text-white transition-colors"
                        aria-label={`Call ${agent.name}`}
                      >
                        <Phone className="w-5 h-5" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white text-gray-900 p-2 rounded-full hover:bg-blue-600 hover:text-white transition-colors"
                        aria-label={`View ${agent.name}'s LinkedIn`}
                      >
                        <Linkedin className="w-5 h-5" />
                      </motion.button>
                    </div>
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

                  {/* CTA Button */}
                  <Link href={`/contact/agent/${agent.id}`}>
                    <button className="w-full bg-gray-900 text-white hover:bg-blue-600 dark:bg-white dark:text-gray-900 dark:hover:bg-blue-600 dark:hover:text-white transition-colors py-3 px-6 rounded-full font-semibold">
                      Contact Agent
                    </button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
