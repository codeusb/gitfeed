import { useState, useEffect, useCallback, useRef } from 'react';
import { ArticleSummary, Category, Feed, FeedStats, UserSettings, ViewSelection } from '../types';
import { DataService } from '../services/dataService';
import { SyncService } from '../services/syncService';
import {
  getLocalReadIds,
  getLocalStarredIds,
  markArticleRead,
  markArticleUnread,
  markMultipleArticlesRead,
  toggleArticleStarred,
} from '../db';

/**
 * 订阅数据、本地阅读状态与 GitHub 同步逻辑 Hook。
 */
export function useFeedData(settings: UserSettings, settingsLoaded: boolean) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [feeds, setFeeds] = useState<Feed[]>([]);
  const [articles, setArticles] = useState<ArticleSummary[]>([]);
  const [stats, setStats] = useState<FeedStats | null>(null);
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const [starredIds, setStarredIds] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const syncTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fetchAbortRef = useRef<AbortController | null>(null);

  const triggerDebouncedSync = useCallback((currentSettings: UserSettings) => {
    if (!currentSettings.githubToken || !currentSettings.githubRepo) return;
    if (syncTimeoutRef.current) {
      clearTimeout(syncTimeoutRef.current);
    }
    syncTimeoutRef.current = setTimeout(() => {
      SyncService.syncWithGitHub(currentSettings).catch(() => {});
    }, 4000);
  }, []);

  const refreshSyncState = useCallback(async () => {
    const [updatedR, updatedS] = await Promise.all([getLocalReadIds(), getLocalStarredIds()]);
    setReadIds(updatedR);
    setStarredIds(updatedS);
  }, []);

  const refreshAllData = useCallback(
    async (currentSettings: UserSettings) => {
      fetchAbortRef.current?.abort();
      const controller = new AbortController();
      fetchAbortRef.current = controller;

      setIsRefreshing(true);
      setLoadError(null);

      try {
        const [rIds, sIds] = await Promise.all([getLocalReadIds(), getLocalStarredIds()]);
        if (controller.signal.aborted) return;
        setReadIds(rIds);
        setStarredIds(sIds);

        const [feedsData, indexData, statsData] = await Promise.all([
          DataService.fetchFeeds(currentSettings, controller.signal),
          DataService.fetchIndex(currentSettings, controller.signal),
          DataService.fetchStats(currentSettings, controller.signal),
        ]);

        if (controller.signal.aborted) return;
        setCategories(feedsData.categories || []);
        setFeeds(feedsData.feeds || []);
        setArticles(indexData || []);
        setStats(statsData);

        if (currentSettings.githubToken && currentSettings.githubRepo) {
          SyncService.syncWithGitHub(currentSettings).then(async (res) => {
            if (!controller.signal.aborted && res.success && res.newReadCount > 0) {
              await refreshSyncState();
            }
          });
        }
      } catch (e: any) {
        if (!controller.signal.aborted) {
          console.error('Failed to load data:', e);
          setLoadError(e?.message || '加载订阅数据失败，请检查网络或数据源配置');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
          setIsRefreshing(false);
        }
      }
    },
    [refreshSyncState]
  );

  useEffect(() => {
    if (!settingsLoaded) return;
    refreshAllData(settings);
    return () => {
      fetchAbortRef.current?.abort();
    };
  }, [
    settingsLoaded,
    refreshAllData,
    settings.dataSourceUrl,
    settings.githubToken,
    settings.githubRepo,
  ]);

  useEffect(() => {
    return () => {
      if (syncTimeoutRef.current) {
        clearTimeout(syncTimeoutRef.current);
      }
    };
  }, []);

  const markReadIfNeeded = useCallback(
    async (articleId: string) => {
      if (settings.autoMarkReadOnOpen && !readIds.has(articleId)) {
        await markArticleRead(articleId);
        setReadIds((prev) => new Set([...prev, articleId]));
        triggerDebouncedSync(settings);
      }
    },
    [settings, readIds, triggerDebouncedSync]
  );

  const toggleRead = useCallback(
    async (articleId: string) => {
      const isCurrentlyRead = readIds.has(articleId);
      if (isCurrentlyRead) {
        await markArticleUnread(articleId);
        setReadIds((prev) => {
          const next = new Set(prev);
          next.delete(articleId);
          return next;
        });
      } else {
        await markArticleRead(articleId);
        setReadIds((prev) => new Set([...prev, articleId]));
      }
      triggerDebouncedSync(settings);
    },
    [settings, readIds, triggerDebouncedSync]
  );

  const toggleStar = useCallback(
    async (articleId: string) => {
      const isCurrentlyStarred = starredIds.has(articleId);
      await toggleArticleStarred(articleId, !isCurrentlyStarred);
      setStarredIds((prev) => {
        const next = new Set(prev);
        if (isCurrentlyStarred) {
          next.delete(articleId);
        } else {
          next.add(articleId);
        }
        return next;
      });
      triggerDebouncedSync(settings);
    },
    [settings, starredIds, triggerDebouncedSync]
  );

  const markCurrentViewRead = useCallback(
    async (currentSelection: ViewSelection) => {
      const targetArticles = articles.filter((art) => {
        if (currentSelection.type === 'unread') return !readIds.has(art.id);
        if (currentSelection.type === 'starred') return starredIds.has(art.id);
        if (currentSelection.type === 'category') return art.category === currentSelection.id;
        if (currentSelection.type === 'feed') return art.feedId === currentSelection.id;
        return true;
      });

      const unreadTargetIds = targetArticles.map((a) => a.id).filter((id) => !readIds.has(id));
      if (unreadTargetIds.length === 0) return;

      await markMultipleArticlesRead(unreadTargetIds);
      setReadIds((prev) => new Set([...prev, ...unreadTargetIds]));
      triggerDebouncedSync(settings);
    },
    [settings, articles, readIds, starredIds, triggerDebouncedSync]
  );

  return {
    categories,
    feeds,
    articles,
    stats,
    readIds,
    starredIds,
    isLoading,
    isRefreshing,
    loadError,
    refreshAllData,
    refreshSyncState,
    markReadIfNeeded,
    toggleRead,
    toggleStar,
    markCurrentViewRead,
  };
}
