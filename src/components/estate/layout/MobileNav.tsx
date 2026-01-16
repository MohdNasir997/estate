'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Home, Building2, Users, Info, Phone } from 'lucide-react';
import { CTAButton } from '../ui/CTAButton';
import { ThemeToggle } from '../ui/ThemeToggle';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '/', icon: <Home className="w-5 h-5" /> },
    { name: 'Services', href: '/#services', icon: <Building2 className="w-5 h-5" /> },
    { name: 'Properties', href: 'properties', icon: <Building2 className="w-5 h-5" /> },
    { name: 'About', href: '/#about', icon: <Info className="w-5 h-5" /> },
    { name: 'Agents', href: 'agents', icon: <Users className="w-5 h-5" /> },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Hamburger Menu Button - Mobile Only */}
      <div className="md:hidden fixed top-3 right-4 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 bg-black dark:bg-white rounded-lg shadow-lg"
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <X className="w-6 h-6 text-white dark:text-black" />
          ) : (
            <Menu className="w-6 h-6 text-white dark:text-black" />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
            />

            {/* Menu */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-3/4 max-w-sm bg-white dark:bg-gray-900 shadow-2xl z-50 md:hidden"
            >
              <div className="flex flex-col h-full p-6">
                {/* Header with Close Button and Theme Toggle */}
                <div className="flex justify-between items-center mb-8">
                  <ThemeToggle />
                  <Button
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                  >
                    <X className="w-6 h-6 text-gray-900 dark:text-white" />
                  </Button>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 space-y-4">
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ x: 50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        href={item.href}
                        onClick={handleLinkClick}
                        className="flex items-center space-x-3 p-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                      >
                        <div className="text-gray-600 dark:text-gray-300">
                          {item.icon}
                        </div>
                        <span className="text-lg font-medium text-gray-900 dark:text-white">
                          {item.name}
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                {/* CTA Button */}
                <div className="mt-8">
                  <CTAButton
                    variant="primary"
                    size="lg"
                    icon={<Phone className="w-5 h-5" />}
                    onClick={() => setIsOpen(false)}
                    className="w-full"
                  >
                    Contact Us Now
                  </CTAButton>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
