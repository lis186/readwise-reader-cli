import type { Document, Highlight, Book, ReaderTag } from '../types/index.js';

export interface OutputOptions {
  json?: boolean;
}

export function formatDocument(doc: Document, options: OutputOptions = {}): string {
  if (options.json) {
    return JSON.stringify(doc, null, 2);
  }

  const lines = [
    `📄 ${doc.title}`,
    `   ID: ${doc.id}`,
    `   Author: ${doc.author ?? 'Unknown'}`,
    `   Category: ${doc.category}`,
    `   Location: ${doc.location}`,
    `   URL: ${doc.source_url}`,
    `   Progress: ${Math.round(doc.reading_progress * 100)}%`
  ];

  if (doc.reading_time) {
    lines.push(`   Reading Time: ${doc.reading_time}`);
  }

  if (doc.tags && typeof doc.tags === 'object') {
    const tagKeys = Object.keys(doc.tags);
    if (tagKeys.length > 0) {
      lines.push(`   Tags: ${tagKeys.join(', ')}`);
    }
  }

  if (doc.summary) {
    lines.push(`   Summary: ${truncate(doc.summary, 100)}`);
  }

  return lines.join('\n');
}

export function formatDocumentList(docs: Document[], options: OutputOptions = {}): string {
  if (options.json) {
    return JSON.stringify(docs, null, 2);
  }

  if (docs.length === 0) {
    return 'No documents found.';
  }

  return docs.map(doc => formatDocument(doc, options)).join('\n\n');
}

export function formatHighlight(highlight: Highlight, options: OutputOptions = {}): string {
  if (options.json) {
    return JSON.stringify(highlight, null, 2);
  }

  const lines = [
    `💡 "${truncate(highlight.text, 200)}"`,
    `   ID: ${highlight.id}`,
    `   Location: ${highlight.location} (${highlight.location_type})`
  ];

  if (highlight.note) {
    lines.push(`   Note: ${highlight.note}`);
  }

  if (highlight.tags.length > 0) {
    lines.push(`   Tags: ${highlight.tags.map(t => t.name).join(', ')}`);
  }

  if (highlight.highlighted_at) {
    lines.push(`   Highlighted: ${formatDate(highlight.highlighted_at)}`);
  }

  return lines.join('\n');
}

export function formatHighlightList(highlights: Highlight[], options: OutputOptions = {}): string {
  if (options.json) {
    return JSON.stringify(highlights, null, 2);
  }

  if (highlights.length === 0) {
    return 'No highlights found.';
  }

  return highlights.map(h => formatHighlight(h, options)).join('\n\n');
}

export function formatBook(book: Book, options: OutputOptions = {}): string {
  if (options.json) {
    return JSON.stringify(book, null, 2);
  }

  const lines = [
    `📚 ${book.title}`,
    `   ID: ${book.id}`,
    `   Author: ${book.author ?? 'Unknown'}`,
    `   Category: ${book.category}`,
    `   Highlights: ${book.num_highlights}`
  ];

  if (book.last_highlight_at) {
    lines.push(`   Last Highlight: ${formatDate(book.last_highlight_at)}`);
  }

  if (book.source_url) {
    lines.push(`   URL: ${book.source_url}`);
  }

  return lines.join('\n');
}

export function formatBookList(books: Book[], options: OutputOptions = {}): string {
  if (options.json) {
    return JSON.stringify(books, null, 2);
  }

  if (books.length === 0) {
    return 'No books found.';
  }

  return books.map(b => formatBook(b, options)).join('\n\n');
}

export function formatTagList(tags: ReaderTag[], options: OutputOptions = {}): string {
  if (options.json) {
    return JSON.stringify(tags, null, 2);
  }

  if (tags.length === 0) {
    return 'No tags found.';
  }

  return tags.map(t => `🏷️  ${t.name} (${t.count})`).join('\n');
}

function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) {
    return text;
  }
  return text.slice(0, maxLength - 3) + '...';
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

export function success(message: string): void {
  console.log(`✅ ${message}`);
}

export function error(message: string): void {
  console.error(`❌ ${message}`);
}

export function info(message: string): void {
  console.log(`ℹ️  ${message}`);
}
