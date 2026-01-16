import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface CTAButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function CTAButton({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  onClick,
  className = '',
}: CTAButtonProps) {
  const baseClasses = 'rounded-full font-semibold transition-all';
  
  const variantClasses = {
    primary: 'bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200',
    secondary: 'bg-white text-black hover:bg-gray-100 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700',
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Button
       asChild
        onClick={onClick}
        className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      >
        <Link href={'/contact'}>
        {children}
        {icon && <span className="ml-2">{icon}</span>}
        </Link>
      </Button>
    </motion.div>
  );
}
