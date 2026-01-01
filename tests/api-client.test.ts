import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ReadwiseApiClient } from '../src/api-client.js';
import {
  mockListDocumentsResponse,
  mockSaveDocumentResponse,
  mockDocument,
  mockListTagsResponse,
} from './fixtures/mock-data.js';

// Mock global fetch
const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('ReadwiseApiClient', () => {
  let client: ReadwiseApiClient;
  const testToken = 'test-token-123';

  beforeEach(() => {
    client = new ReadwiseApiClient(testToken);
    mockFetch.mockReset();
  });

  describe('constructor', () => {
    it('should throw error if token is not provided', () => {
      expect(() => new ReadwiseApiClient('')).toThrow('Readwise API token is required');
    });

    it('should create client with valid token', () => {
      expect(() => new ReadwiseApiClient(testToken)).not.toThrow();
    });
  });

  describe('listDocuments', () => {
    it('should fetch documents successfully', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: () => Promise.resolve(mockListDocumentsResponse),
      });

      const result = await client.listDocuments();

      expect(mockFetch).toHaveBeenCalledWith(
        'https://readwise.io/api/v3/list/',
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: `Token ${testToken}`,
          }),
        })
      );
      expect(result).toEqual(mockListDocumentsResponse);
    });

    it('should apply location filter', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: () => Promise.resolve(mockListDocumentsResponse),
      });

      await client.listDocuments({ location: 'later' });

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('location=later'),
        expect.any(Object)
      );
    });

    it('should apply category filter', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: () => Promise.resolve(mockListDocumentsResponse),
      });

      await client.listDocuments({ category: 'pdf' });

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('category=pdf'),
        expect.any(Object)
      );
    });

    it('should handle rate limiting', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 429,
        statusText: 'Too Many Requests',
        headers: new Headers({ 'Retry-After': '60' }),
      });

      await expect(client.listDocuments()).rejects.toThrow('Rate limited. Retry after 60 seconds.');
    });
  });

  describe('saveDocument', () => {
    it('should save document successfully', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 201,
        json: () => Promise.resolve(mockSaveDocumentResponse),
      });

      const result = await client.saveDocument({ url: 'https://example.com/article' });

      expect(mockFetch).toHaveBeenCalledWith(
        'https://readwise.io/api/v3/save/',
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify({ url: 'https://example.com/article' }),
        })
      );
      expect(result).toEqual(mockSaveDocumentResponse);
    });

    it('should save document with all options', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 201,
        json: () => Promise.resolve(mockSaveDocumentResponse),
      });

      const params = {
        url: 'https://example.com/article',
        title: 'Custom Title',
        author: 'Jane Doe',
        tags: ['tech', 'news'],
        location: 'later' as const,
      };

      await client.saveDocument(params);

      expect(mockFetch).toHaveBeenCalledWith(
        'https://readwise.io/api/v3/save/',
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify(params),
        })
      );
    });
  });

  describe('updateDocument', () => {
    it('should update document successfully', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: () => Promise.resolve(mockDocument),
      });

      const result = await client.updateDocument('123', { title: 'New Title' });

      expect(mockFetch).toHaveBeenCalledWith(
        'https://readwise.io/api/v3/update/123/',
        expect.objectContaining({
          method: 'PATCH',
          body: JSON.stringify({ title: 'New Title' }),
        })
      );
      expect(result).toEqual(mockDocument);
    });
  });

  describe('deleteDocument', () => {
    it('should delete document successfully', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 204,
      });

      await expect(client.deleteDocument('123')).resolves.toBeUndefined();

      expect(mockFetch).toHaveBeenCalledWith(
        'https://readwise.io/api/v3/delete/123/',
        expect.objectContaining({
          method: 'DELETE',
        })
      );
    });
  });

  describe('listTags', () => {
    it('should fetch tags successfully', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: () => Promise.resolve(mockListTagsResponse),
      });

      const result = await client.listTags();

      expect(mockFetch).toHaveBeenCalledWith(
        'https://readwise.io/api/v3/tags/',
        expect.any(Object)
      );
      expect(result).toEqual(mockListTagsResponse);
    });

    it('should handle pagination cursor', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: () => Promise.resolve(mockListTagsResponse),
      });

      await client.listTags('cursor123');

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('pageCursor=cursor123'),
        expect.any(Object)
      );
    });
  });

  describe('verifyAuth', () => {
    it('should return true for valid token', async () => {
      mockFetch.mockResolvedValueOnce({
        status: 204,
      });

      const result = await client.verifyAuth();

      expect(mockFetch).toHaveBeenCalledWith(
        'https://readwise.io/api/v2/auth/',
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: `Token ${testToken}`,
          }),
        })
      );
      expect(result).toBe(true);
    });

    it('should return false for invalid token', async () => {
      mockFetch.mockResolvedValueOnce({
        status: 401,
      });

      const result = await client.verifyAuth();

      expect(result).toBe(false);
    });

    it('should throw error for unexpected status', async () => {
      mockFetch.mockResolvedValueOnce({
        status: 500,
        statusText: 'Internal Server Error',
      });

      await expect(client.verifyAuth()).rejects.toThrow('Auth check failed: 500 Internal Server Error');
    });
  });

  describe('error handling', () => {
    it('should throw error for non-ok response', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
        statusText: 'Not Found',
      });

      await expect(client.listDocuments()).rejects.toThrow('API request failed: 404 Not Found');
    });
  });
});
