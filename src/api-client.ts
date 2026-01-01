import type {
  ListDocumentsParams,
  ListDocumentsResponse,
  SaveDocumentParams,
  SaveDocumentResponse,
  UpdateDocumentParams,
  Document,
  ListTagsResponse,
} from './types.js';

const API_BASE_URL = 'https://readwise.io/api/v3';
const AUTH_URL = 'https://readwise.io/api/v2/auth/';

export class ReadwiseApiClient {
  private token: string;

  constructor(token: string) {
    if (!token) {
      throw new Error('Readwise API token is required');
    }
    this.token = token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers: HeadersInit = {
      'Authorization': `Token ${this.token}`,
      'Content-Type': 'application/json',
      ...options.headers,
    };

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      if (response.status === 429) {
        const retryAfter = response.headers.get('Retry-After');
        throw new Error(`Rate limited. Retry after ${retryAfter} seconds.`);
      }
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    // Handle 204 No Content
    if (response.status === 204) {
      return undefined as T;
    }

    return response.json();
  }

  async listDocuments(params: ListDocumentsParams = {}): Promise<ListDocumentsResponse> {
    const searchParams = new URLSearchParams();

    if (params.id) searchParams.set('id', params.id);
    if (params.updatedAfter) searchParams.set('updatedAfter', params.updatedAfter);
    if (params.location) searchParams.set('location', params.location);
    if (params.category) searchParams.set('category', params.category);
    if (params.pageCursor) searchParams.set('pageCursor', params.pageCursor);
    if (params.withHtmlContent) searchParams.set('withHtmlContent', 'true');

    const query = searchParams.toString();
    const endpoint = `/list/${query ? `?${query}` : ''}`;

    return this.request<ListDocumentsResponse>(endpoint);
  }

  async saveDocument(params: SaveDocumentParams): Promise<SaveDocumentResponse> {
    return this.request<SaveDocumentResponse>('/save/', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  async updateDocument(id: string, params: UpdateDocumentParams): Promise<Document> {
    return this.request<Document>(`/update/${id}/`, {
      method: 'PATCH',
      body: JSON.stringify(params),
    });
  }

  async deleteDocument(id: string): Promise<void> {
    await this.request<void>(`/delete/${id}/`, {
      method: 'DELETE',
    });
  }

  async listTags(pageCursor?: string): Promise<ListTagsResponse> {
    const query = pageCursor ? `?pageCursor=${pageCursor}` : '';
    return this.request<ListTagsResponse>(`/tags/${query}`);
  }

  async verifyAuth(): Promise<boolean> {
    const response = await fetch(AUTH_URL, {
      headers: {
        'Authorization': `Token ${this.token}`,
      },
    });

    if (response.status === 204) {
      return true;
    }

    if (response.status === 401) {
      return false;
    }

    throw new Error(`Auth check failed: ${response.status} ${response.statusText}`);
  }
}
