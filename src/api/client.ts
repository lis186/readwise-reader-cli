import type {
  ReadwiseClientConfig,
  ListDocumentsParams,
  ListDocumentsResponse,
  SaveDocumentParams,
  UpdateDocumentParams,
  Document,
  ListHighlightsParams,
  ListHighlightsResponse,
  ExportHighlightsParams,
  ExportHighlightsResponse,
  CreateHighlightParams,
  DailyReviewHighlight,
  ListBooksParams,
  ListBooksResponse,
  Book,
  ReaderTag
} from '../types/index.js';

interface ApiErrorResponse {
  detail?: string;
  error?: string;
  message?: string;
}

export class ReadwiseClient {
  readonly baseUrl: string;
  private readonly token: string;

  constructor(config: ReadwiseClientConfig) {
    this.token = config.token;
    this.baseUrl = config.baseUrl ?? 'https://readwise.io/api/v2';
  }

  private get headers(): Record<string, string> {
    return {
      Authorization: `Token ${this.token}`,
      'Content-Type': 'application/json'
    };
  }

  private buildUrl(path: string, params?: Record<string, unknown>): string {
    const url = new URL(path, this.baseUrl.replace('/api/v2', ''));
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }
    return url.toString();
  }

  private async request<T>(
    path: string,
    options: RequestInit = {},
    params?: Record<string, unknown>
  ): Promise<T> {
    const url = this.buildUrl(path, params);
    const response = await fetch(url, {
      ...options,
      headers: {
        ...this.headers,
        ...options.headers
      }
    });

    if (!response.ok) {
      let errorMessage = `HTTP ${response.status}`;
      try {
        const errorData = (await response.json()) as ApiErrorResponse;
        errorMessage = errorData.detail || errorData.error || errorData.message || errorMessage;
      } catch {
        // ignore json parse errors
      }
      throw new Error(errorMessage);
    }

    // Handle 204 No Content
    if (response.status === 204) {
      return undefined as unknown as T;
    }

    return (await response.json()) as T;
  }

  // ============ Auth ============

  async validateToken(): Promise<boolean> {
    try {
      const response = await fetch(this.buildUrl('/api/v2/auth/'), {
        method: 'GET',
        headers: this.headers
      });
      return response.status === 204;
    } catch {
      return false;
    }
  }

  // ============ Documents (Reader API v3) ============

  async listDocuments(params?: ListDocumentsParams): Promise<ListDocumentsResponse> {
    return this.request<ListDocumentsResponse>(
      '/api/v3/list/',
      { method: 'GET' },
      params as Record<string, unknown> | undefined
    );
  }

  async saveDocument(params: SaveDocumentParams): Promise<Document> {
    return this.request<Document>('/api/v3/save/', {
      method: 'POST',
      body: JSON.stringify(params)
    });
  }

  async updateDocument(params: UpdateDocumentParams): Promise<Document> {
    const { id, ...updateData } = params;
    return this.request<Document>(`/api/v3/update/${id}/`, {
      method: 'PATCH',
      body: JSON.stringify(updateData)
    });
  }

  async deleteDocument(id: string): Promise<void> {
    await this.request<void>(`/api/v3/delete/${id}/`, {
      method: 'DELETE'
    });
  }

  // ============ Highlights (Readwise API v2) ============

  async listHighlights(params?: ListHighlightsParams): Promise<ListHighlightsResponse> {
    return this.request<ListHighlightsResponse>(
      '/api/v2/highlights/',
      { method: 'GET' },
      params as Record<string, unknown> | undefined
    );
  }

  async exportHighlights(params?: ExportHighlightsParams): Promise<ExportHighlightsResponse> {
    return this.request<ExportHighlightsResponse>(
      '/api/v2/export/',
      { method: 'GET' },
      params as Record<string, unknown> | undefined
    );
  }

  async createHighlight(
    params: CreateHighlightParams
  ): Promise<{ modified_highlights: { id: number }[] }> {
    return this.request<{ modified_highlights: { id: number }[] }>('/api/v2/highlights/', {
      method: 'POST',
      body: JSON.stringify({ highlights: [params] })
    });
  }

  async getDailyReview(): Promise<DailyReviewHighlight[]> {
    const response = await this.request<{ highlights: DailyReviewHighlight[] }>(
      '/api/v2/review/',
      { method: 'GET' }
    );
    return response.highlights;
  }

  // ============ Books (Readwise API v2) ============

  async listBooks(params?: ListBooksParams): Promise<ListBooksResponse> {
    return this.request<ListBooksResponse>(
      '/api/v2/books/',
      { method: 'GET' },
      params as Record<string, unknown> | undefined
    );
  }

  async getBook(id: number): Promise<Book> {
    return this.request<Book>(`/api/v2/books/${id}/`, { method: 'GET' });
  }

  // ============ Tags ============

  async listTags(): Promise<ReaderTag[]> {
    return this.request<ReaderTag[]>('/api/v2/tags/', { method: 'GET' });
  }
}

export function createClient(token?: string): ReadwiseClient {
  const envToken = token ?? process.env.READWISE_TOKEN;
  if (!envToken) {
    throw new Error('READWISE_TOKEN environment variable is required');
  }
  return new ReadwiseClient({ token: envToken });
}
