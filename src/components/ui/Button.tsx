import React from 'react';
import { cn } from '../../lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth, children, ...props }, ref) => {
    const baseClasses = 'inline-flex items-center justify-center rounded-2xl font-semibold transition-colors focus:outline-none disabled:opacity-50 disabled:pointer-events-none active:scale-95';
    
    const variants = {
      primary: 'bg-accent text-white shadow-xl shadow-accent/20 hover:bg-accent/90 dark:bg-dark-accent dark:hover:bg-dark-accent/90',
      secondary: 'bg-secondary text-primary dark:bg-slate-800 dark:text-cloud hover:bg-secondary/80',
      outline: 'border-2 border-primary text-primary hover:bg-primary/5 dark:border-cloud dark:text-cloud',
      ghost: 'text-slate hover:bg-slate/10 dark:text-dark-text-secondary dark:hover:bg-white/5',
    };

    const sizes = {
      sm: 'h-10 px-4 text-sm',
      md: 'h-14 px-6 text-base', // 56px height as requested by user
      lg: 'h-16 px-8 text-lg',
    };

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.96 }}
        className={cn(
          baseClasses,
          variants[variant],
          sizes[size],
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);
Button.displayName = 'Button';
