import { ArticleSummary, ArticleDetail, Feed, Category, FeedStats, UserSettings } from '../types';
import { getCachedArticle, cacheArticle } from '../db';
import {
  normalizeDataSourceUrl,
  fetchFeedIndex,
  fetchFeedCatalog,
  fetchFeedStats,
  fetchArticleDetailJson,
} from '../../../shared/services/feedDataClient';

export class DataService {
  private static getBaseUrl(settings: UserSettings): string {
    return normalizeDataSourceUrl(settings.dataSourceUrl, './data');
  }

  static async fetchIndex(settings: UserSettings, signal?: AbortSignal): Promise<ArticleSummary[]> {
    return fetchFeedIndex(this.getBaseUrl(settings), signal);
  }

  static async fetchFeeds(
    settings: UserSettings,
    signal?: AbortSignal
  ): Promise<{ categories: Category[]; feeds: Feed[] }> {
    return fetchFeedCatalog(this.getBaseUrl(settings), signal);
  }

  static async fetchStats(settings: UserSettings, signal?: AbortSignal): Promise<FeedStats | null> {
    return fetchFeedStats(this.getBaseUrl(settings), signal);
  }

  static async fetchArticleDetail(
    id: string,
    settings: UserSettings,
    signal?: AbortSignal
  ): Promise<ArticleDetail> {
    const cached = await getCachedArticle(id);
    if (cached && cached.content) {
      return cached;
    }

    const data = await fetchArticleDetailJson(this.getBaseUrl(settings), id, signal);
    await cacheArticle(data);
    return data;
  }
}
