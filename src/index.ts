#!/usr/bin/env node

import { config } from 'dotenv';
import { Command } from 'commander';
import {
  authCommand,
  listCommand,
  saveCommand,
  updateCommand,
  deleteCommand,
  tagsCommand,
  highlightsCommand,
  exportHighlightsCommand,
  dailyReviewCommand,
  booksCommand,
  bookDetailsCommand
} from './commands/index.js';

// Load environment variables
config();

const program = new Command();

program
  .name('readwise')
  .description('CLI for Readwise Reader API')
  .version('0.1.0');

// Document commands (Reader API)
program.addCommand(listCommand);
program.addCommand(saveCommand);
program.addCommand(updateCommand);
program.addCommand(deleteCommand);

// Highlight commands (Readwise API)
program.addCommand(highlightsCommand);
program.addCommand(exportHighlightsCommand);
program.addCommand(dailyReviewCommand);

// Book commands
program.addCommand(booksCommand);
program.addCommand(bookDetailsCommand);

// Utility commands
program.addCommand(tagsCommand);
program.addCommand(authCommand);

program.parse();
