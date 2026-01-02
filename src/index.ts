#!/usr/bin/env node

import { Command } from 'commander';
import { config } from 'dotenv';
import { ReadwiseApiClient } from './api-client.js';
import {
  listDocuments,
  saveDocument,
  updateDocument,
  deleteDocument,
  listTags,
  verifyAuth,
} from './commands/index.js';

// Load environment variables
config();

const program = new Command();

function getClient(): ReadwiseApiClient {
  const token = process.env.READWISE_TOKEN || process.env.READWISE_ACCESS_TOKEN;
  if (!token) {
    console.error('Error: READWISE_TOKEN or READWISE_ACCESS_TOKEN environment variable is required.');
    console.error('Set it in your .env file or export it in your shell.');
    process.exit(1);
  }
  return new ReadwiseApiClient(token);
}

// Common error handling wrapper for command actions
function withErrorHandling<T extends unknown[]>(
  handler: (client: ReadwiseApiClient, ...args: T) => Promise<string>
): (...args: T) => Promise<void> {
  return async (...args: T) => {
    try {
      const client = getClient();
      const result = await handler(client, ...args);
      console.log(result);
    } catch (error) {
      console.error('Error:', (error as Error).message);
      process.exit(1);
    }
  };
}

program
  .name('reader')
  .description('CLI tool for Readwise Reader API')
  .version('0.1.0');

// List documents command
program
  .command('list')
  .description('List documents from your Reader library')
  .option('-l, --location <location>', 'Filter by location (new, later, archive, feed)')
  .option('-c, --category <category>', 'Filter by category (article, email, pdf, etc.)')
  .option('-n, --limit <number>', 'Limit number of results', parseInt)
  .option('--json', 'Output as JSON')
  .action(withErrorHandling(listDocuments));

// Save document command
program
  .command('save <url>')
  .description('Save a new document to Reader')
  .option('-t, --title <title>', 'Document title')
  .option('-a, --author <author>', 'Document author')
  .option('--tags <tags>', 'Comma-separated tags', (val) => val.split(','))
  .option('-l, --location <location>', 'Location (new, later, archive, feed)')
  .option('-c, --category <category>', 'Category (article, email, pdf, etc.)')
  .option('--notes <notes>', 'Notes to add')
  .option('--json', 'Output as JSON')
  .action(withErrorHandling(saveDocument));

// Update document command
program
  .command('update <id>')
  .description('Update an existing document')
  .option('-t, --title <title>', 'New title')
  .option('-a, --author <author>', 'New author')
  .option('-s, --summary <summary>', 'New summary')
  .option('-l, --location <location>', 'New location (new, later, archive, feed)')
  .option('-c, --category <category>', 'New category')
  .option('--tags <tags>', 'New tags (comma-separated)', (val) => val.split(','))
  .option('--json', 'Output as JSON')
  .action(withErrorHandling(updateDocument));

// Delete document command
program
  .command('delete <id>')
  .description('Delete a document')
  .option('--json', 'Output as JSON')
  .action(withErrorHandling(deleteDocument));

// List tags command
program
  .command('tags')
  .description('List all tags')
  .option('--json', 'Output as JSON')
  .action(withErrorHandling(listTags));

// Verify auth command
program
  .command('auth')
  .description('Verify API token is valid')
  .option('--json', 'Output as JSON')
  .action(withErrorHandling(verifyAuth));

program.parse();
