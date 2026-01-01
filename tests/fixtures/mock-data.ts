// Mock data based on real Readwise Reader API responses
// Data structure captured from actual API calls

import type {
  Document,
  ListDocumentsResponse,
  SaveDocumentResponse,
  ListTagsResponse,
  ApiTag,
} from '../../src/types.js';

export const mockDocument: Document = {
  id: '01kdw06pasbtkt8eten03613r4',
  url: 'https://read.readwise.io/read/01kdw06pasbtkt8eten03613r4',
  source_url: 'https://www.seangoedecke.com/bad-code-at-big-companies/',
  title: 'How good engineers write bad code at big companies',
  author: 'seangoedecke.com',
  source: 'Reader add from import URL',
  category: 'article',
  location: 'new',
  tags: [],
  site_name: 'seangoedecke.com',
  word_count: 1645,
  created_at: '2026-01-01T05:24:08.467995+00:00',
  updated_at: '2026-01-01T05:24:09.391616+00:00',
  published_date: '2025-11-28',
  summary: 'Big tech firms often produce bad code because many changes are made by engineers who are new to a codebase or role.',
  image_url: null,
  reading_progress: 0,
  first_opened_at: null,
  last_opened_at: null,
  saved_at: '2026-01-01T05:24:04.057000+00:00',
  last_moved_at: '2026-01-01T05:24:04.057000+00:00',
};

export const mockDocuments: Document[] = [
  mockDocument,
  {
    id: '01kdtdda4g38wgewaf59jsjhmy',
    url: 'https://read.readwise.io/read/01kdtdda4g38wgewaf59jsjhmy',
    source_url: 'https://hbr.org/2025/12/our-favorite-management-tips-of-2025',
    title: 'Our Favorite Management Tips of 2025',
    author: 'HBR Editors',
    source: 'Reader RSS',
    category: 'rss',
    location: 'feed',
    tags: [],
    site_name: 'Harvard Business Review',
    word_count: 74,
    created_at: '2025-12-31T14:36:23.576833+00:00',
    updated_at: '2025-12-31T14:37:45.278055+00:00',
    published_date: '2025-12-31',
    summary: 'HBR shares daily management tips to help leaders and teams.',
    image_url: 'https://hbr.org/resources/images/android-chrome-512x512.png',
    reading_progress: 0,
    first_opened_at: null,
    last_opened_at: null,
    saved_at: '2025-12-31T14:36:17.568000+00:00',
    last_moved_at: '2025-12-31T14:36:17.568000+00:00',
  },
  {
    id: '01kd9xyz456abc789',
    url: 'https://read.readwise.io/read/01kd9xyz456abc789',
    source_url: 'https://example.com/paper.pdf',
    title: 'Research Paper.pdf',
    author: null,
    source: 'Reader add from import URL',
    category: 'pdf',
    location: 'archive',
    tags: [{ name: 'swift6' }, { name: 'ios' }],
    site_name: null,
    word_count: 5000,
    created_at: '2025-12-30T10:00:00.000000+00:00',
    updated_at: '2025-12-30T10:00:00.000000+00:00',
    published_date: null,
    summary: null,
    image_url: null,
    reading_progress: 0.5,
    first_opened_at: '2025-12-30T10:05:00.000000+00:00',
    last_opened_at: '2025-12-30T12:00:00.000000+00:00',
    saved_at: '2025-12-30T10:00:00.000000+00:00',
    last_moved_at: '2025-12-30T11:00:00.000000+00:00',
  },
];

export const mockListDocumentsResponse: ListDocumentsResponse = {
  count: mockDocuments.length,
  nextPageCursor: null,
  results: mockDocuments,
};

export const mockSaveDocumentResponse: SaveDocumentResponse = {
  id: '01kdxyz789abc123',
  url: 'https://read.readwise.io/read/01kdxyz789abc123',
};

export const mockTags: ApiTag[] = [
  { name: '☑️' },
  { name: '👻 ai highlighted' },
  { name: 'cursor' },
  { name: 'ios' },
  { name: 'swift6' },
];

export const mockListTagsResponse: ListTagsResponse = {
  count: mockTags.length,
  nextPageCursor: null,
  results: mockTags,
};
