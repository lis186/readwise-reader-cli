import { describe, it, expect, vi, beforeEach } from 'vitest';
import { listTags } from '../../src/commands/tags.js';
import { ReadwiseApiClient } from '../../src/api-client.js';
import { mockListTagsResponse } from '../fixtures/mock-data.js';

describe('listTags command', () => {
  let mockClient: ReadwiseApiClient;

  beforeEach(() => {
    mockClient = {
      listTags: vi.fn().mockResolvedValue(mockListTagsResponse),
    } as unknown as ReadwiseApiClient;
  });

  it('should list tags in human-readable format', async () => {
    const result = await listTags(mockClient);

    expect(result).toContain('Tags (5)');
    expect(result).toContain('- ☑️');
    expect(result).toContain('- cursor');
    expect(result).toContain('- ios');
    expect(result).toContain('- swift6');
  });

  it('should output JSON when --json flag is set', async () => {
    const result = await listTags(mockClient, { json: true });
    const parsed = JSON.parse(result);

    expect(Array.isArray(parsed)).toBe(true);
    expect(parsed).toHaveLength(5);
    expect(parsed[0].name).toBe('☑️');
  });

  it('should handle empty results', async () => {
    (mockClient.listTags as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      count: 0,
      nextPageCursor: null,
      results: [],
    });

    const result = await listTags(mockClient);

    expect(result).toBe('No tags found.');
  });
});
