import type { ReadwiseApiClient } from '../api-client.js';

export interface AuthCommandOptions {
  json?: boolean;
}

export async function verifyAuth(
  client: ReadwiseApiClient,
  options: AuthCommandOptions = {}
): Promise<string> {
  const isValid = await client.verifyAuth();

  if (options.json) {
    return JSON.stringify({ valid: isValid }, null, 2);
  }

  if (isValid) {
    return 'Token is valid.';
  }

  return 'Token is invalid.';
}
