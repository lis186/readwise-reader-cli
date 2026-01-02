import type { Document, ListDocumentsResponse } from '../../src/types/index.js';

// Real data from Readwise Reader API
export const mockDocument: Document = {
  id: '01kdy7an55pv0yy0x1nhdtgf9k',
  url: 'https://read.readwise.io/read/01kdy7an55pv0yy0x1nhdtgf9k',
  source_url: 'https://services.google.com/fh/files/misc/ai_agents_handbook.pdf',
  title: 'The AI Agent Handbook',
  author: 'Google Cloud',
  source: 'Reader add from import URL',
  category: 'pdf',
  location: 'new',
  tags: {},
  site_name: 'readwise-upload-pdf',
  word_count: 3894,
  reading_time: '15 mins',
  created_at: '2026-01-02T02:07:03.438983+00:00',
  updated_at: '2026-01-02T02:07:11.403446+00:00',
  published_date: '2025-10-10',
  summary: 'AI agents let businesses find, understand, and act on information across systems. They can automate tasks like research, customer support, marketing, HR, and sales to save time and improve decisions.',
  image_url: 'https://readwise-assets.s3.amazonaws.com/media/reader/parsed_document_assets/390060313/GV6tZ_46Ve-YHhYA8jyA5IiPkyVbLDPBsXQomirKKrk-cove_IPRapPW.png',
  content: null,
  notes: '',
  parent_id: null,
  reading_progress: 0,
  first_opened_at: null,
  last_opened_at: null,
  saved_at: '2026-01-02T02:07:02.821000+00:00',
  last_moved_at: '2026-01-02T02:07:02.821000+00:00'
};

export const mockDocumentArticle: Document = {
  id: '01kdy23atwe7zj5rf0dwj38t2d',
  url: 'https://read.readwise.io/read/01kdy23atwe7zj5rf0dwj38t2d',
  source_url: 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents',
  title: 'Effective harnesses for long-running agents',
  author: 'anthropic.com',
  source: 'Reader add from import URL',
  category: 'article',
  location: 'new',
  tags: {},
  site_name: 'anthropic.com',
  word_count: 2047,
  reading_time: '8 mins',
  created_at: '2026-01-02T00:35:40.852756+00:00',
  updated_at: '2026-01-02T00:35:41.165793+00:00',
  published_date: '2025-11-26',
  summary: 'Long-running agents lose context across sessions, so they struggle to make steady progress. Anthropic solved this with an initializer agent that sets up scaffolding and a coding agent that works on one feature at a time.',
  image_url: 'https://cdn.sanity.io/images/4zrzovbb/website/32ea71b3e8e87a990f6df4c4def2b9e52815e977-2400x1260.png',
  content: null,
  notes: '',
  parent_id: null,
  reading_progress: 0,
  first_opened_at: null,
  last_opened_at: null,
  saved_at: '2026-01-02T00:35:39.996000+00:00',
  last_moved_at: '2026-01-02T00:35:39.996000+00:00'
};

export const mockDocumentTweet: Document = {
  id: '01kdy0jhgsw12591es8hq9wkf6',
  url: 'https://read.readwise.io/read/01kdy0jhgsw12591es8hq9wkf6',
  source_url: 'https://x.com/bentossell/status/2006352820140749073?s=20',
  title: "How I code with agents, without being 'technical'",
  author: 'Ben Tossell',
  source: 'Reader add from import URL',
  category: 'tweet',
  location: 'new',
  tags: {},
  site_name: 'X (formerly Twitter)',
  word_count: 3776,
  reading_time: '15 mins',
  created_at: '2026-01-02T00:09:01.915259+00:00',
  updated_at: '2026-01-02T00:09:02.156499+00:00',
  published_date: '2025-12-31',
  summary: 'Ben Tossell uses AI agents and simple CLIs to build projects without deep coding skills.',
  image_url: 'https://pbs.twimg.com/profile_images/1878086921726943233/vOx1kjeP.jpg',
  content: null,
  notes: '',
  parent_id: null,
  reading_progress: 0,
  first_opened_at: null,
  last_opened_at: null,
  saved_at: '2026-01-02T00:09:01.209000+00:00',
  last_moved_at: '2026-01-02T00:09:01.209000+00:00'
};

export const mockDocumentEmail: Document = {
  id: '01kdxjncj46gb1e3mmf7yqq3xt',
  url: 'https://read.readwise.io/read/01kdxjncj46gb1e3mmf7yqq3xt',
  source_url: 'mailto:reader-forwarded-email/cd4d7eae96e9a21466870d7ccfc256b2',
  title: 'Will Ahead In 100 work for you?',
  author: 'Nick (Mapped Out Money)',
  source: null,
  category: 'email',
  location: 'new',
  tags: {},
  site_name: 'mappedoutmoney.com',
  word_count: 2682,
  reading_time: '11 mins',
  created_at: '2026-01-01T20:05:54.419278+00:00',
  updated_at: '2026-01-01T20:06:01.838900+00:00',
  published_date: '2026-01-01',
  summary: 'Ahead In 100 helps people build custom budgets that match their life and goals.',
  image_url: null,
  content: null,
  notes: '',
  parent_id: null,
  reading_progress: 0,
  first_opened_at: null,
  last_opened_at: null,
  saved_at: '2026-01-01T20:05:54.372000+00:00',
  last_moved_at: '2026-01-01T20:05:54.372000+00:00'
};

export const mockListDocumentsResponse: ListDocumentsResponse = {
  count: 4,
  nextPageCursor: 'cursor_abc123',
  results: [mockDocument, mockDocumentArticle, mockDocumentTweet, mockDocumentEmail]
};

export const mockListDocumentsResponseEmpty: ListDocumentsResponse = {
  count: 0,
  nextPageCursor: null,
  results: []
};

export const mockSaveDocumentResponse: Document = {
  ...mockDocument,
  id: '01jb8new123abc',
  created_at: '2026-01-02T15:00:00.000000+00:00',
  updated_at: '2026-01-02T15:00:00.000000+00:00',
  saved_at: '2026-01-02T15:00:00.000000+00:00',
  last_moved_at: '2026-01-02T15:00:00.000000+00:00'
};
