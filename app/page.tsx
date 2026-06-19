import fs from "fs";
import path from "path";
import ArticleHeader from "../components/ArticleHeader";
import MarkdownRenderer from "../components/MarkdownRenderer";
import { extractHeadings, parseFootnotes } from "../lib/markdown";
import TableOfContents from "../components/TableOfContents";
import FootnoteSection from "../components/FootnoteSection";
import ReadingProgressBar from "../components/ReadingProgressBar";
import ThemeToggle from "../components/ThemeToggle";
import ScrollToTop from "../components/ScrollToTop";
import ReadingToolbar from "../components/ReadingToolbar";

/* ============================================================
   Main Article Page
   Reads markdown content at build time and renders the complete
   long-form reading experience with all interactive features.
   ============================================================ */

function getArticleContent(): string {
  const filePath = path.join(process.cwd(), "content", "article.md");
  return fs.readFileSync(filePath, "utf-8");
}

function splitContent(fullContent: string): {
  articleBody: string;
  footnotesRaw: string;
} {
  const footnoteSectionIndex = fullContent.indexOf("## Nguồn Trích Dẫn");
  if (footnoteSectionIndex !== -1) {
    return {
      articleBody: fullContent.slice(0, footnoteSectionIndex).trim(),
      footnotesRaw: fullContent.slice(footnoteSectionIndex).trim(),
    };
  }
  return { articleBody: fullContent, footnotesRaw: "" };
}

function calculateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).length;
  const wordsPerMinute = 200;
  return Math.ceil(words / wordsPerMinute);
}

export default function Home() {
  const fullContent = getArticleContent();
  const { articleBody, footnotesRaw } = splitContent(fullContent);
  const headings = extractHeadings(articleBody);
  const footnotes = parseFootnotes(footnotesRaw);
  const readingTime = calculateReadingTime(articleBody);

  // SEO Schema Markup (JSON-LD)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    "headline": "Học Nhìn Con Người và Thế Giới Bằng \"Đôi Mắt Của Thiên Chúa\"",
    "description": "Phân tích toàn diện về ý nghĩa của việc nhìn bằng ánh mắt Thiên Chúa, từ nền tảng Kinh Thánh, thần học qua các Thông điệp Giáo Hoàng, đến thực hành chiêm niệm tâm linh.",
    "author": {
      "@type": "Person",
      "name": "Nghiên cứu Thần học Công giáo"
    },
    "about": [
      { "@type": "Thing", "name": "Công giáo" },
      { "@type": "Thing", "name": "Thần học" },
      { "@type": "Thing", "name": "Kinh Thánh" }
    ],
    "timeRequired": `PT${readingTime}M`,
    "inLanguage": "vi-VN"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <ReadingProgressBar />
      <ThemeToggle />
      <ReadingToolbar />
      <ScrollToTop />

      <ArticleHeader
        title='Học Nhìn Con Người và Thế Giới Bằng "Đôi Mắt Của Thiên Chúa"'
        subtitle="Nền Tảng Thần Học, Kinh Thánh và Thực Hành Tâm Linh"
        readingTime={readingTime}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          <aside className="hidden lg:block lg:w-72 xl:w-80 flex-shrink-0">
            <TableOfContents headings={headings} />
          </aside>

          <main className="flex-1 min-w-0 max-w-3xl mx-auto lg:mx-0">
            <div className="animate-fade-in-up">
              <MarkdownRenderer content={articleBody} footnotes={footnotes} />
            </div>

            {footnotesRaw && (
              <div className="animate-fade-in-up mt-16">
                <FootnoteSection content={footnotesRaw} />
              </div>
            )}
          </main>
        </div>
      </div>

      <footer className="mt-auto py-8 px-4 text-center border-t border-gold-decor/20 dark:border-gold/10 bg-parchment-warm">
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold-decor/50" />
          <span className="text-gold text-lg">✦</span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold-decor/50" />
        </div>
        <p className="text-sm text-charcoal/60 dark:text-dark-text-muted/60 font-body">
          Nghiên cứu Thần học Công giáo — Ad Maiorem Dei Gloriam
        </p>
        <p className="text-xs text-charcoal/40 dark:text-dark-text-muted/40 font-body mt-1">
          &ldquo;Nhìn bằng con mắt của Đức Kitô, tôi có thể cho người khác
          nhiều hơn những nhu cầu bên ngoài của họ&rdquo; — Deus Caritas Est
        </p>
      </footer>
    </>
  );
}
