import { describe, it, expect, vi, beforeEach } from 'vitest';
import { listDocuments } from '../../src/commands/list.js';
import { ReadwiseApiClient } from '../../src/api-client.js';
import { mockListDocumentsResponse, mockDocuments } from '../fixtures/mock-data.js';

describe('listDocuments command', () => {
  let mockClient: ReadwiseApiClient;

  beforeEach(() => {
    mockClient = {
      listDocuments: vi.fn().mockResolvedValue(mockListDocumentsResponse),
    } as unknown as ReadwiseApiClient;
  });

  it('should list documents in human-readable format', async () => {
    const result = await listDocuments(mockClient);

    expect(result).toContain('Found 3 documents');
    expect(result).toContain('How good engineers write bad code at big companies');
    expect(result).toContain('Our Favorite Management Tips of 2025');
    expect(result).toContain('Research Paper.pdf');
  });

  it('should show document details', async () => {
    const result = await listDocuments(mockClient);

    expect(result).toContain('ID: 01kdw06pasbtkt8eten03613r4');
    expect(result).toContain('URL: https://www.seangoedecke.com/bad-code-at-big-companies/');
    expect(result).toContain('Location: new');
    expect(result).toContain('Category: article');
    // Third document has tags
    expect(result).toContain('Tags: swift6, ios');
  });

  it('should output JSON when --json flag is set', async () => {
    const result = await listDocuments(mockClient, { json: true });
    const parsed = JSON.parse(result);

    expect(Array.isArray(parsed)).toBe(true);
    expect(parsed).toHaveLength(3);
    expect(parsed[0].id).toBe(mockDocuments[0].id);
  });

  it('should limit results when --limit is set', async () => {
    const result = await listDocuments(mockClient, { limit: 1 });

    expect(result).toContain('[1]');
    expect(result).not.toContain('[2]');
  });

  it('should pass location filter to client', async () => {
    await listDocuments(mockClient, { location: 'later' });

    expect(mockClient.listDocuments).toHaveBeenCalledWith(
      expect.objectContaining({ location: 'later' })
    );
  });

  it('should pass category filter to client', async () => {
    await listDocuments(mockClient, { category: 'pdf' });

    expect(mockClient.listDocuments).toHaveBeenCalledWith(
      expect.objectContaining({ category: 'pdf' })
    );
  });

  it('should handle empty results', async () => {
    (mockClient.listDocuments as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      count: 0,
      nextPageCursor: null,
      results: [],
    });

    const result = await listDocuments(mockClient);

    expect(result).toBe('No documents found.');
  });
});
