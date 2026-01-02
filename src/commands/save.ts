import type { ReadwiseApiClient } from '../api-client.js';
import type { SaveDocumentParams, DocumentLocation, DocumentCategory, BaseCommandOptions } from '../types.js';
import { removeUndefined } from '../types.js';

export interface SaveCommandOptions extends BaseCommandOptions {
  title?: string;
  author?: string;
  tags?: string[];
  location?: DocumentLocation;
  category?: DocumentCategory;
  notes?: string;
}

export async function saveDocument(
  client: ReadwiseApiClient,
  url: string,
  options: SaveCommandOptions = {}
): Promise<string> {
  const params = removeUndefined<SaveDocumentParams>({
    url,
    title: options.title,
    author: options.author,
    tags: options.tags,
    location: options.location,
    category: options.category,
    notes: options.notes,
  });

  const response = await client.saveDocument(params);

  if (options.json) {
    return JSON.stringify(response, null, 2);
  }

  return `Document saved successfully!\n  ID: ${response.id}\n  URL: ${response.url}`;
}
