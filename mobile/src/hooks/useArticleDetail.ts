import { useState, useEffect, useCallback, useMemo } from 'react';
import { Linking, Share, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ArticleDetail, ArticleSummary, MobileSettings } from '../types';
import { MobileDataService } from '../services/dataService';
import { formatPubDate } from '../../../shared/utils/dateFormat';
import { isSafeHttpUrl } from '../../../shared/utils/url';

const KEY_FONT_SIZE = '@gitfeed_reader_font_size';

/**
 * 移动端文章详情加载、阅读进度、字号持久化与分享/外链逻辑 Hook。
 */
export function useArticleDetail(
  visible: boolean,
  articleSummary: ArticleSummary | null,
  settings: MobileSettings
) {
  const [detail, setDetail] = useState<ArticleDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fontSize, setFontSize] = useState<number>(16);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showBottomBar, setShowBottomBar] = useState<boolean>(false);

  const retry = useCallback(() => {
    setReloadNonce((n) => n + 1);
  }, []);

  useEffect(() => {
    setShowBottomBar(false);
    setScrollProgress(0);
  }, [articleSummary?.id, visible]);

  useEffect(() => {
    if (visible) {
      AsyncStorage.getItem(KEY_FONT_SIZE).then((val) => {
        if (val) {
          const num = Number(val);
          if (num >= 12 && num <= 26) setFontSize(num);
        }
      });
    }
  }, [visible]);

  const updateFontSize = useCallback((delta: number) => {
    setFontSize((prev) => {
      const next = Math.min(26, Math.max(12, prev + delta));
      AsyncStorage.setItem(KEY_FONT_SIZE, String(next));
      return next;
    });
  }, []);

  useEffect(() => {
    if (!articleSummary || !visible) {
      setDetail(null);
      setError(null);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    MobileDataService.fetchArticleDetail(articleSummary.id, settings, controller.signal)
      .then((res) => {
        if (!controller.signal.aborted) {
          setDetail(res);
        }
      })
      .catch((e: any) => {
        if (!controller.signal.aborted) {
          console.warn('Failed to load article detail:', e);
          setError(e?.message || '加载文章详情失败');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [articleSummary?.id, visible, settings, reloadNonce]);

  const toggleBottomBar = useCallback(() => {
    setShowBottomBar((prev) => !prev);
  }, []);

  const handleScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement } = e.nativeEvent;
    const maxScroll = contentSize.height - layoutMeasurement.height;
    if (maxScroll > 0) {
      const p = Math.min(1, Math.max(0, contentOffset.y / maxScroll));
      setScrollProgress(p);
    }
  }, []);

  const handleShare = useCallback(() => {
    if (!articleSummary) return;
    Share.share({
      title: articleSummary.title,
      url: articleSummary.link,
      message: `${articleSummary.title}\n${articleSummary.link}`,
    });
  }, [articleSummary]);

  const handleOpenBrowser = useCallback(() => {
    const raw = (articleSummary?.link || '').trim();
    if (isSafeHttpUrl(raw)) {
      Linking.openURL(raw);
    }
  }, [articleSummary?.link]);

  const formattedPubDate = useMemo(
    () => formatPubDate(articleSummary?.publishedAt),
    [articleSummary?.publishedAt]
  );

  return {
    detail,
    loading,
    error,
    fontSize,
    updateFontSize,
    retry,
    scrollProgress,
    showBottomBar,
    toggleBottomBar,
    handleScroll,
    handleShare,
    handleOpenBrowser,
    formattedPubDate,
  };
}
