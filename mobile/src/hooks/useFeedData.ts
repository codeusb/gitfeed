import { useState, useEffect, useCallback, useRef } from 'react';
import { ArticleSummary, Category, Feed, MobileSettings } from '../types';
import { Storage } from '../storage';
import { MobileDataService } from '../services/dataService';
import { MobileSyncService } from '../services/syncService';

/**
 * 移动端订阅数据、本地阅读状态与 GitHub 同步逻辑 Hook。
 */
export function useFeedData(settings: MobileSettings) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [feeds, setFeeds] = useState<Feed[]>([]);
  const [articles, setArticles] = useState<ArticleSummary[]>([]);
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const [starredIds, setStarredIds] = useState<Set<string>>(new Set());
  const [refreshing, setRefreshing] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const syncTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fetchAbortRef = useRef<AbortController | null>(null);

  const triggerDebouncedSync = useCallback((currentSettings: MobileSettings) => {
    if (!currentSettings.githubToken || !currentSettings.githubRepo) return;
    if (syncTimeoutRef.current) {
      clearTimeout(syncTimeoutRef.current);
    }
    syncTimeoutRef.current = setTimeout(() => {
      MobileSyncService.syncWithGitHub(currentSettings).catch(() => {});
    }, 2500);
  }, []);

  const loadAllData = useCallback(async (currentSettings: MobileSettings) => {
    fetchAbortRef.current?.abort();
    const controller = new AbortController();
    fetchAbortRef.current = controller;

    setRefreshing(true);
    setLoadError(null);

    try {
      const [rIds, sIds] = await Promise.all([Storage.getReadIds(), Storage.getStarredIds()]);
      if (controller.signal.aborted) return;
      setReadIds(rIds);
      setStarredIds(sIds);

      const [feedsData, indexData] = await Promise.all([
        MobileDataService.fetchFeeds(currentSettings, controller.signal),
        MobileDataService.fetchIndex(currentSettings, controller.signal),
      ]);

      if (controller.signal.aborted) return;
      setCategories(feedsData.categories || []);
      setFeeds(feedsData.feeds || []);
      setArticles(indexData || []);

      if (currentSettings.githubToken && currentSettings.githubRepo) {
        MobileSyncService.syncWithGitHub(currentSettings)
          .then(async (res) => {
            if (!controller.signal.aborted && res.success) {
              const [latestReads, latestStars] = await Promise.all([
                Storage.getReadIds(),
                Storage.getStarredIds(),
              ]);
              if (!controller.signal.aborted) {
                setReadIds(latestReads);
                setStarredIds(latestStars);
              }
            }
          })
          .catch(() => {});
      }
    } catch (e: any) {
      if (!controller.signal.aborted) {
        console.warn('Error loading mobile feeds:', e);
        setLoadError(e?.message || '加载订阅数据失败');
      }
    } finally {
      if (!controller.signal.aborted) {
        setRefreshing(false);
      }
    }
  }, []);

  useEffect(() => {
    loadAllData(settings);
    return () => {
      fetchAbortRef.current?.abort();
    };
  }, [loadAllData, settings]);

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
        await Storage.markRead(articleId);
        setReadIds((prev) => new Set([...prev, articleId]));
        triggerDebouncedSync(settings);
      }
    },
    [settings, readIds, triggerDebouncedSync]
  );

  const toggleRead = useCallback(
    async (id: string) => {
      if (readIds.has(id)) {
        await Storage.markUnread(id);
        setReadIds((prev) => {
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
      } else {
        await Storage.markRead(id);
        setReadIds((prev) => new Set([...prev, id]));
      }
      triggerDebouncedSync(settings);
    },
    [settings, readIds, triggerDebouncedSync]
  );

  const toggleStar = useCallback(
    async (id: string) => {
      const isStarred = starredIds.has(id);
      await Storage.toggleStar(id, !isStarred);
      setStarredIds((prev) => {
        const next = new Set(prev);
        if (isStarred) {
          next.delete(id);
        } else {
          next.add(id);
        }
        return next;
      });
      triggerDebouncedSync(settings);
    },
    [settings, starredIds, triggerDebouncedSync]
  );

  return {
    categories,
    feeds,
    articles,
    readIds,
    starredIds,
    refreshing,
    loadError,
    loadAllData,
    markReadIfNeeded,
    toggleRead,
    toggleStar,
  };
}
