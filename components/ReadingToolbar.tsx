'use client';

import { useEffect, useState } from 'react';

export default function ReadingToolbar() {
  const [scale, setScale] = useState(1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedScale = localStorage.getItem('font-scale');
    if (storedScale) {
      const parsedScale = parseFloat(storedScale);
      setScale(parsedScale);
      document.documentElement.style.setProperty('--font-scale', parsedScale.toString());
    } else {
      document.documentElement.style.setProperty('--font-scale', '1');
    }
  }, []);

  const adjustScale = (delta: number) => {
    const newScale = Math.min(Math.max(scale + delta, 0.8), 1.5); // min 80%, max 150%
    setScale(newScale);
    document.documentElement.style.setProperty('--font-scale', newScale.toString());
    localStorage.setItem('font-scale', newScale.toString());
  };

  if (!mounted) return null;

  return (
    <div className="fixed top-20 right-6 z-50 flex flex-col items-center bg-parchment-warm/80 dark:bg-dark-text/10 backdrop-blur-sm border border-charcoal/10 dark:border-gold/10 rounded-full shadow-sm overflow-hidden p-1 gap-1">
      <button
        onClick={() => adjustScale(0.1)}
        aria-label="Tăng cỡ chữ"
        title="Tăng cỡ chữ"
        className="w-8 h-8 rounded-full flex items-center justify-center text-charcoal/50 dark:text-dark-text-muted hover:bg-parchment dark:hover:bg-dark-text/20 hover:text-crimson dark:hover:text-gold transition-colors font-heading text-sm font-medium"
      >
        A+
      </button>
      <div className="w-5 h-[1px] bg-charcoal/10 dark:bg-gold/10" />
      <button
        onClick={() => adjustScale(-0.1)}
        aria-label="Giảm cỡ chữ"
        title="Giảm cỡ chữ"
        className="w-8 h-8 rounded-full flex items-center justify-center text-charcoal/50 dark:text-dark-text-muted hover:bg-parchment dark:hover:bg-dark-text/20 hover:text-crimson dark:hover:text-gold transition-colors font-heading text-xs font-medium"
      >
        A-
      </button>
    </div>
  );
}
