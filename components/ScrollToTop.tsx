'use client';

import { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Cuộn lên đầu trang"
      className={`fixed bottom-8 right-6 z-40 flex items-center justify-center w-10 h-10 rounded-full bg-parchment-warm/80 dark:bg-dark-text/10 backdrop-blur-sm border border-charcoal/10 dark:border-gold/10 shadow-sm hover:shadow-md hover:bg-parchment dark:hover:bg-dark-text/20 transition-all duration-300 text-charcoal/50 dark:text-dark-text-muted hover:text-crimson dark:hover:text-gold ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ChevronUp className="w-5 h-5" />
    </button>
  );
}
