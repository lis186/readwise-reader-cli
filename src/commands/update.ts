import { Command } from 'commander';
import { createClient } from '../api/client.js';
import type { DocumentLocation, DocumentCategory } from '../types/index.js';
import { formatDocument, success, error } from '../utils/output.js';

export const updateCommand = new Command('update')
  .description('Update a document in Readwise Reader')
  .argument('<id>', 'Document ID to update')
  .option('-t, --title <title>', 'New title')
  .option('-a, --author <author>', 'New author')
  .option('-s, --summary <summary>', 'New summary')
  .option('-l, --location <location>', 'New location (new, later, shortlist, archive, feed)')
  .option('-c, --category <category>', 'New category')
  .option('--json', 'Output as JSON')
  .action(async (id: string, options) => {
    try {
      const client = createClient();
      const result = await client.updateDocument({
        id,
        title: options.title,
        author: options.author,
        summary: options.summary,
        location: options.location as DocumentLocation | undefined,
        category: options.category as DocumentCategory | undefined
      });

      if (options.json) {
        console.log(formatDocument(result, { json: true }));
      } else {
        success(`Document updated successfully!`);
        console.log(formatDocument(result));
      }
    } catch (err) {
      error(err instanceof Error ? err.message : 'Failed to update document');
      process.exit(1);
    }
  });
