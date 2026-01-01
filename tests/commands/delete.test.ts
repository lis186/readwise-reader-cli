import { describe, it, expect, vi, beforeEach } from 'vitest';
import { deleteDocument } from '../../src/commands/delete.js';
import { ReadwiseApiClient } from '../../src/api-client.js';

describe('deleteDocument command', () => {
  let mockClient: ReadwiseApiClient;

  beforeEach(() => {
    mockClient = {
      deleteDocument: vi.fn().mockResolvedValue(undefined),
    } as unknown as ReadwiseApiClient;
  });

  it('should delete document', async () => {
    const result = await deleteDocument(mockClient, '123');

    expect(mockClient.deleteDocument).toHaveBeenCalledWith('123');
    expect(result).toContain('Document 123 deleted successfully');
  });

  it('should output JSON when --json flag is set', async () => {
    const result = await deleteDocument(mockClient, '123', { json: true });
    const parsed = JSON.parse(result);

    expect(parsed.success).toBe(true);
    expect(parsed.id).toBe('123');
  });
});
