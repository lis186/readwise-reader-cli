import type { ReadwiseApiClient } from '../api-client.js';
import type { UpdateDocumentParams, DocumentLocation, DocumentCategory, BaseCommandOptions } from '../types.js';
import { removeUndefined } from '../types.js';

export interface UpdateCommandOptions extends BaseCommandOptions {
  title?: string;
  author?: string;
  summary?: string;
  location?: DocumentLocation;
  category?: DocumentCategory;
  tags?: string[];
}

export async function updateDocument(
  client: ReadwiseApiClient,
  id: string,
  options: UpdateCommandOptions = {}
): Promise<string> {
  const { json, ...params } = options;
  const cleanParams = removeUndefined<UpdateDocumentParams>(params);

  if (Object.keys(cleanParams).length === 0) {
    throw new Error('At least one field must be provided to update');
  }

  const response = await client.updateDocument(id, cleanParams);

  if (json) {
    return JSON.stringify(response, null, 2);
  }

  return `Document updated successfully!\n  ID: ${response.id}\n  Title: ${response.title || '(Untitled)'}`;
}
