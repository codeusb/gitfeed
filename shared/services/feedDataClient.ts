import { ArticleDetail, ArticleSummary, Category, Feed, FeedStats } from '../types';
import { requestJson } from '../utils/httpClient';

/**
 * 规范化数据源根路径。
 */
export function normalizeDataSourceUrl(rawUrl: string | undefined, fallbackBaseUrl: string): string {
  const url = (rawUrl || '').trim();
  if (!url) {
    return fallbackBaseUrl;
  }
  return url.replace(/\/+$/, '');
}

export async function fetchFeedIndex(
  baseUrl: string,
  signal?: AbortSignal
): Promise<ArticleSummary[]> {
  return requestJson<ArticleSummary[]>(`${baseUrl}/index.json?_t=${Date.now()}`, { signal });
}

export async function fetchFeedCatalog(
  baseUrl: string,
  signal?: AbortSignal
): Promise<{ categories: Category[]; feeds: Feed[] }> {
  return requestJson<{ categories: Category[]; feeds: Feed[] }>(
    `${baseUrl}/feeds.json?_t=${Date.now()}`,
    { signal }
  );
}

export async function fetchFeedStats(
  baseUrl: string,
  signal?: AbortSignal
): Promise<FeedStats | null> {
  try {
    return await requestJson<FeedStats>(`${baseUrl}/stats.json?_t=${Date.now()}`, { signal });
  } catch {
    return null;
  }
}

export async function fetchArticleDetailJson(
  baseUrl: string,
  id: string,
  signal?: AbortSignal
): Promise<ArticleDetail> {
  return requestJson<ArticleDetail>(`${baseUrl}/articles/${id}.json`, { signal });
}
