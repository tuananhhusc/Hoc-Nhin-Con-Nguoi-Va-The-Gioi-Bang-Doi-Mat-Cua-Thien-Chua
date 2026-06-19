/* ============================================================
   Markdown Utility Functions (Server-safe)
   These utilities can be called from both server and client code.
   ============================================================ */

/**
 * Slugify Vietnamese text for heading IDs.
 * Removes diacritics and special characters, producing URL-safe slugs.
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export interface Footnote {
  id: string;
  num: string;
  text: string;
  url: string;
  source: string;
}

/**
 * Extract H2 and H3 headings from raw markdown content.
 * Used to generate Table of Contents data at build time.
 */
export function extractHeadings(
  content: string
): { id: string; text: string; level: number }[] {
  const lines = content.split("\n");
  const headings: { id: string; text: string; level: number }[] = [];

  for (const line of lines) {
    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const text = match[2].trim();
      headings.push({ id: slugify(text), text, level });
    }
  }

  return headings;
}

/**
 * Parse footnote definitions from raw markdown content.
 */
export function parseFootnotes(content: string): Footnote[] {
  const footnotes: Footnote[] = [];
  const regex = /\[\^(\d+)\]:\s*\[(.+?)\]\((.+?)\)\s*(?:—\s*(.+))?/g;
  let match;

  while ((match = regex.exec(content)) !== null) {
    footnotes.push({
      id: `fn-${match[1]}`,
      num: match[1],
      text: match[2],
      url: match[3],
      source: match[4] || '',
    });
  }

  return footnotes;
}
