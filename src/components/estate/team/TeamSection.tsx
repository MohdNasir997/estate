'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { TeamStats } from './TeamStats';

export function TeamSection() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              {/* Image Container with Responsive Height */}
              <div className="relative w-full h-[120vh]  sm:h-[135vh]   overflow-hidden rounded-lg ">
                <Image
                  src="/assets/agent_1.jpg"
                  alt="Our Team - Professional real estate agents dedicated to excellence"
                  width={800}
                  height={400}
                  className="object-cover w-full h-full  transition-transform duration-300 hover:scale-105"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={90}
                  
                />
              </div>
              {/* Decorative Elements */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl hidden md:block" />
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-blue-600/10 rounded-full blur-3xl hidden md:block" />
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              REDEFINING EXCELLENCE IN REAL ESTATE
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              At Vistahaven, we specialize in luxury properties and client satisfaction. Our team of experienced professionals is dedicated to providing personalized service that exceeds expectations. With over 200 successful projects and a 90% client retention rate, we&apos;ve built our reputation on trust, expertise, and results.
            </p>

            {/* Team Stats */}
            <TeamStats />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
