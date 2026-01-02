import { Command } from 'commander';
import { createClient } from '../api/client.js';
import { success, error } from '../utils/output.js';

export const deleteCommand = new Command('delete')
  .description('Delete a document from Readwise Reader')
  .argument('<id>', 'Document ID to delete')
  .option('-f, --force', 'Skip confirmation')
  .action(async (id: string, options) => {
    try {
      if (!options.force) {
        console.log(`⚠️  This will permanently delete document: ${id}`);
        console.log('Use --force to skip this confirmation.');
        // In a real CLI you'd add readline confirmation here
        // For now, require --force flag
        process.exit(0);
      }

      const client = createClient();
      await client.deleteDocument(id);
      success(`Document ${id} deleted successfully!`);
    } catch (err) {
      error(err instanceof Error ? err.message : 'Failed to delete document');
      process.exit(1);
    }
  });
