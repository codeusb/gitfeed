import { useState, useEffect, useMemo, useCallback } from 'react';
import { ArticleSummary, UserSettings, ViewSelection } from '../types';
import { loadSettings, saveSettings } from '../db';
import { useTheme } from './useTheme';
import { useFeedData } from './useFeedData';
import { filterBySelection, computeFeedUnreadCounts } from '../../../shared/utils/articleFilter';

const INITIAL_SETTINGS: UserSettings = {
  dataSourceUrl: '',
  githubToken: '',
  githubRepo: '',
  theme: 'dark',
  palette: 'orange',
  fontFamily: 'sans',
  fontSize: 'md',
  autoMarkReadOnOpen: true,
};

/**
 * Web 端应用级状态编排 Hook：管理设置、主题、视图筛选、键盘快捷键与阅读导航。
 */
export function useWebAppController() {
  const [settings, setSettings] = useState<UserSettings>(INITIAL_SETTINGS);
  const [settingsLoaded, setSettingsLoaded] = useState(false);

  const [currentSelection, setCurrentSelection] = useState<ViewSelection>({
    type: 'all',
    title: '全部文章',
  });
  const [selectedArticle, setSelectedArticle] = useState<ArticleSummary | null>(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [feedManagerModalOpen, setFeedManagerModalOpen] = useState(false);
  const [isImmersive, setIsImmersive] = useState(false);
  const [mobileView, setMobileView] = useState<'list' | 'reader'>('list');

  const { applyTheme } = useTheme();
  const feedData = useFeedData(settings, settingsLoaded);

  useEffect(() => {
    loadSettings().then((s) => {
      setSettings(s);
      applyTheme(s.theme, s.palette);
      setSettingsLoaded(true);
    });
  }, [applyTheme]);

  const updateSettings = useCallback(
    (newSettings: UserSettings) => {
      setSettings(newSettings);
      saveSettings(newSettings);
      applyTheme(newSettings.theme, newSettings.palette);
    },
    [applyTheme]
  );

  const toggleTheme = useCallback(() => {
    const isCurrentlyDark =
      settings.theme === 'dark' || document.documentElement.classList.contains('dark');
    const nextTheme: 'dark' | 'light' = isCurrentlyDark ? 'light' : 'dark';
    updateSettings({ ...settings, theme: nextTheme });
  }, [settings, updateSettings]);

  const handleSelectArticle = useCallback(
    (art: ArticleSummary) => {
      setSelectedArticle(art);
      setMobileView('reader');
      feedData.markReadIfNeeded(art.id);
    },
    [feedData.markReadIfNeeded]
  );

  const visibleArticles = useMemo(
    () =>
      filterBySelection(
        feedData.articles,
        currentSelection,
        feedData.readIds,
        feedData.starredIds
      ),
    [feedData.articles, currentSelection, feedData.readIds, feedData.starredIds]
  );

  const currentIndex = useMemo(() => {
    if (!selectedArticle) return -1;
    return visibleArticles.findIndex((a) => a.id === selectedArticle.id);
  }, [visibleArticles, selectedArticle]);

  const handleNextArticle = useCallback(() => {
    if (visibleArticles.length === 0) return;
    const nextIdx = currentIndex + 1 < visibleArticles.length ? currentIndex + 1 : 0;
    handleSelectArticle(visibleArticles[nextIdx]);
  }, [visibleArticles, currentIndex, handleSelectArticle]);

  const handlePrevArticle = useCallback(() => {
    if (visibleArticles.length === 0) return;
    const prevIdx = currentIndex - 1 >= 0 ? currentIndex - 1 : visibleArticles.length - 1;
    handleSelectArticle(visibleArticles[prevIdx]);
  }, [visibleArticles, currentIndex, handleSelectArticle]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const target = e.target as HTMLElement;
        if (target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA') {
          target.blur();
          return;
        }
        if (settingsModalOpen || feedManagerModalOpen) {
          setSettingsModalOpen(false);
          setFeedManagerModalOpen(false);
        } else if (isImmersive) {
          setIsImmersive(false);
        } else if (mobileView === 'reader') {
          setMobileView('list');
        } else if (selectedArticle) {
          setSelectedArticle(null);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [settingsModalOpen, feedManagerModalOpen, isImmersive, mobileView, selectedArticle]);

  const totalUnreadCount = useMemo(
    () => feedData.articles.filter((a) => !feedData.readIds.has(a.id)).length,
    [feedData.articles, feedData.readIds]
  );

  const feedUnreadCounts = useMemo(
    () => computeFeedUnreadCounts(feedData.articles, feedData.readIds),
    [feedData.articles, feedData.readIds]
  );

  return {
    settings,
    updateSettings,
    currentSelection,
    setCurrentSelection,
    selectedArticle,
    setSelectedArticle,
    mobileDrawerOpen,
    setMobileDrawerOpen,
    settingsModalOpen,
    setSettingsModalOpen,
    feedManagerModalOpen,
    setFeedManagerModalOpen,
    isImmersive,
    setIsImmersive,
    mobileView,
    setMobileView,
    toggleTheme,
    handleSelectArticle,
    visibleArticles,
    currentIndex,
    handleNextArticle,
    handlePrevArticle,
    totalUnreadCount,
    starredCount: feedData.starredIds.size,
    feedUnreadCounts,
    ...feedData,
  };
}
