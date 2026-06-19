import { BookOpen, Clock } from 'lucide-react';

interface ArticleHeaderProps {
  title: string;
  subtitle: string;
  readingTime?: number;
}

export default function ArticleHeader({ title, subtitle, readingTime }: ArticleHeaderProps) {
  return (
    <header className="relative py-16 md:py-24 px-6 text-center overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%238C1C20' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />
      
      {/* Decorative icon */}
      <div className="relative flex justify-center mb-8">
        <div className="flex items-center gap-4">
          <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-gold-decor" />
          <BookOpen className="w-8 h-8 text-gold" />
          <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-gold-decor" />
        </div>
      </div>

      {/* Title */}
      <h1 className="relative font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-crimson dark:text-gold leading-tight max-w-4xl mx-auto mb-6">
        {title}
      </h1>

      {/* Subtitle */}
      <p className="relative font-body text-lg md:text-xl text-charcoal/80 dark:text-dark-text/80 max-w-3xl mx-auto leading-relaxed mb-6">
        {subtitle}
      </p>

      {/* Reading Time */}
      {readingTime && (
        <div className="relative flex items-center justify-center gap-2 text-sm font-medium text-gold mb-8">
          <Clock className="w-4 h-4" />
          <span>Thời gian đọc: khoảng {readingTime} phút</span>
        </div>
      )}

      {/* Ornamental divider */}
      <div className="relative flex items-center justify-center gap-3">
        <div className="h-px w-20 md:w-32 bg-gradient-to-r from-transparent to-crimson dark:to-gold" />
        <div className="w-2 h-2 rotate-45 bg-crimson dark:bg-gold" />
        <div className="w-3 h-3 rotate-45 border-2 border-crimson dark:border-gold" />
        <div className="w-2 h-2 rotate-45 bg-crimson dark:bg-gold" />
        <div className="h-px w-20 md:w-32 bg-gradient-to-l from-transparent to-crimson dark:to-gold" />
      </div>
    </header>
  );
}
