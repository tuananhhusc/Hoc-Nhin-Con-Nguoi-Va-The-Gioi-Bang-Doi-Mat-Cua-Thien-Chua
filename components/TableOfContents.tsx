'use client';

import { useEffect, useState, useCallback } from 'react';
import { BookOpen } from 'lucide-react';

interface Heading {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  headings: Heading[];
}

export default function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('');

  // Scroll spy using Intersection Observer
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const headingElements = headings
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    // Use a map to track visibility; pick the topmost visible heading
    const visibleSet = new Set<string>();

    const callback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleSet.add(entry.target.id);
        } else {
          visibleSet.delete(entry.target.id);
        }
      });

      // Find the first heading that is visible (in DOM order)
      const firstVisible = headingElements.find((el) => visibleSet.has(el.id));
      if (firstVisible) {
        setActiveId(firstVisible.id);
      }
    };

    const observer = new IntersectionObserver(callback, {
      rootMargin: '-80px 0px -60% 0px',
      threshold: 0,
    });

    headingElements.forEach((el) => observer.observe(el));
    observers.push(observer);

    return () => observers.forEach((obs) => obs.disconnect());
  }, [headings]);

  const handleClick = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  if (headings.length === 0) return null;

  return (
    <nav
      aria-label="Mục lục"
      className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto scrollbar-thin"
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-crimson/20 dark:border-gold/20">
        <BookOpen className="w-4 h-4 text-gold" />
        <span className="font-heading text-sm font-semibold uppercase tracking-wider text-crimson dark:text-gold">
          Mục Lục
        </span>
      </div>

      {/* Links */}
      <ul className="space-y-1">
        {headings.map(({ id, text, level }) => {
          const isActive = activeId === id;
          return (
            <li key={id}>
              <button
                onClick={() => handleClick(id)}
                className={`block w-full text-left text-sm leading-relaxed py-1.5 px-3 rounded-r-md border-l-2 transition-all duration-200 cursor-pointer ${
                  level === 3 ? 'pl-6' : ''
                } ${
                  isActive
                    ? 'border-gold text-crimson dark:text-gold bg-crimson/5 dark:bg-gold/10 font-medium'
                    : 'border-transparent text-charcoal/70 dark:text-dark-text-muted hover:text-crimson dark:hover:text-gold hover:border-gold/50'
                }`}
              >
                {text}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
