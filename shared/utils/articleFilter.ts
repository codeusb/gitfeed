import { ArticleSummary, FilterMode, ViewSelection } from '../types';

/**
 * 根据视图范围筛选文章（全部、未读、星标、分类或订阅源）。
 */
export function filterBySelection(
  articles: ArticleSummary[],
  selection: ViewSelection,
  readIds: Set<string>,
  starredIds: Set<string>
): ArticleSummary[] {
  return articles.filter((art) => {
    if (selection.type === 'unread') return !readIds.has(art.id);
    if (selection.type === 'starred') return starredIds.has(art.id);
    if (selection.type === 'category') return art.category === selection.id;
    if (selection.type === 'feed') return art.feedId === selection.id;
    return true;
  });
}

/**
 * 根据过滤模式和搜索关键字过滤文章列表。
 */
export function filterByModeAndQuery(
  articles: ArticleSummary[],
  filterMode: FilterMode,
  searchQuery: string,
  readIds: Set<string>,
  starredIds: Set<string>
): ArticleSummary[] {
  const trimmed = searchQuery.trim().toLowerCase();
  return articles.filter((art) => {
    if (filterMode === 'unread' && readIds.has(art.id)) return false;
    if (filterMode === 'starred' && !starredIds.has(art.id)) return false;

    if (trimmed) {
      const titleMatch = art.title.toLowerCase().includes(trimmed);
      const snippetMatch = art.snippet.toLowerCase().includes(trimmed);
      const authorMatch = art.author?.toLowerCase().includes(trimmed);
      return titleMatch || snippetMatch || authorMatch;
    }
    return true;
  });
}

/**
 * 计算各订阅源的未读文章数量映射。
 */
export function computeFeedUnreadCounts(
  articles: ArticleSummary[],
  readIds: Set<string>
): Record<string, number> {
  const map: Record<string, number> = {};
  for (const art of articles) {
    if (!readIds.has(art.id)) {
      map[art.feedId] = (map[art.feedId] || 0) + 1;
    }
  }
  return map;
}
