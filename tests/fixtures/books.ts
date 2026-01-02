import type { Book, ListBooksResponse } from '../../src/types/index.js';

// Real data from Readwise API
export const mockBook: Book = {
  id: 57007627,
  title: '台灣AI大未來：解析最新的AI趨勢、台灣情勢、企業布局與個人發展',
  author: '簡立峰（Chien Lee-feng）, 蕭玉品',
  category: 'books',
  source: 'kobo',
  num_highlights: 19,
  last_highlight_at: '2025-12-12T15:23:10.204888Z',
  updated: '2026-01-02T05:40:26.822503Z',
  cover_image_url: 'https://cdn.kobo.com/book-images/1bb7b37e-b326-469b-aaf4-74eedd2d1c8f/ai-ai-18.jpg',
  highlights_url: 'https://readwise.io/bookreview/57007627',
  source_url: 'https://www.kobo.com/ebook/ai-ai-18',
  asin: null,
  tags: [],
  document_note: ''
};

export const mockBook2: Book = {
  id: 42771069,
  title: '暗數據',
  author: '大衛‧漢德（David Hand）',
  category: 'books',
  source: 'kobo',
  num_highlights: 12,
  last_highlight_at: '2024-06-10T08:57:48.592638Z',
  updated: '2026-01-02T05:40:26.619410Z',
  cover_image_url: 'https://cdn.kobo.com/book-images/0c3e7ead-bb98-45ad-b9e6-4d6229af1107/P_ffisIMRDmKoDUFyDCuRw.jpg',
  highlights_url: 'https://readwise.io/bookreview/42771069',
  source_url: 'https://www.kobo.com/ebook/P_ffisIMRDmKoDUFyDCuRw',
  asin: null,
  tags: [],
  document_note: ''
};

export const mockBook3: Book = {
  id: 42771066,
  title: '一如既往：不變的人性法則與致富心態',
  author: '摩根‧豪瑟, Morgan Housel',
  category: 'books',
  source: 'kobo',
  num_highlights: 204,
  last_highlight_at: '2024-08-07T01:03:48.059192Z',
  updated: '2026-01-02T05:40:24.342601Z',
  cover_image_url: 'https://cdn.kobo.com/book-images/786e0203-f910-43f2-94e7-4fd60b85f29a/XPbdYYUKgDKZnHEy48R0kQ.jpg',
  highlights_url: 'https://readwise.io/bookreview/42771066',
  source_url: 'https://www.kobo.com/ebook/XPbdYYUKgDKZnHEy48R0kQ',
  asin: null,
  tags: [],
  document_note: ''
};

export const mockBook4: Book = {
  id: 38983273,
  title: '葛洛夫給經理人的第一課：從煮蛋、賣咖啡的早餐店談高效能管理之道（暢銷新裝版）',
  author: '安德魯．葛洛夫（Andrew S. Grove）, 巫宗融',
  category: 'books',
  source: 'kobo',
  num_highlights: 212,
  last_highlight_at: '2025-09-14T02:42:04.084455Z',
  updated: '2026-01-02T05:40:23.746659Z',
  cover_image_url: 'https://cdn.kobo.com/book-images/887bd8ed-a160-48ae-ba03-2feabf1e0ca3/cKiwbEBBKjqhMP2vorZcHQ.jpg',
  highlights_url: 'https://readwise.io/bookreview/38983273',
  source_url: 'https://www.kobo.com/ebook/cKiwbEBBKjqhMP2vorZcHQ',
  asin: null,
  tags: [],
  document_note: ''
};

export const mockListBooksResponse: ListBooksResponse = {
  count: 4,
  next: null,
  previous: null,
  results: [mockBook, mockBook2, mockBook3, mockBook4]
};

export const mockListBooksResponseEmpty: ListBooksResponse = {
  count: 0,
  next: null,
  previous: null,
  results: []
};

export const mockListBooksResponseWithPagination: ListBooksResponse = {
  count: 100,
  next: 'https://readwise.io/api/v2/books/?page=2',
  previous: null,
  results: [mockBook, mockBook2]
};
