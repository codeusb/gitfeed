import { useState, useEffect, useCallback, useRef } from 'react';
import { ArticleDetail, ArticleSummary, UserSettings } from '../../../types';
import { DataService } from '../../../services';

/**
 * 文章详情加载、阅读排版状态与复制链接 Hook。
 */
export function useArticleDetail(articleSummary: ArticleSummary | null, settings: UserSettings) {
  const [detail, setDetail] = useState<ArticleDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg' | 'xl'>(settings.fontSize || 'md');
  const [isSerif, setIsSerif] = useState(settings.fontFamily === 'serif');
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!articleSummary) {
      setDetail(null);
      setError(null);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    DataService.fetchArticleDetail(articleSummary.id, settings, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setDetail(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          console.error('Failed to load article detail:', err);
          setError(err?.message || '加载文章详情失败');
          setLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [articleSummary?.id, settings]);

  const copyLink = useCallback(() => {
    if (!articleSummary?.link) return;
    navigator.clipboard?.writeText(articleSummary.link).catch(() => {});
    setCopied(true);
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
  }, [articleSummary?.link]);

  return {
    detail,
    loading,
    error,
    fontSize,
    setFontSize,
    isSerif,
    setIsSerif,
    copied,
    copyLink,
  };
}
