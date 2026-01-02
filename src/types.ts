// Document locations in Readwise Reader
export type DocumentLocation = 'new' | 'later' | 'archive' | 'feed';

// Document categories
export type DocumentCategory =
  | 'article'
  | 'email'
  | 'rss'
  | 'highlight'
  | 'note'
  | 'pdf'
  | 'epub'
  | 'tweet'
  | 'video';

// Tag structure
export interface Tag {
  name: string;
}

// Document structure from API
// Note: tags can be an array or an empty object from the API
export interface Document {
  id: string;
  url: string;
  source_url: string;
  title: string;
  author: string | null;
  source: string | null;
  category: DocumentCategory;
  location: DocumentLocation;
  tags: Tag[] | Record<string, never>;
  site_name: string | null;
  word_count: number | null;
  created_at: string;
  updated_at: string;
  published_date: string | null;
  summary: string | null;
  image_url: string | null;
  reading_progress: number;
  first_opened_at: string | null;
  last_opened_at: string | null;
  saved_at: string;
  last_moved_at: string;
}

// List documents response
export interface ListDocumentsResponse {
  count: number;
  nextPageCursor: string | null;
  results: Document[];
}

// List documents parameters
export interface ListDocumentsParams {
  id?: string;
  updatedAfter?: string;
  location?: DocumentLocation;
  category?: DocumentCategory;
  pageCursor?: string;
  withHtmlContent?: boolean;
}

// Save document parameters
export interface SaveDocumentParams {
  url: string;
  html?: string;
  title?: string;
  author?: string;
  tags?: string[];
  location?: DocumentLocation;
  category?: DocumentCategory;
  published_date?: string;
  image_url?: string;
  notes?: string;
}

// Save document response
export interface SaveDocumentResponse {
  id: string;
  url: string;
}

// Update document parameters
export interface UpdateDocumentParams {
  title?: string;
  author?: string;
  summary?: string;
  published_date?: string;
  image_url?: string;
  location?: DocumentLocation;
  category?: DocumentCategory;
  tags?: string[];
}

// List tags response
export interface ListTagsResponse {
  count: number;
  nextPageCursor: string | null;
  results: Tag[];
}

// Base command options shared across commands
export interface BaseCommandOptions {
  json?: boolean;
}

// Utility function to remove undefined values from an object
export function removeUndefined<T extends object>(obj: T): T {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, v]) => v !== undefined)
  ) as T;
}
