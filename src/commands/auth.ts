import { Command } from 'commander';
import { createClient } from '../api/client.js';
import { success, error } from '../utils/output.js';

export const authCommand = new Command('auth')
  .description('Verify your Readwise API token')
  .action(async () => {
    try {
      const client = createClient();
      const isValid = await client.validateToken();

      if (isValid) {
        success('Token is valid! You are authenticated.');
      } else {
        error('Token is invalid. Please check your READWISE_TOKEN.');
        process.exit(1);
      }
    } catch (err) {
      error(err instanceof Error ? err.message : 'Authentication failed');
      process.exit(1);
    }
  });
