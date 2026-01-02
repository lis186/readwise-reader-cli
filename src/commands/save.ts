import { Command } from 'commander';
import { createClient } from '../api/client.js';
import type { DocumentLocation, DocumentCategory } from '../types/index.js';
import { formatDocument, success, error } from '../utils/output.js';

export const saveCommand = new Command('save')
  .description('Save a document to Readwise Reader')
  .argument('<url>', 'URL of the document to save')
  .option('-t, --title <title>', 'Custom title for the document')
  .option('-a, --author <author>', 'Author of the document')
  .option('-s, --summary <summary>', 'Summary of the document')
  .option('-l, --location <location>', 'Location to save (new, later, shortlist, archive, feed)')
  .option('-c, --category <category>', 'Category (article, book, tweet, pdf, email, youtube, podcast)')
  .option('--tags <tags>', 'Comma-separated tags')
  .option('--json', 'Output as JSON')
  .action(async (url: string, options) => {
    try {
      const client = createClient();
      const result = await client.saveDocument({
        url,
        title: options.title,
        author: options.author,
        summary: options.summary,
        location: options.location as DocumentLocation | undefined,
        category: options.category as DocumentCategory | undefined,
        tags: options.tags?.split(',').map((t: string) => t.trim())
      });

      if (options.json) {
        console.log(formatDocument(result, { json: true }));
      } else {
        success(`Document saved successfully!`);
        console.log(formatDocument(result));
      }
    } catch (err) {
      error(err instanceof Error ? err.message : 'Failed to save document');
      process.exit(1);
    }
  });
