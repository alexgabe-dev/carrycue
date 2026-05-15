import React from 'react';
import { cn } from '../../lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';

export const Card = React.forwardRef<HTMLDivElement, HTMLMotionProps<'div'>>(
  ({ className, ...props }, ref) => (
    <motion.div
      ref={ref}
      className={cn(
        'rounded-[32px] bg-white/70 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.04)] border border-white/50 dark:bg-dark-card/70 dark:border-white/10 dark:shadow-none p-4 sm:p-6',
        className
      )}
      {...props}
    />
  )
);
Card.displayName = 'Card';
