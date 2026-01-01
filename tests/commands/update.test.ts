import { describe, it, expect, vi, beforeEach } from 'vitest';
import { updateDocument } from '../../src/commands/update.js';
import { ReadwiseApiClient } from '../../src/api-client.js';
import { mockDocument } from '../fixtures/mock-data.js';

describe('updateDocument command', () => {
  let mockClient: ReadwiseApiClient;

  beforeEach(() => {
    mockClient = {
      updateDocument: vi.fn().mockResolvedValue(mockDocument),
    } as unknown as ReadwiseApiClient;
  });

  it('should update document title', async () => {
    const result = await updateDocument(mockClient, '123', { title: 'New Title' });

    expect(mockClient.updateDocument).toHaveBeenCalledWith('123', { title: 'New Title' });
    expect(result).toContain('Document updated successfully');
  });

  it('should update document with multiple fields', async () => {
    const options = {
      title: 'New Title',
      author: 'New Author',
      location: 'archive' as const,
    };

    await updateDocument(mockClient, '123', options);

    expect(mockClient.updateDocument).toHaveBeenCalledWith('123', options);
  });

  it('should output JSON when --json flag is set', async () => {
    const result = await updateDocument(mockClient, '123', { title: 'New Title', json: true });
    const parsed = JSON.parse(result);

    expect(parsed.id).toBe(mockDocument.id);
    expect(parsed.title).toBe(mockDocument.title);
  });

  it('should throw error if no fields provided', async () => {
    await expect(updateDocument(mockClient, '123', {})).rejects.toThrow(
      'At least one field must be provided to update'
    );
  });

  it('should throw error if only json flag provided', async () => {
    await expect(updateDocument(mockClient, '123', { json: true })).rejects.toThrow(
      'At least one field must be provided to update'
    );
  });
});
