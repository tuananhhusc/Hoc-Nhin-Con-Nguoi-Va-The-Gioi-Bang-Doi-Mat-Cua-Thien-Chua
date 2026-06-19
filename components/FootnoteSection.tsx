import { BookMarked } from 'lucide-react';
import { parseFootnotes } from '../lib/markdown';

interface FootnoteSectionProps {
  content: string;
}

export default function FootnoteSection({ content }: FootnoteSectionProps) {
  const footnotes = parseFootnotes(content);

  if (footnotes.length === 0) return null;

  return (
    <section className="mt-16 pt-8 border-t-2 border-gold-decor/30 dark:border-gold/20">
      {/* Section header */}
      <div className="flex items-center gap-3 mb-8">
        <BookMarked className="w-6 h-6 text-gold" />
        <h2 className="font-heading text-2xl font-bold text-crimson dark:text-gold">
          Nguồn Trích Dẫn
        </h2>
      </div>

      {/* Footnotes list */}
      <ol className="space-y-3">
        {footnotes.map((fn) => (
          <li
            key={fn.id}
            id={fn.id}
            className="flex gap-3 text-sm leading-relaxed scroll-mt-24 group hover:bg-gold-decor/[0.04] dark:hover:bg-gold/[0.06] rounded-md p-2 -ml-2 transition-colors"
          >
            <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-crimson/10 dark:bg-gold/10 text-crimson dark:text-gold font-heading font-bold text-xs">
              {fn.num}
            </span>
            <div className="flex flex-col">
              <a
                href={fn.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-charcoal dark:text-dark-text hover:text-gold dark:hover:text-gold-decor transition-colors break-words"
              >
                {fn.text}
              </a>
              {fn.source && (
                <span className="text-xs text-charcoal/50 dark:text-dark-text-muted/60 mt-0.5">
                  {fn.source}
                </span>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
