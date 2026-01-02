import { Command } from 'commander';
import { createClient } from '../api/client.js';
import { formatHighlightList, error } from '../utils/output.js';

export const highlightsCommand = new Command('highlights')
  .description('List and manage highlights')
  .option('-b, --book <bookId>', 'Filter by book ID')
  .option('-p, --page <page>', 'Page number', '1')
  .option('-s, --size <size>', 'Page size', '20')
  .option('--json', 'Output as JSON')
  .action(async (options) => {
    try {
      const client = createClient();
      const result = await client.listHighlights({
        book_id: options.book ? parseInt(options.book, 10) : undefined,
        page: parseInt(options.page, 10),
        page_size: parseInt(options.size, 10)
      });

      console.log(formatHighlightList(result.results, { json: options.json }));

      if (!options.json) {
        console.log(`\n💡 Total: ${result.count}`);
        if (result.next) {
          console.log(`   Next page available`);
        }
      }
    } catch (err) {
      error(err instanceof Error ? err.message : 'Failed to list highlights');
      process.exit(1);
    }
  });

export const exportHighlightsCommand = new Command('export')
  .description('Export all highlights')
  .option('--after <date>', 'Only export highlights updated after this date (ISO 8601)')
  .option('--cursor <cursor>', 'Pagination cursor')
  .option('--json', 'Output as JSON')
  .action(async (options) => {
    try {
      const client = createClient();
      const result = await client.exportHighlights({
        updatedAfter: options.after,
        pageCursor: options.cursor
      });

      if (options.json) {
        console.log(JSON.stringify(result, null, 2));
      } else {
        result.results.forEach(book => {
          console.log(`\n📚 ${book.title} (${book.num_highlights} highlights)`);
          book.highlights.forEach(h => {
            console.log(`   💡 "${h.text.slice(0, 100)}${h.text.length > 100 ? '...' : ''}"`);
          });
        });
        console.log(`\n📊 Exported ${result.count} books`);
        if (result.nextPageCursor) {
          console.log(`   Next page: --cursor ${result.nextPageCursor}`);
        }
      }
    } catch (err) {
      error(err instanceof Error ? err.message : 'Failed to export highlights');
      process.exit(1);
    }
  });

export const dailyReviewCommand = new Command('daily')
  .description('Get daily review highlights')
  .option('--json', 'Output as JSON')
  .action(async (options) => {
    try {
      const client = createClient();
      const highlights = await client.getDailyReview();

      if (options.json) {
        console.log(JSON.stringify(highlights, null, 2));
      } else {
        console.log('📖 Daily Review Highlights\n');
        highlights.forEach((h, i) => {
          console.log(`${i + 1}. "${h.text}"`);
          console.log(`   — ${h.author || 'Unknown'}, ${h.title}`);
          if (h.note) {
            console.log(`   📝 ${h.note}`);
          }
          console.log();
        });
      }
    } catch (err) {
      error(err instanceof Error ? err.message : 'Failed to get daily review');
      process.exit(1);
    }
  });
