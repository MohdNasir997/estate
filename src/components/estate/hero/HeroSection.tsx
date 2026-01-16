'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { CTAButton } from '../ui/CTAButton';
import { HeroStats } from './HeroStats';
import { FeaturedAgents } from './FeaturedAgents';
import { MobileHeroSection } from './MobileHeroSection';
import { heroContent } from '../../../data/hero';

export function HeroSection() {
  return (
    <>
      {/* Mobile Hero Section - Visible on screens below 768px */}
      <div className="block md:hidden">
        <MobileHeroSection />
      </div>

      {/* Desktop Hero Section - Visible on screens 768px and above */}
      <div className="hidden md:block">
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/assets/hero_sm.png"
              alt="Real Estate Hero Background"
              fill
              priority
              quality={90 | 75}
              sizes="100vw"
              className=" object-center sm:object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
          </div>

          {/* Content */}
          <div className="relative z-10 container mx-auto px-4 py-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-4xl mx-auto"
            >
              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
              >
                {heroContent.desktop.headline}
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto"
              >
                {heroContent.desktop.description}
              </motion.p>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mb-12"
              >
                <CTAButton variant="secondary" size="lg">
                  {heroContent.desktop.ctaText}
                </CTAButton>
              </motion.div>
            </motion.div>

            {/* Hero Stats */}
            <HeroStats />

            {/* Featured Agents */}
            <FeaturedAgents />
          </div>
        </section>
      </div>
    </>
  );
}
