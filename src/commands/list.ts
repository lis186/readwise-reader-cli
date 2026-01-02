import { Command } from 'commander';
import { createClient } from '../api/client.js';
import type { DocumentLocation, DocumentCategory } from '../types/index.js';
import { formatDocumentList, error } from '../utils/output.js';

export const listCommand = new Command('list')
  .description('List documents from Readwise Reader')
  .option('-l, --location <location>', 'Filter by location (new, later, shortlist, archive, feed)')
  .option('-c, --category <category>', 'Filter by category (article, book, tweet, pdf, email, youtube, podcast)')
  .option('--cursor <cursor>', 'Pagination cursor for next page')
  .option('--json', 'Output as JSON')
  .action(async (options) => {
    try {
      const client = createClient();
      const result = await client.listDocuments({
        location: options.location as DocumentLocation | undefined,
        category: options.category as DocumentCategory | undefined,
        pageCursor: options.cursor
      });

      console.log(formatDocumentList(result.results, { json: options.json }));

      if (result.nextPageCursor && !options.json) {
        console.log(`\n📄 Total: ${result.count} | Next page: --cursor ${result.nextPageCursor}`);
      }
    } catch (err) {
      error(err instanceof Error ? err.message : 'Failed to list documents');
      process.exit(1);
    }
  });
