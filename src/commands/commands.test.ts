import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { Command } from 'commander';

// Mock the client module
vi.mock('../api/client.js', () => ({
  createClient: vi.fn()
}));

import { createClient } from '../api/client.js';
import { listCommand } from './list.js';
import { saveCommand } from './save.js';
import { authCommand } from './auth.js';
import { tagsCommand } from './tags.js';
import {
  mockDocument,
  mockListDocumentsResponse,
  mockSaveDocumentResponse
} from '../../tests/fixtures/documents.js';
import { mockReaderTags } from '../../tests/fixtures/tags.js';

const mockClient = {
  validateToken: vi.fn(),
  listDocuments: vi.fn(),
  saveDocument: vi.fn(),
  updateDocument: vi.fn(),
  deleteDocument: vi.fn(),
  listHighlights: vi.fn(),
  exportHighlights: vi.fn(),
  createHighlight: vi.fn(),
  getDailyReview: vi.fn(),
  listBooks: vi.fn(),
  getBook: vi.fn(),
  listTags: vi.fn()
};

describe('CLI Commands', () => {
  let consoleLogSpy: ReturnType<typeof vi.spyOn>;
  let consoleErrorSpy: ReturnType<typeof vi.spyOn>;
  let processExitSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    vi.clearAllMocks();
    (createClient as ReturnType<typeof vi.fn>).mockReturnValue(mockClient);
    consoleLogSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    processExitSpy = vi.spyOn(process, 'exit').mockImplementation(() => undefined as never);
  });

  afterEach(() => {
    consoleLogSpy.mockRestore();
    consoleErrorSpy.mockRestore();
    processExitSpy.mockRestore();
  });

  describe('auth command', () => {
    it('should show success for valid token', async () => {
      mockClient.validateToken.mockResolvedValue(true);

      const program = new Command();
      program.addCommand(authCommand);
      await program.parseAsync(['node', 'test', 'auth']);

      expect(mockClient.validateToken).toHaveBeenCalled();
      expect(consoleLogSpy).toHaveBeenCalledWith(
        expect.stringContaining('Token is valid')
      );
    });

    it('should show error for invalid token', async () => {
      mockClient.validateToken.mockResolvedValue(false);

      const program = new Command();
      program.addCommand(authCommand);
      await program.parseAsync(['node', 'test', 'auth']);

      expect(consoleErrorSpy).toHaveBeenCalledWith(
        expect.stringContaining('Token is invalid')
      );
      expect(processExitSpy).toHaveBeenCalledWith(1);
    });
  });

  describe('list command', () => {
    it('should list documents', async () => {
      mockClient.listDocuments.mockResolvedValue(mockListDocumentsResponse);

      const program = new Command();
      program.addCommand(listCommand);
      await program.parseAsync(['node', 'test', 'list']);

      expect(mockClient.listDocuments).toHaveBeenCalled();
      expect(consoleLogSpy).toHaveBeenCalled();
    });

    it('should filter by location', async () => {
      mockClient.listDocuments.mockResolvedValue({
        ...mockListDocumentsResponse,
        results: [mockDocument]
      });

      const program = new Command();
      program.addCommand(listCommand);
      await program.parseAsync(['node', 'test', 'list', '--location', 'new']);

      expect(mockClient.listDocuments).toHaveBeenCalledWith(
        expect.objectContaining({ location: 'new' })
      );
    });

    it('should filter by category', async () => {
      mockClient.listDocuments.mockResolvedValue(mockListDocumentsResponse);

      const program = new Command();
      program.addCommand(listCommand);
      await program.parseAsync(['node', 'test', 'list', '--category', 'article']);

      expect(mockClient.listDocuments).toHaveBeenCalledWith(
        expect.objectContaining({ category: 'article' })
      );
    });

    it('should output JSON when --json flag is used', async () => {
      mockClient.listDocuments.mockResolvedValue(mockListDocumentsResponse);

      const program = new Command();
      program.addCommand(listCommand);
      await program.parseAsync(['node', 'test', 'list', '--json']);

      expect(consoleLogSpy).toHaveBeenCalledWith(
        expect.stringContaining('"id"')
      );
    });
  });

  describe('save command', () => {
    it('should save a document', async () => {
      mockClient.saveDocument.mockResolvedValue(mockSaveDocumentResponse);

      const program = new Command();
      program.addCommand(saveCommand);
      await program.parseAsync(['node', 'test', 'save', 'https://example.com/article']);

      expect(mockClient.saveDocument).toHaveBeenCalledWith(
        expect.objectContaining({ url: 'https://example.com/article' })
      );
      expect(consoleLogSpy).toHaveBeenCalledWith(
        expect.stringContaining('saved successfully')
      );
    });

    it('should save with metadata options', async () => {
      mockClient.saveDocument.mockResolvedValue(mockSaveDocumentResponse);

      const program = new Command();
      program.addCommand(saveCommand);
      await program.parseAsync([
        'node',
        'test',
        'save',
        'https://example.com/article',
        '--title',
        'My Title',
        '--tags',
        'tag1,tag2'
      ]);

      expect(mockClient.saveDocument).toHaveBeenCalledWith(
        expect.objectContaining({
          url: 'https://example.com/article',
          title: 'My Title',
          tags: ['tag1', 'tag2']
        })
      );
    });
  });

  describe('tags command', () => {
    it('should list tags', async () => {
      mockClient.listTags.mockResolvedValue(mockReaderTags);

      const program = new Command();
      program.addCommand(tagsCommand);
      await program.parseAsync(['node', 'test', 'tags']);

      expect(mockClient.listTags).toHaveBeenCalled();
      expect(consoleLogSpy).toHaveBeenCalledWith(
        expect.stringContaining('blue')
      );
    });

    it('should output JSON when --json flag is used', async () => {
      mockClient.listTags.mockResolvedValue(mockReaderTags);

      const program = new Command();
      program.addCommand(tagsCommand);
      await program.parseAsync(['node', 'test', 'tags', '--json']);

      expect(consoleLogSpy).toHaveBeenCalledWith(
        expect.stringContaining('"name"')
      );
    });
  });

  describe('error handling', () => {
    it('should handle API errors gracefully', async () => {
      mockClient.listDocuments.mockRejectedValue(new Error('API Error'));

      const program = new Command();
      program.addCommand(listCommand);
      await program.parseAsync(['node', 'test', 'list']);

      expect(consoleErrorSpy).toHaveBeenCalledWith(
        expect.stringContaining('API Error')
      );
      expect(processExitSpy).toHaveBeenCalledWith(1);
    });
  });
});
