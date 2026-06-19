'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Components } from 'react-markdown';
import React from 'react';
import { slugify, Footnote } from '../lib/markdown';
import FootnoteTooltip from './FootnoteTooltip';
import { motion, Variants } from 'framer-motion';

// Helper to process children text for citation superscripts
function processTextWithFootnotes(text: string, footnotes: Footnote[]): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /\[\^(\d+)\]/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const num = match[1];
    const footnote = footnotes.find((fn) => fn.num === num);
    
    parts.push(
      <FootnoteTooltip 
        key={`fn-${num}-${match.index}`} 
        num={num} 
        url={`#fn-${num}`} 
        text={footnote?.text || ''} 
      />
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length > 0 ? parts : [text];
}

// Recursively process React children to handle footnote refs
function processChildren(children: React.ReactNode, footnotes: Footnote[]): React.ReactNode {
  if (typeof children === 'string') {
    const processed = processTextWithFootnotes(children, footnotes);
    return processed.length === 1 && typeof processed[0] === 'string' ? processed[0] : <>{processed}</>;
  }
  if (Array.isArray(children)) {
    return children.map((child, i) => <React.Fragment key={i}>{processChildren(child, footnotes)}</React.Fragment>);
  }
  if (React.isValidElement(children)) {
    const element = children as React.ReactElement<{children?: React.ReactNode}>;
    if (element.props.children) {
      return React.cloneElement(element, {}, processChildren(element.props.children, footnotes));
    }
  }
  return children;
}

// Get plain text from children for ID generation
function getTextContent(children: React.ReactNode): string {
  if (typeof children === 'string') return children;
  if (Array.isArray(children)) return children.map(getTextContent).join('');
  if (React.isValidElement(children)) {
    const el = children as React.ReactElement<{children?: React.ReactNode}>;
    return getTextContent(el.props.children);
  }
  return '';
}

// Common animation variants for scroll fade-in
const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

interface MarkdownRendererProps {
  content: string;
  footnotes: Footnote[];
}

export default function MarkdownRenderer({ content, footnotes }: MarkdownRendererProps) {
  
  // Custom markdown components inside component to access footnotes
  const components: Components = {
    h1: ({ children, node, ...props }) => {
      const text = getTextContent(children);
      const id = slugify(text);
      const { onDrag, onDragStart, onDragEnd, ...safeProps } = props as any;
      return (
        <motion.h1 
          variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
          id={id} 
          className="font-heading font-bold text-crimson dark:text-gold mt-16 mb-6 leading-tight scroll-mt-24" 
          style={{ fontSize: 'calc(2.25rem * var(--font-scale, 1))' }}
          {...safeProps}
        >
          {children}
        </motion.h1>
      );
    },
    h2: ({ children, node, ...props }) => {
      const text = getTextContent(children);
      const id = slugify(text);
      const { onDrag, onDragStart, onDragEnd, ...safeProps } = props as any;
      return (
        <motion.h2 
          variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
          id={id} 
          className="font-heading font-bold text-crimson dark:text-gold mt-14 mb-5 pb-3 border-b-2 border-gold-decor/30 leading-snug scroll-mt-24" 
          style={{ fontSize: 'calc(1.875rem * var(--font-scale, 1))' }}
          {...safeProps}
        >
          {children}
        </motion.h2>
      );
    },
    h3: ({ children, node, ...props }) => {
      const text = getTextContent(children);
      const id = slugify(text);
      const { onDrag, onDragStart, onDragEnd, ...safeProps } = props as any;
      return (
        <motion.h3 
          variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
          id={id} 
          className="font-heading font-semibold text-crimson dark:text-gold mt-10 mb-4 pl-4 border-l-4 border-gold leading-snug scroll-mt-24" 
          style={{ fontSize: 'calc(1.5rem * var(--font-scale, 1))' }}
          {...safeProps}
        >
          {children}
        </motion.h3>
      );
    },
    p: ({ children, node, ...props }) => (
      <p 
        className="font-body leading-[1.85] text-charcoal dark:text-dark-text mb-6 text-justify first-of-type:first-letter:text-6xl first-of-type:first-letter:font-heading first-of-type:first-letter:text-crimson dark:first-of-type:first-letter:text-gold first-of-type:first-letter:float-left first-of-type:first-letter:mr-3 first-of-type:first-letter:leading-none first-of-type:first-letter:mt-1" 
        style={{ fontSize: 'calc(1.125rem * var(--font-scale, 1))' }}
        {...props}
      >
        {processChildren(children, footnotes)}
      </p>
    ),
    blockquote: ({ children, node, ...props }) => {
      const { onDrag, onDragStart, onDragEnd, ...safeProps } = props as any;
      return (
        <motion.blockquote
          variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
          className="relative my-8 pl-6 pr-4 py-5 border-l-4 border-crimson dark:border-gold bg-crimson/[0.03] dark:bg-gold/[0.05] rounded-r-lg italic overflow-hidden"
          {...safeProps}
        >
          <span
            className="absolute top-2 left-3 text-7xl font-serif text-crimson/[0.07] dark:text-gold/[0.1] leading-none select-none pointer-events-none"
            aria-hidden="true"
          >
            ❝
          </span>
          <div className="relative z-10">
            {children}
          </div>
        </motion.blockquote>
      );
    },
    table: ({ children, node, ...props }) => {
      const { onDrag, onDragStart, onDragEnd, ...safeProps } = props as any;
      return (
        <motion.div variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="my-8 overflow-x-auto rounded-lg border border-gold-decor/30 dark:border-gold/20 shadow-sm">
          <table className="w-full text-sm font-body" style={{ fontSize: 'calc(0.875rem * var(--font-scale, 1))' }} {...safeProps}>
            {children}
          </table>
        </motion.div>
      );
    },
    thead: ({ children, ...props }) => (
      <thead className="bg-crimson text-white dark:bg-crimson/80" {...props}>
        {children}
      </thead>
    ),
    th: ({ children, ...props }) => (
      <th className="px-4 py-3 text-left font-heading font-semibold border-b border-gold-decor/30" {...props}>
        {children}
      </th>
    ),
    td: ({ children, ...props }) => (
      <td className="px-4 py-3 text-charcoal dark:text-dark-text border-b border-gold-decor/10" {...props}>
        {processChildren(children, footnotes)}
      </td>
    ),
    tr: ({ children, ...props }) => (
      <tr className="even:bg-gold-decor/[0.04] dark:even:bg-gold/[0.06] hover:bg-gold-decor/[0.08] transition-colors" {...props}>
        {children}
      </tr>
    ),
    a: ({ children, href, ...props }) => {
      if (href?.startsWith('#fn-')) {
        return (
          <a href={href} className="text-gold hover:text-crimson dark:hover:text-gold-decor transition-colors" {...props}>
            {children}
          </a>
        );
      }
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gold hover:text-crimson dark:text-gold-decor dark:hover:text-gold underline decoration-gold-decor/30 hover:decoration-crimson underline-offset-2 transition-colors"
          {...props}
        >
          {children}
        </a>
      );
    },
    ul: ({ children, ...props }) => (
      <ul className="my-4 ml-6 space-y-2 list-none" {...props}>
        {React.Children.map(children, (child) => {
          if (React.isValidElement<{ children?: React.ReactNode }>(child) && child.type === 'li') {
            return (
              <li 
                className="relative pl-5 leading-[1.85] font-body text-charcoal dark:text-dark-text before:content-['✦'] before:absolute before:left-0 before:text-gold before:text-xs before:top-[0.4em]"
                style={{ fontSize: 'calc(1.125rem * var(--font-scale, 1))' }}
              >
                {processChildren(child.props.children, footnotes)}
              </li>
            );
          }
          return child;
        })}
      </ul>
    ),
    ol: ({ children, ...props }) => (
      <ol className="my-4 ml-6 space-y-2 list-decimal marker:text-crimson dark:marker:text-gold marker:font-heading marker:font-bold" {...props}>
        {children}
      </ol>
    ),
    li: ({ children, ...props }) => (
      <li 
        className="leading-[1.85] font-body text-charcoal dark:text-dark-text pl-2" 
        style={{ fontSize: 'calc(1.125rem * var(--font-scale, 1))' }}
        {...props}
      >
        {processChildren(children, footnotes)}
      </li>
    ),
    em: ({ children, ...props }) => (
      <em className="italic text-crimson/90 dark:text-gold/90" {...props}>
        {children}
      </em>
    ),
    strong: ({ children, ...props }) => (
      <strong className="font-bold text-charcoal dark:text-dark-text" {...props}>
        {children}
      </strong>
    ),
    hr: ({ node, ...props }) => {
      const { onDrag, onDragStart, onDragEnd, ...safeProps } = props as any;
      return (
        <motion.div variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex items-center justify-center gap-3 my-12" {...safeProps}>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-decor/50" />
          <div className="w-1.5 h-1.5 rotate-45 bg-gold" />
          <div className="w-2 h-2 rotate-45 border border-gold" />
          <div className="w-1.5 h-1.5 rotate-45 bg-gold" />
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-decor/50" />
        </motion.div>
      );
    },
  };

  return (
    <article className="max-w-none transition-all duration-300">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </article>
  );
}
