'use client';

import { motion } from 'motion/react';
import { Home, Building2, Users, Info, Phone } from 'lucide-react';
import { CTAButton } from '../ui/CTAButton';
import { ThemeToggle } from '../ui/ThemeToggle';
import Link from 'next/link';

export function Navbar() {
  const navItems = [
    { name: 'Home', href: '/', icon: <Home className="w-4 h-4" /> },
    { name: 'Services', href: '/#services', icon: <Building2 className="w-4 h-4" /> },
    { name: 'Properties', href: 'properties', icon: <Building2 className="w-4 h-4" /> },
    { name: 'About', href: '/#about', icon: <Info className="w-4 h-4" /> },
    { name: 'Agents', href: 'agents', icon: <Users className="w-4 h-4" /> },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-sm"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="#home" className="flex items-start lg:items-center space-x-2">
            <div className="w-8 h-8 lg:w-9 lg:h-9  bg-black dark:bg-white rounded-lg hidden lg:flex items-center justify-center">
              <Home className="w-5 h-5 md:w-6 md:h-6 lg:w-6 lg:h-6 text-white dark:text-black" />
            </div>
            <span className="text-base  lg:text-xl font-bold text-gray-900 dark:text-white">
              VISTAHAVEN
            </span>
          </Link>

          {/* Navigation Links - Desktop */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center space-x-2 text-sm md:text-base text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
            {/* Theme Toggle */}
            <ThemeToggle />

            {/* CTA Button */}
            <div className='hidden lg:block'>
              <CTAButton variant="primary" size="sm" icon={<Phone className="w-4 h-4" />}>
                <span className="text-sm md:text-base">Contact Us Now</span>
              </CTAButton>
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
