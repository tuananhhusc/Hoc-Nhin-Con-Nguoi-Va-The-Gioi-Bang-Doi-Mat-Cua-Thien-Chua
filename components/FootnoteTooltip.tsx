'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FootnoteTooltipProps {
  num: string;
  url: string;
  text: string;
}

export default function FootnoteTooltip({ num, url, text }: FootnoteTooltipProps) {
  const [isHovered, setIsHovered] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsHovered(false);
    }, 200); // 200ms delay before hiding to allow moving mouse to tooltip
  };

  return (
    <span
      className="relative inline-block ml-0.5"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <sup className="relative z-10">
        <a
          href={`#fn-${num}`}
          className="text-gold hover:text-crimson dark:hover:text-gold-decor transition-colors text-xs font-medium no-underline hover:underline cursor-pointer"
        >
          [{num}]
        </a>
      </sup>

      <AnimatePresence>
        {isHovered && (
          <motion.span
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-parchment-warm border border-gold-decor/30 shadow-xl rounded-lg text-sm text-charcoal dark:text-dark-text font-body font-normal leading-relaxed pointer-events-auto block"
          >
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-parchment-warm border-b border-r border-gold-decor/30 rotate-45 block" />
            <span className="font-heading font-bold text-crimson dark:text-gold mr-2">
              [{num}]
            </span>
            <span className="break-words">{text}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
