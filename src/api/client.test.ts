import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { ReadwiseClient } from './client.js';
import {
  mockDocument,
  mockListDocumentsResponse,
  mockSaveDocumentResponse
} from '../../tests/fixtures/documents.js';
import {
  mockHighlight,
  mockListHighlightsResponse,
  mockExportHighlightsResponse,
  mockDailyReviewHighlights
} from '../../tests/fixtures/highlights.js';
import {
  mockBook,
  mockListBooksResponse
} from '../../tests/fixtures/books.js';
import { mockReaderTags } from '../../tests/fixtures/tags.js';

// Mock fetch globally
const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('ReadwiseClient', () => {
  let client: ReadwiseClient;
  const testToken = 'test_token_12345';

  beforeEach(() => {
    client = new ReadwiseClient({ token: testToken });
    mockFetch.mockReset();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('constructor', () => {
    it('should create client with token', () => {
      expect(client).toBeInstanceOf(ReadwiseClient);
    });

    it('should use default base URL', () => {
      const clientWithDefault = new ReadwiseClient({ token: testToken });
      expect(clientWithDefault.baseUrl).toBe('https://readwise.io/api/v2');
    });

    it('should allow custom base URL', () => {
      const customClient = new ReadwiseClient({
        token: testToken,
        baseUrl: 'https://custom.api.com'
      });
      expect(customClient.baseUrl).toBe('https://custom.api.com');
    });
  });

  describe('auth', () => {
    it('should validate token successfully', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 204
      });

      const result = await client.validateToken();
      expect(result).toBe(true);
      expect(mockFetch).toHaveBeenCalledWith(
        'https://readwise.io/api/v2/auth/',
        expect.objectContaining({
          method: 'GET',
          headers: expect.objectContaining({
            Authorization: `Token ${testToken}`
          })
        })
      );
    });

    it('should return false for invalid token', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 401
      });

      const result = await client.validateToken();
      expect(result).toBe(false);
    });
  });

  describe('documents (Reader API)', () => {
    describe('listDocuments', () => {
      it('should list documents', async () => {
        mockFetch.mockResolvedValueOnce({
          ok: true,
          json: async () => mockListDocumentsResponse
        });

        const result = await client.listDocuments();
        expect(result).toEqual(mockListDocumentsResponse);
        expect(mockFetch).toHaveBeenCalledWith(
          'https://readwise.io/api/v3/list/',
          expect.objectContaining({
            method: 'GET'
          })
        );
      });

      it('should filter by location', async () => {
        mockFetch.mockResolvedValueOnce({
          ok: true,
          json: async () => ({ ...mockListDocumentsResponse, results: [mockDocument] })
        });

        await client.listDocuments({ location: 'new' });
        expect(mockFetch).toHaveBeenCalledWith(
          expect.stringContaining('location=new'),
          expect.any(Object)
        );
      });

      it('should filter by category', async () => {
        mockFetch.mockResolvedValueOnce({
          ok: true,
          json: async () => mockListDocumentsResponse
        });

        await client.listDocuments({ category: 'article' });
        expect(mockFetch).toHaveBeenCalledWith(
          expect.stringContaining('category=article'),
          expect.any(Object)
        );
      });

      it('should handle pagination cursor', async () => {
        mockFetch.mockResolvedValueOnce({
          ok: true,
          json: async () => mockListDocumentsResponse
        });

        await client.listDocuments({ pageCursor: 'cursor_abc123' });
        expect(mockFetch).toHaveBeenCalledWith(
          expect.stringContaining('pageCursor=cursor_abc123'),
          expect.any(Object)
        );
      });
    });

    describe('saveDocument', () => {
      it('should save a document by URL', async () => {
        mockFetch.mockResolvedValueOnce({
          ok: true,
          json: async () => mockSaveDocumentResponse
        });

        const result = await client.saveDocument({
          url: 'https://example.com/article'
        });

        expect(result).toEqual(mockSaveDocumentResponse);
        expect(mockFetch).toHaveBeenCalledWith(
          'https://readwise.io/api/v3/save/',
          expect.objectContaining({
            method: 'POST',
            body: JSON.stringify({ url: 'https://example.com/article' })
          })
        );
      });

      it('should save document with metadata', async () => {
        mockFetch.mockResolvedValueOnce({
          ok: true,
          json: async () => mockSaveDocumentResponse
        });

        await client.saveDocument({
          url: 'https://example.com/article',
          title: 'Custom Title',
          tags: ['programming', 'typescript'],
          location: 'later'
        });

        expect(mockFetch).toHaveBeenCalledWith(
          'https://readwise.io/api/v3/save/',
          expect.objectContaining({
            method: 'POST',
            body: JSON.stringify({
              url: 'https://example.com/article',
              title: 'Custom Title',
              tags: ['programming', 'typescript'],
              location: 'later'
            })
          })
        );
      });
    });

    describe('updateDocument', () => {
      it('should update document', async () => {
        const updatedDoc = { ...mockDocument, title: 'Updated Title' };
        mockFetch.mockResolvedValueOnce({
          ok: true,
          json: async () => updatedDoc
        });

        const result = await client.updateDocument({
          id: mockDocument.id,
          title: 'Updated Title'
        });

        expect(result.title).toBe('Updated Title');
        expect(mockFetch).toHaveBeenCalledWith(
          `https://readwise.io/api/v3/update/${mockDocument.id}/`,
          expect.objectContaining({
            method: 'PATCH'
          })
        );
      });
    });

    describe('deleteDocument', () => {
      it('should delete document', async () => {
        mockFetch.mockResolvedValueOnce({
          ok: true,
          status: 204
        });

        await client.deleteDocument(mockDocument.id);
        expect(mockFetch).toHaveBeenCalledWith(
          `https://readwise.io/api/v3/delete/${mockDocument.id}/`,
          expect.objectContaining({
            method: 'DELETE'
          })
        );
      });
    });
  });

  describe('highlights', () => {
    describe('listHighlights', () => {
      it('should list highlights', async () => {
        mockFetch.mockResolvedValueOnce({
          ok: true,
          json: async () => mockListHighlightsResponse
        });

        const result = await client.listHighlights();
        expect(result).toEqual(mockListHighlightsResponse);
      });

      it('should filter by book_id', async () => {
        mockFetch.mockResolvedValueOnce({
          ok: true,
          json: async () => ({ ...mockListHighlightsResponse, results: [mockHighlight] })
        });

        await client.listHighlights({ book_id: 98765 });
        expect(mockFetch).toHaveBeenCalledWith(
          expect.stringContaining('book_id=98765'),
          expect.any(Object)
        );
      });

      it('should handle pagination', async () => {
        mockFetch.mockResolvedValueOnce({
          ok: true,
          json: async () => mockListHighlightsResponse
        });

        await client.listHighlights({ page: 2, page_size: 50 });
        expect(mockFetch).toHaveBeenCalledWith(
          expect.stringMatching(/page=2.*page_size=50|page_size=50.*page=2/),
          expect.any(Object)
        );
      });
    });

    describe('exportHighlights', () => {
      it('should export highlights', async () => {
        mockFetch.mockResolvedValueOnce({
          ok: true,
          json: async () => mockExportHighlightsResponse
        });

        const result = await client.exportHighlights();
        expect(result).toEqual(mockExportHighlightsResponse);
        expect(mockFetch).toHaveBeenCalledWith(
          'https://readwise.io/api/v2/export/',
          expect.any(Object)
        );
      });

      it('should filter by updatedAfter', async () => {
        mockFetch.mockResolvedValueOnce({
          ok: true,
          json: async () => mockExportHighlightsResponse
        });

        await client.exportHighlights({ updatedAfter: '2024-01-01T00:00:00Z' });
        expect(mockFetch).toHaveBeenCalledWith(
          expect.stringContaining('updatedAfter='),
          expect.any(Object)
        );
      });
    });

    describe('createHighlight', () => {
      it('should create highlight', async () => {
        mockFetch.mockResolvedValueOnce({
          ok: true,
          json: async () => ({ modified_highlights: [{ id: 999 }] })
        });

        const result = await client.createHighlight({
          text: 'This is a test highlight',
          title: 'Test Book',
          author: 'Test Author'
        });

        expect(result).toBeDefined();
        expect(mockFetch).toHaveBeenCalledWith(
          'https://readwise.io/api/v2/highlights/',
          expect.objectContaining({
            method: 'POST'
          })
        );
      });
    });

    describe('getDailyReview', () => {
      it('should get daily review highlights', async () => {
        mockFetch.mockResolvedValueOnce({
          ok: true,
          json: async () => ({ highlights: mockDailyReviewHighlights })
        });

        const result = await client.getDailyReview();
        expect(result).toEqual(mockDailyReviewHighlights);
      });
    });
  });

  describe('books', () => {
    describe('listBooks', () => {
      it('should list books', async () => {
        mockFetch.mockResolvedValueOnce({
          ok: true,
          json: async () => mockListBooksResponse
        });

        const result = await client.listBooks();
        expect(result).toEqual(mockListBooksResponse);
      });

      it('should filter by category', async () => {
        mockFetch.mockResolvedValueOnce({
          ok: true,
          json: async () => ({ ...mockListBooksResponse, results: [mockBook] })
        });

        await client.listBooks({ category: 'books' });
        expect(mockFetch).toHaveBeenCalledWith(
          expect.stringContaining('category=books'),
          expect.any(Object)
        );
      });
    });

    describe('getBook', () => {
      it('should get book by id', async () => {
        mockFetch.mockResolvedValueOnce({
          ok: true,
          json: async () => mockBook
        });

        const result = await client.getBook(98765);
        expect(result).toEqual(mockBook);
        expect(mockFetch).toHaveBeenCalledWith(
          'https://readwise.io/api/v2/books/98765/',
          expect.any(Object)
        );
      });
    });
  });

  describe('tags', () => {
    describe('listTags', () => {
      it('should list tags', async () => {
        mockFetch.mockResolvedValueOnce({
          ok: true,
          json: async () => mockReaderTags
        });

        const result = await client.listTags();
        expect(result).toEqual(mockReaderTags);
      });
    });
  });

  describe('error handling', () => {
    it('should throw on API error', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 400,
        json: async () => ({ detail: 'Bad request' })
      });

      await expect(client.listDocuments()).rejects.toThrow('Bad request');
    });

    it('should handle rate limiting', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 429,
        headers: new Map([['Retry-After', '60']]),
        json: async () => ({ detail: 'Rate limit exceeded' })
      });

      await expect(client.listDocuments()).rejects.toThrow();
    });

    it('should handle network errors', async () => {
      mockFetch.mockRejectedValueOnce(new Error('Network error'));

      await expect(client.listDocuments()).rejects.toThrow('Network error');
    });
  });
});
