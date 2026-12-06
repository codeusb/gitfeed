import { useState, useMemo, useCallback } from 'react';
import { Category, Feed } from '../types';
import { OpmlService } from '../services/opmlService';

/**
 * 订阅源管理弹窗过滤与 OPML 导出逻辑 Hook。
 */
export function useFeedManager(categories: Category[], feeds: Feed[]) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredFeeds = useMemo(
    () => feeds.filter((f) => selectedCategory === 'all' || f.category === selectedCategory),
    [feeds, selectedCategory]
  );

  const exportOpml = useCallback(() => {
    OpmlService.downloadOpmlFile(categories, feeds);
  }, [categories, feeds]);

  return {
    selectedCategory,
    setSelectedCategory,
    filteredFeeds,
    exportOpml,
  };
}
