import type { ReadwiseApiClient } from '../api-client.js';
import type { DocumentLocation, DocumentCategory, BaseCommandOptions } from '../types.js';
import { removeUndefined } from '../types.js';

export interface ListCommandOptions extends BaseCommandOptions {
  location?: DocumentLocation;
  category?: DocumentCategory;
  limit?: number;
}

export async function listDocuments(
  client: ReadwiseApiClient,
  options: ListCommandOptions = {}
): Promise<string> {
  const response = await client.listDocuments(
    removeUndefined({ location: options.location, category: options.category })
  );
  const documents = options.limit
    ? response.results.slice(0, options.limit)
    : response.results;

  if (options.json) {
    return JSON.stringify(documents, null, 2);
  }

  if (documents.length === 0) {
    return 'No documents found.';
  }

  const lines = documents.map((doc, index) => {
    // Handle tags as either array or empty object from API
    const tagsArray = Array.isArray(doc.tags) ? doc.tags : [];
    const tags = tagsArray.map((t) => t.name).join(', ');
    return [
      `[${index + 1}] ${doc.title || '(Untitled)'}`,
      `    ID: ${doc.id}`,
      `    URL: ${doc.source_url || doc.url}`,
      `    Location: ${doc.location} | Category: ${doc.category}`,
      tags ? `    Tags: ${tags}` : null,
      `    Saved: ${new Date(doc.saved_at).toLocaleDateString()}`,
    ]
      .filter(Boolean)
      .join('\n');
  });

  return `Found ${response.count} documents:\n\n${lines.join('\n\n')}`;
}
