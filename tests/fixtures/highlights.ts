import type {
  Highlight,
  ListHighlightsResponse,
  ExportHighlightsResponse,
  DailyReviewHighlight
} from '../../src/types/index.js';

// Real data from Readwise API
export const mockHighlight: Highlight = {
  id: 970625356,
  text: "I containerize Claude Code in k8s.\n\nIt is tasked to monitor a namespace and in the unfortunate case of application errors, it is tasked to do a hotfix and document it. It succeeds.\n\nBasically a 24/7 on-call engineer.",
  note: '',
  location: null,
  location_type: 'none',
  highlighted_at: null,
  url: 'https://twitter.com/kuberdenis/status/2004934631616086417',
  color: '',
  updated: '2025-12-28T07:04:58.893269Z',
  book_id: 57135501,
  tags: []
};

export const mockHighlight2: Highlight = {
  id: 970431212,
  text: "I've never felt this much behind as a programmer. The profession is being dramatically refactored as the bits contributed by the programmer are increasingly sparse and between.",
  note: '',
  location: null,
  location_type: 'none',
  highlighted_at: null,
  url: 'https://twitter.com/karpathy/status/2004607146781278521',
  color: '',
  updated: '2025-12-27T18:07:47.826888Z',
  book_id: 56297259,
  tags: []
};

export const mockHighlight3: Highlight = {
  id: 970375460,
  text: '最近 Claude Skills 越来越火，大家都在聊怎么用它提升效率。\n\n我自己用 Claude Code 很久了，之前最烦的就是面对一大堆 Skills，不知道哪个靠谱、哪个真正能解决问题。',
  note: '',
  location: null,
  location_type: 'none',
  highlighted_at: null,
  url: 'https://twitter.com/iamzhihui/status/2004854569462100176',
  color: '',
  updated: '2025-12-27T15:04:38.872830Z',
  book_id: 56209828,
  tags: []
};

export const mockHighlight4: Highlight = {
  id: 969919420,
  text: '管理为什么累？\n因为leader既在当司机、又在当导航、还要下车修路。\n久而久之，团队变成了乘客，leader 变成了全职代驾。',
  note: '',
  location: null,
  location_type: 'none',
  highlighted_at: null,
  url: 'https://twitter.com/frxiaobei/status/2004098005209960854',
  color: '',
  updated: '2025-12-26T05:04:19.239840Z',
  book_id: 51789903,
  tags: []
};

export const mockListHighlightsResponse: ListHighlightsResponse = {
  count: 4,
  next: 'https://readwise.io/api/v2/highlights/?page=2',
  previous: null,
  results: [mockHighlight, mockHighlight2, mockHighlight3, mockHighlight4]
};

export const mockListHighlightsResponseEmpty: ListHighlightsResponse = {
  count: 0,
  next: null,
  previous: null,
  results: []
};

export const mockExportHighlightsResponse: ExportHighlightsResponse = {
  count: 1,
  nextPageCursor: null,
  results: [
    {
      id: 57007627,
      title: '台灣AI大未來：解析最新的AI趨勢、台灣情勢、企業布局與個人發展',
      author: '簡立峰（Chien Lee-feng）, 蕭玉品',
      category: 'books',
      source: 'kobo',
      num_highlights: 19,
      last_highlight_at: '2025-12-12T15:23:10.204888Z',
      updated: '2026-01-02T05:40:26.822503Z',
      cover_image_url: 'https://cdn.kobo.com/book-images/1bb7b37e-b326-469b-aaf4-74eedd2d1c8f/ai-ai-18.jpg',
      highlights_url: 'https://readwise.io/bookreview/57007627',
      source_url: 'https://www.kobo.com/ebook/ai-ai-18',
      asin: null,
      tags: [],
      document_note: '',
      highlights: [mockHighlight, mockHighlight2]
    }
  ]
};

export const mockDailyReviewHighlights: DailyReviewHighlight[] = [
  {
    id: 970625356,
    text: "I containerize Claude Code in k8s. It is tasked to monitor a namespace and do hotfixes.",
    note: null,
    title: 'Twitter Thread',
    author: '@kuberdenis',
    url: 'https://readwise.io/bookreview/57135501',
    source_url: 'https://twitter.com/kuberdenis/status/2004934631616086417',
    image_url: null,
    highlighted_at: '2025-12-28T07:04:58.893269Z'
  },
  {
    id: 970431212,
    text: "I've never felt this much behind as a programmer.",
    note: null,
    title: 'Andrej Karpathy Tweet',
    author: '@karpathy',
    url: 'https://readwise.io/bookreview/56297259',
    source_url: 'https://twitter.com/karpathy/status/2004607146781278521',
    image_url: null,
    highlighted_at: '2025-12-27T18:07:47.826888Z'
  }
];
