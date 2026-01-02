# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2024-01-02

### Added

- Initial release
- **Document commands** (Reader API v3):
  - `list` - List documents with filtering by location and category
  - `save` - Save URLs with metadata (title, author, tags, location)
  - `update` - Update document properties
  - `delete` - Delete documents
- **Highlight commands** (Readwise API v2):
  - `highlights` - List highlights with filtering
  - `export` - Export all highlights with pagination
  - `daily` - Get daily review highlights
- **Book commands**:
  - `books` - List books with filtering
  - `book` - Get book details with highlights
- **Utility commands**:
  - `tags` - List all tags
  - `auth` - Verify API token
- JSON output support for all commands (`--json` flag)
- Environment variable and `.env` file support for token configuration
