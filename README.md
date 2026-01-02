# Readwise Reader CLI

A command-line interface for the [Readwise Reader](https://readwise.io/read) API. Manage your reading list, highlights, and books directly from the terminal.

[![npm version](https://img.shields.io/npm/v/readwise-reader-cli.svg)](https://www.npmjs.com/package/readwise-reader-cli)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Test](https://github.com/anthropics/readwise-reader-cli/actions/workflows/test.yml/badge.svg)](https://github.com/anthropics/readwise-reader-cli/actions/workflows/test.yml)

## Installation

```bash
npm install -g readwise-reader-cli
```

Or use directly with npx:

```bash
npx readwise-reader-cli list
```

## Setup

1. Get your Readwise access token from [readwise.io/access_token](https://readwise.io/access_token)

2. Set the token as an environment variable:

```bash
export READWISE_TOKEN=your_token_here
```

Or create a `.env` file in your working directory:

```
READWISE_TOKEN=your_token_here
```

3. Verify your setup:

```bash
readwise auth
```

## Usage

### Documents (Reader API)

```bash
# List all documents
readwise list

# Filter by location
readwise list --location new
readwise list --location later
readwise list --location archive

# Filter by category
readwise list --category article
readwise list --category pdf
readwise list --category tweet
readwise list --category email

# Combine filters
readwise list --location new --category article

# Output as JSON
readwise list --json

# Save a new document
readwise save https://example.com/article
readwise save https://example.com/article --title "My Article" --tags "tech,ai"
readwise save https://example.com/article --location later

# Update a document
readwise update <document-id> --title "New Title"
readwise update <document-id> --location archive

# Delete a document
readwise delete <document-id> --force
```

### Books & Highlights (Readwise API)

```bash
# List books
readwise books
readwise books --category books
readwise books --size 10

# Get book details with highlights
readwise book <book-id>
readwise book <book-id> --highlights

# List highlights
readwise highlights
readwise highlights --book <book-id>
readwise highlights --size 50

# Export all highlights
readwise export
readwise export --after 2024-01-01

# Get daily review highlights
readwise daily
```

### Tags

```bash
# List all tags
readwise tags
readwise tags --json
```

### Authentication

```bash
# Verify token
readwise auth
```

## Options

All commands support these common options:

| Option | Description |
|--------|-------------|
| `--json` | Output results as JSON |
| `--help` | Show help for a command |

### List Options

| Option | Description |
|--------|-------------|
| `-l, --location <loc>` | Filter by location: `new`, `later`, `shortlist`, `archive`, `feed` |
| `-c, --category <cat>` | Filter by category: `article`, `book`, `tweet`, `pdf`, `email`, `youtube`, `podcast` |
| `--cursor <cursor>` | Pagination cursor for next page |

### Save Options

| Option | Description |
|--------|-------------|
| `-t, --title <title>` | Custom title |
| `-a, --author <author>` | Author name |
| `-s, --summary <summary>` | Document summary |
| `-l, --location <loc>` | Save location |
| `-c, --category <cat>` | Document category |
| `--tags <tags>` | Comma-separated tags |

## Examples

### Workflow: Save and organize articles

```bash
# Save an article for later
readwise save https://blog.example.com/interesting-post --location later --tags "reading-list"

# Check your reading list
readwise list --location later

# Move to archive when done
readwise update <id> --location archive
```

### Workflow: Export highlights for backup

```bash
# Export all highlights as JSON
readwise export --json > highlights-backup.json

# Export only recent highlights
readwise export --after 2024-01-01 --json > recent-highlights.json
```

### Workflow: Daily review

```bash
# Get today's review highlights
readwise daily

# Output as JSON for processing
readwise daily --json | jq '.[] | .text'
```

## API Reference

This CLI wraps two Readwise APIs:

- **Reader API (v3)**: Document management (`list`, `save`, `update`, `delete`)
- **Readwise API (v2)**: Highlights, books, and tags (`highlights`, `books`, `export`, `daily`, `tags`)

For full API documentation, see [readwise.io/api_deets](https://readwise.io/api_deets).

## Development

```bash
# Clone the repository
git clone https://github.com/anthropics/readwise-reader-cli.git
cd readwise-reader-cli

# Install dependencies
npm install

# Run in development mode
npm run dev -- list

# Run tests
npm test

# Build
npm run build
```

## Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

## License

[MIT](LICENSE)
