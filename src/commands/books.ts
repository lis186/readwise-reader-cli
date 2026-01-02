import { Command } from 'commander';
import { createClient } from '../api/client.js';
import { formatBookList, formatBook, formatHighlightList, error } from '../utils/output.js';

export const booksCommand = new Command('books')
  .description('List books from Readwise')
  .option('-c, --category <category>', 'Filter by category (books, articles, tweets, podcasts)')
  .option('-p, --page <page>', 'Page number', '1')
  .option('-s, --size <size>', 'Page size', '20')
  .option('--json', 'Output as JSON')
  .action(async (options) => {
    try {
      const client = createClient();
      const result = await client.listBooks({
        category: options.category,
        page: parseInt(options.page, 10),
        page_size: parseInt(options.size, 10)
      });

      console.log(formatBookList(result.results, { json: options.json }));

      if (!options.json) {
        console.log(`\n📚 Total: ${result.count}`);
        if (result.next) {
          console.log(`   Next page available`);
        }
      }
    } catch (err) {
      error(err instanceof Error ? err.message : 'Failed to list books');
      process.exit(1);
    }
  });

export const bookDetailsCommand = new Command('book')
  .description('Get book details and highlights')
  .argument('<id>', 'Book ID')
  .option('--highlights', 'Include highlights')
  .option('--json', 'Output as JSON')
  .action(async (id: string, options) => {
    try {
      const client = createClient();
      const bookId = parseInt(id, 10);
      const book = await client.getBook(bookId);

      if (options.json) {
        if (options.highlights) {
          const highlightsResult = await client.listHighlights({ book_id: bookId });
          console.log(JSON.stringify({ ...book, highlights: highlightsResult.results }, null, 2));
        } else {
          console.log(formatBook(book, { json: true }));
        }
      } else {
        console.log(formatBook(book));

        if (options.highlights) {
          const highlightsResult = await client.listHighlights({ book_id: bookId });
          console.log(`\n📝 Highlights:\n`);
          console.log(formatHighlightList(highlightsResult.results));
        }
      }
    } catch (err) {
      error(err instanceof Error ? err.message : 'Failed to get book details');
      process.exit(1);
    }
  });
