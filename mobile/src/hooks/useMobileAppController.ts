import { useState, useEffect, useMemo, useCallback } from 'react';
import { ArticleSummary, FilterMode, MobileSettings } from '../types';
import { Storage, DEFAULT_SETTINGS } from '../storage';
import { UpdateService } from '../services/updateService';
import { useFeedData } from './useFeedData';
import {
  filterBySelection,
  filterByModeAndQuery,
  computeFeedUnreadCounts,
} from '../../../shared/utils/articleFilter';

/**
 * 移动端根应用设置加载与持久化 Hook。
 */
export function useMobileSettings() {
  const [settings, setSettings] = useState<MobileSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    Storage.getSettings().then((s) => {
      setSettings(s);
    });
  }, []);

  const updateSettings = useCallback((newSettings: MobileSettings) => {
    setSettings(newSettings);
    Storage.saveSettings(newSettings);
  }, []);

  return { settings, updateSettings };
}

/**
 * 移动端主界面状态编排 Hook：管理筛选、搜索、分类/订阅源切换与弹窗状态。
 */
export function useMobileAppController(settings: MobileSettings) {
  const feedData = useFeedData(settings);

  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedFeed, setSelectedFeed] = useState<string | null>(null);

  const [readingArticle, setReadingArticle] = useState<ArticleSummary | null>(null);
  const [settingsVisible, setSettingsVisible] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);

  useEffect(() => {
    UpdateService.checkForUpdates(settings.githubRepo, true);
  }, [settings.githubRepo]);

  const handleSelectArticle = useCallback(
    (art: ArticleSummary) => {
      setReadingArticle(art);
      feedData.markReadIfNeeded(art.id);
    },
    [feedData.markReadIfNeeded]
  );

  const filteredArticles = useMemo(() => {
    const scoped = filterBySelection(
      feedData.articles,
      selectedFeed
        ? { type: 'feed', id: selectedFeed }
        : selectedCategory
        ? { type: 'category', id: selectedCategory }
        : { type: 'all' },
      feedData.readIds,
      feedData.starredIds
    );
    return filterByModeAndQuery(
      scoped,
      filterMode,
      searchQuery,
      feedData.readIds,
      feedData.starredIds
    );
  }, [
    feedData.articles,
    selectedCategory,
    selectedFeed,
    filterMode,
    feedData.readIds,
    feedData.starredIds,
    searchQuery,
  ]);

  const feedUnreadCounts = useMemo(
    () => computeFeedUnreadCounts(feedData.articles, feedData.readIds),
    [feedData.articles, feedData.readIds]
  );

  const currentViewTitle = useMemo(() => {
    if (selectedFeed) {
      return feedData.feeds.find((f) => f.id === selectedFeed)?.title || '订阅源';
    }
    if (selectedCategory) {
      return feedData.categories.find((c) => c.id === selectedCategory)?.name || '分类';
    }
    return '全部订阅';
  }, [selectedFeed, selectedCategory, feedData.feeds, feedData.categories]);

  return {
    ...feedData,
    filterMode,
    setFilterMode,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedFeed,
    setSelectedFeed,
    readingArticle,
    setReadingArticle,
    settingsVisible,
    setSettingsVisible,
    drawerVisible,
    setDrawerVisible,
    handleSelectArticle,
    filteredArticles,
    feedUnreadCounts,
    currentViewTitle,
  };
}
