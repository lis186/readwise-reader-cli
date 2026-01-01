import { describe, it, expect, vi, beforeEach } from 'vitest';
import { verifyAuth } from '../../src/commands/auth.js';
import { ReadwiseApiClient } from '../../src/api-client.js';

describe('verifyAuth command', () => {
  let mockClient: ReadwiseApiClient;

  beforeEach(() => {
    mockClient = {
      verifyAuth: vi.fn(),
    } as unknown as ReadwiseApiClient;
  });

  it('should return success message when token is valid', async () => {
    (mockClient.verifyAuth as ReturnType<typeof vi.fn>).mockResolvedValueOnce(true);

    const result = await verifyAuth(mockClient);

    expect(result).toBe('Token is valid.');
  });

  it('should return failure message when token is invalid', async () => {
    (mockClient.verifyAuth as ReturnType<typeof vi.fn>).mockResolvedValueOnce(false);

    const result = await verifyAuth(mockClient);

    expect(result).toBe('Token is invalid.');
  });

  it('should output JSON when --json flag is set', async () => {
    (mockClient.verifyAuth as ReturnType<typeof vi.fn>).mockResolvedValueOnce(true);

    const result = await verifyAuth(mockClient, { json: true });
    const parsed = JSON.parse(result);

    expect(parsed.valid).toBe(true);
  });

  it('should output JSON with false when token is invalid', async () => {
    (mockClient.verifyAuth as ReturnType<typeof vi.fn>).mockResolvedValueOnce(false);

    const result = await verifyAuth(mockClient, { json: true });
    const parsed = JSON.parse(result);

    expect(parsed.valid).toBe(false);
  });
});
