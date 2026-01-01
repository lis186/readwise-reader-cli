import type { ReadwiseApiClient } from '../api-client.js';
import type { SaveDocumentParams, DocumentLocation, DocumentCategory } from '../types.js';

export interface SaveCommandOptions {
  title?: string;
  author?: string;
  tags?: string[];
  location?: DocumentLocation;
  category?: DocumentCategory;
  notes?: string;
  json?: boolean;
}

export async function saveDocument(
  client: ReadwiseApiClient,
  url: string,
  options: SaveCommandOptions = {}
): Promise<string> {
  const params: SaveDocumentParams = {
    url,
    title: options.title,
    author: options.author,
    tags: options.tags,
    location: options.location,
    category: options.category,
    notes: options.notes,
  };

  // Remove undefined values
  Object.keys(params).forEach((key) => {
    if (params[key as keyof SaveDocumentParams] === undefined) {
      delete params[key as keyof SaveDocumentParams];
    }
  });

  const response = await client.saveDocument(params);

  if (options.json) {
    return JSON.stringify(response, null, 2);
  }

  return `Document saved successfully!\n  ID: ${response.id}\n  URL: ${response.url}`;
}
