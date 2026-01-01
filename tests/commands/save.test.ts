import { describe, it, expect, vi, beforeEach } from 'vitest';
import { saveDocument } from '../../src/commands/save.js';
import { ReadwiseApiClient } from '../../src/api-client.js';
import { mockSaveDocumentResponse } from '../fixtures/mock-data.js';

describe('saveDocument command', () => {
  let mockClient: ReadwiseApiClient;

  beforeEach(() => {
    mockClient = {
      saveDocument: vi.fn().mockResolvedValue(mockSaveDocumentResponse),
    } as unknown as ReadwiseApiClient;
  });

  it('should save document with URL only', async () => {
    const result = await saveDocument(mockClient, 'https://example.com/article');

    expect(mockClient.saveDocument).toHaveBeenCalledWith({ url: 'https://example.com/article' });
    expect(result).toContain('Document saved successfully');
    expect(result).toContain(mockSaveDocumentResponse.id);
  });

  it('should save document with all options', async () => {
    const options = {
      title: 'Custom Title',
      author: 'John Doe',
      tags: ['tech', 'news'],
      location: 'later' as const,
      category: 'article' as const,
      notes: 'My notes',
    };

    await saveDocument(mockClient, 'https://example.com/article', options);

    expect(mockClient.saveDocument).toHaveBeenCalledWith({
      url: 'https://example.com/article',
      title: 'Custom Title',
      author: 'John Doe',
      tags: ['tech', 'news'],
      location: 'later',
      category: 'article',
      notes: 'My notes',
    });
  });

  it('should output JSON when --json flag is set', async () => {
    const result = await saveDocument(mockClient, 'https://example.com/article', { json: true });
    const parsed = JSON.parse(result);

    expect(parsed.id).toBe(mockSaveDocumentResponse.id);
    expect(parsed.url).toBe(mockSaveDocumentResponse.url);
  });

  it('should not include undefined values in request', async () => {
    await saveDocument(mockClient, 'https://example.com/article', { title: undefined });

    expect(mockClient.saveDocument).toHaveBeenCalledWith({
      url: 'https://example.com/article',
    });
  });
});
