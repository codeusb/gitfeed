import AsyncStorage from '@react-native-async-storage/async-storage';
import { ArticleSummary, ArticleDetail, Category, Feed, MobileSettings } from '../types';
import { Storage } from '../storage';
import {
  normalizeDataSourceUrl,
  fetchFeedIndex,
  fetchFeedCatalog,
  fetchArticleDetailJson,
} from '../../../shared/services/feedDataClient';

const KEY_CACHED_INDEX = '@gitfeed_cached_index';
const KEY_CACHED_FEEDS = '@gitfeed_cached_feeds';
const DEFAULT_MOBILE_DATA_URL = 'https://codeusb.github.io/gitfeed/data';

export class MobileDataService {
  private static getBaseUrl(settings: MobileSettings): string {
    return normalizeDataSourceUrl(settings.dataSourceUrl, DEFAULT_MOBILE_DATA_URL);
  }

  static async fetchIndex(settings: MobileSettings, signal?: AbortSignal): Promise<ArticleSummary[]> {
    const baseUrl = this.getBaseUrl(settings);
    try {
      const data = await fetchFeedIndex(baseUrl, signal);
      await AsyncStorage.setItem(KEY_CACHED_INDEX, JSON.stringify(data));
      return data;
    } catch (e) {
      const cached = await AsyncStorage.getItem(KEY_CACHED_INDEX);
      if (cached) return JSON.parse(cached);
      throw e;
    }
  }

  static async fetchFeeds(
    settings: MobileSettings,
    signal?: AbortSignal
  ): Promise<{ categories: Category[]; feeds: Feed[] }> {
    const baseUrl = this.getBaseUrl(settings);
    try {
      const data = await fetchFeedCatalog(baseUrl, signal);
      await AsyncStorage.setItem(KEY_CACHED_FEEDS, JSON.stringify(data));
      return data;
    } catch (e) {
      const cached = await AsyncStorage.getItem(KEY_CACHED_FEEDS);
      if (cached) return JSON.parse(cached);
      return { categories: [], feeds: [] };
    }
  }

  static async fetchArticleDetail(
    id: string,
    settings: MobileSettings,
    signal?: AbortSignal
  ): Promise<ArticleDetail> {
    const cached = await Storage.getCachedArticle(id);
    if (cached) return cached;

    const data = await fetchArticleDetailJson(this.getBaseUrl(settings), id, signal);
    await Storage.cacheArticle(data);
    return data;
  }
}
