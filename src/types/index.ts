// Readwise Reader API Types

export interface Document {
  id: string;
  url: string;
  source_url: string;
  title: string;
  author: string | null;
  source: string | null;
  category: DocumentCategory;
  location: DocumentLocation;
  tags: Record<string, unknown>;
  site_name: string | null;
  word_count: number | null;
  reading_time: string | null;
  created_at: string;
  updated_at: string;
  published_date: string | null;
  summary: string | null;
  image_url: string | null;
  content: string | null;
  notes: string;
  parent_id: string | null;
  reading_progress: number;
  first_opened_at: string | null;
  last_opened_at: string | null;
  saved_at: string;
  last_moved_at: string;
}

export type DocumentCategory =
  | 'article'
  | 'book'
  | 'tweet'
  | 'pdf'
  | 'email'
  | 'youtube'
  | 'podcast'
  | 'rss';

export type DocumentLocation =
  | 'new'
  | 'later'
  | 'shortlist'
  | 'archive'
  | 'feed';

export interface ReaderTag {
  name: string;
  updated: number;
  count: number;
}

export interface Highlight {
  id: number;
  text: string;
  note: string;
  location: number | null;
  location_type: 'page' | 'order' | 'time_offset' | 'none';
  highlighted_at: string | null;
  url: string | null;
  color: string;
  updated: string;
  book_id: number;
  tags: HighlightTag[];
}

export interface HighlightTag {
  id: number;
  name: string;
}

export interface Book {
  id: number;
  title: string;
  author: string | null;
  category: string;
  source: string;
  num_highlights: number;
  last_highlight_at: string | null;
  updated: string;
  cover_image_url: string | null;
  highlights_url: string;
  source_url: string | null;
  asin: string | null;
  tags: HighlightTag[];
  document_note: string;
}

export interface ListDocumentsParams {
  id?: string;
  updatedAfter?: string;
  location?: DocumentLocation;
  category?: DocumentCategory;
  pageCursor?: string;
}

export interface ListDocumentsResponse {
  count: number;
  nextPageCursor: string | null;
  results: Document[];
}

export interface SaveDocumentParams {
  url: string;
  html?: string;
  should_clean_html?: boolean;
  title?: string;
  author?: string;
  summary?: string;
  published_date?: string;
  image_url?: string;
  location?: DocumentLocation;
  category?: DocumentCategory;
  saved_using?: string;
  tags?: string[];
  notes?: string;
}

export interface UpdateDocumentParams {
  id: string;
  title?: string;
  author?: string;
  summary?: string;
  published_date?: string;
  image_url?: string;
  location?: DocumentLocation;
  category?: DocumentCategory;
}

export interface ListHighlightsParams {
  book_id?: number;
  page?: number;
  page_size?: number;
  updated__lt?: string;
  updated__gt?: string;
  highlighted_at__lt?: string;
  highlighted_at__gt?: string;
}

export interface ListHighlightsResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Highlight[];
}

export interface ExportHighlightsParams {
  updatedAfter?: string;
  ids?: string;
  pageCursor?: string;
  includeDeleted?: boolean;
}

export interface ExportHighlightsResponse {
  count: number;
  nextPageCursor: string | null;
  results: ExportedBook[];
}

export interface ExportedBook extends Book {
  highlights: Highlight[];
}

export interface ListBooksParams {
  page?: number;
  page_size?: number;
  category?: string;
  source?: string;
  updated__lt?: string;
  updated__gt?: string;
  last_highlight_at__lt?: string;
  last_highlight_at__gt?: string;
}

export interface ListBooksResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Book[];
}

export interface CreateHighlightParams {
  text: string;
  title?: string;
  author?: string;
  source_url?: string;
  source_type?: string;
  category?: 'books' | 'articles' | 'tweets' | 'podcasts';
  note?: string;
  location?: number;
  location_type?: 'page' | 'order' | 'time_offset';
  highlighted_at?: string;
}

export interface DailyReviewHighlight {
  id: number;
  text: string;
  note: string | null;
  title: string;
  author: string | null;
  url: string | null;
  source_url: string | null;
  image_url: string | null;
  highlighted_at: string;
}

export interface ApiError {
  detail?: string;
  error?: string;
  message?: string;
}

export interface ReadwiseClientConfig {
  token: string;
  baseUrl?: string;
}

// Legacy Tag type for compatibility
export interface Tag {
  id?: string;
  name: string;
}
