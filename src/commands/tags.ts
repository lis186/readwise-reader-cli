import type { ReadwiseApiClient } from '../api-client.js';

export interface TagsCommandOptions {
  json?: boolean;
}

export async function listTags(
  client: ReadwiseApiClient,
  options: TagsCommandOptions = {}
): Promise<string> {
  const response = await client.listTags();

  if (options.json) {
    return JSON.stringify(response.results, null, 2);
  }

  if (response.results.length === 0) {
    return 'No tags found.';
  }

  const tagList = response.results.map((tag) => `  - ${tag.name}`).join('\n');
  return `Tags (${response.count}):\n${tagList}`;
}
