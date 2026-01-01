import type { ReadwiseApiClient } from '../api-client.js';

export interface DeleteCommandOptions {
  json?: boolean;
}

export async function deleteDocument(
  client: ReadwiseApiClient,
  id: string,
  options: DeleteCommandOptions = {}
): Promise<string> {
  await client.deleteDocument(id);

  if (options.json) {
    return JSON.stringify({ success: true, id }, null, 2);
  }

  return `Document ${id} deleted successfully.`;
}
