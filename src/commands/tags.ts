import { Command } from 'commander';
import { createClient } from '../api/client.js';
import { formatTagList, error } from '../utils/output.js';

export const tagsCommand = new Command('tags')
  .description('List all tags')
  .option('--json', 'Output as JSON')
  .action(async (options) => {
    try {
      const client = createClient();
      const tags = await client.listTags();
      console.log(formatTagList(tags, { json: options.json }));
    } catch (err) {
      error(err instanceof Error ? err.message : 'Failed to list tags');
      process.exit(1);
    }
  });
