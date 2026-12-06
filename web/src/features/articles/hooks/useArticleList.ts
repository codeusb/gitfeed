import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { ArticleSummary, FilterMode, ViewSelection } from '../../../types';
import { filterBySelection, filterByModeAndQuery } from '../../../../../shared/utils/articleFilter';

const VIRTUAL_THRESHOLD = 100;
const ESTIMATED_ITEM_HEIGHT = 112;
const OVERSCAN = 6;

/**
 * 文章列表筛选、搜索、批量已读与虚拟滚动逻辑 Hook。
 */
export function useArticleList(
  articles: ArticleSummary[],
  currentSelection: ViewSelection,
  readIds: Set<string>,
  starredIds: Set<string>,
  onMarkCurrentViewRead: () => Promise<void> | void
) {
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMarkingAll, setIsMarkingAll] = useState(false);

  const listContainerRef = useRef<HTMLDivElement | null>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [containerHeight, setContainerHeight] = useState(600);

  const scopedArticles = useMemo(
    () => filterBySelection(articles, currentSelection, readIds, starredIds),
    [articles, currentSelection, readIds, starredIds]
  );

  const filteredArticles = useMemo(
    () => filterByModeAndQuery(scopedArticles, filterMode, searchQuery, readIds, starredIds),
    [scopedArticles, filterMode, searchQuery, readIds, starredIds]
  );

  const unreadInCurrentView = useMemo(
    () => scopedArticles.filter((a) => !readIds.has(a.id)).length,
    [scopedArticles, readIds]
  );

  useEffect(() => {
    if (listContainerRef.current) {
      listContainerRef.current.scrollTop = 0;
      setScrollTop(0);
    }
  }, [currentSelection.type, currentSelection.id, filterMode, searchQuery]);

  useEffect(() => {
    const el = listContainerRef.current;
    if (!el) return;

    const updateHeight = () => {
      setContainerHeight(el.clientHeight || 600);
    };
    updateHeight();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateHeight);
      observer.observe(el);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  const handleMarkAllClick = useCallback(async () => {
    if (isMarkingAll || unreadInCurrentView === 0) return;
    if (
      unreadInCurrentView > 10 &&
      !window.confirm(`确认将当前列表中的 ${unreadInCurrentView} 篇未读文章全部标为已读？`)
    ) {
      return;
    }
    setIsMarkingAll(true);
    try {
      await onMarkCurrentViewRead();
    } finally {
      setIsMarkingAll(false);
    }
  }, [isMarkingAll, unreadInCurrentView, onMarkCurrentViewRead]);

  const useVirtualScroll = filteredArticles.length > VIRTUAL_THRESHOLD;
  const startIndex = useVirtualScroll
    ? Math.max(0, Math.floor(scrollTop / ESTIMATED_ITEM_HEIGHT) - OVERSCAN)
    : 0;
  const visibleCount = useVirtualScroll
    ? Math.ceil(containerHeight / ESTIMATED_ITEM_HEIGHT) + OVERSCAN * 2
    : filteredArticles.length;
  const endIndex = useVirtualScroll
    ? Math.min(filteredArticles.length, startIndex + visibleCount)
    : filteredArticles.length;

  const visibleSlice = useMemo(
    () => filteredArticles.slice(startIndex, endIndex),
    [filteredArticles, startIndex, endIndex]
  );

  const paddingTop = useVirtualScroll ? startIndex * ESTIMATED_ITEM_HEIGHT : 0;
  const paddingBottom = useVirtualScroll
    ? Math.max(0, (filteredArticles.length - endIndex) * ESTIMATED_ITEM_HEIGHT)
    : 0;

  return {
    filterMode,
    setFilterMode,
    searchQuery,
    setSearchQuery,
    isMarkingAll,
    listContainerRef,
    useVirtualScroll,
    setScrollTop,
    filteredArticles,
    unreadInCurrentView,
    visibleSlice,
    paddingTop,
    paddingBottom,
    handleMarkAllClick,
  };
}
