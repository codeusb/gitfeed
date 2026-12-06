import React from 'react';
import {
  ExternalLink,
  Star,
  CheckCircle,
  Circle,
  ChevronLeft,
  ChevronRight,
  Share2,
  ArrowLeft,
  BookOpen,
  Volume2,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { ArticleSummary, UserSettings } from '../../../types';
import { sanitizeHtml, sanitizeUrl } from '../../../util';
import { formatPubDate } from '../../../../../shared/utils/dateFormat';
import { useArticleDetail } from '../hooks/useArticleDetail';

interface ReaderViewProps {
  articleSummary: ArticleSummary | null;
  settings: UserSettings;
  isRead: boolean;
  isStarred: boolean;
  isImmersive?: boolean;
  onToggleImmersive?: () => void;
  onToggleRead: () => void;
  onToggleStar: () => void;
  onNextArticle: () => void;
  onPrevArticle: () => void;
  hasNext: boolean;
  hasPrev: boolean;
  onBackToList?: () => void;
}

export const ReaderView: React.FC<ReaderViewProps> = ({
  articleSummary,
  settings,
  isRead,
  isStarred,
  isImmersive = false,
  onToggleImmersive,
  onToggleRead,
  onToggleStar,
  onNextArticle,
  onPrevArticle,
  hasNext,
  hasPrev,
  onBackToList,
}) => {
  const {
    detail,
    loading,
    error,
    fontSize,
    setFontSize,
    isSerif,
    setIsSerif,
    copied,
    copyLink: handleCopyLink,
  } = useArticleDetail(articleSummary, settings);

  const getFontSizeClass = () => {
    switch (fontSize) {
      case 'sm': return 'text-sm';
      case 'lg': return 'text-lg';
      case 'xl': return 'text-xl';
      default: return 'text-base';
    }
  };

  if (!articleSummary) {
    return (
      <div className="flex-1 hidden md:flex flex-col items-center justify-center p-8 text-center bg-theme-page text-theme-text-muted">
        <div className="w-16 h-16 rounded-container bg-theme-card border border-theme-border-subtle shadow-low flex items-center justify-center mb-4 text-theme-text-muted">
          <BookOpen className="w-7 h-7" />
        </div>
        <h3 className="text-base font-semibold text-theme-text-primary tracking-tight">
          未选择任何文章
        </h3>
        <p className="text-xs text-theme-text-secondary mt-1.5 max-w-xs leading-relaxed font-sans">
          从左侧列表中选择一篇文章进行阅读。
        </p>
      </div>
    );
  }

  const audioAttachment = detail?.attachments?.find(a =>
    a.type?.startsWith('audio/') || a.url?.endsWith('.mp3')
  );

  return (
    <div className="flex-1 h-full flex flex-col bg-theme-page overflow-hidden transition-colors duration-fast ease-apple">
      {/* Top Reading Toolbar (Liquid Glass) */}
      <div className="h-13 apple-glass shadow-none border-x-0 border-t-0 px-4 flex items-center justify-between shrink-0 z-sticky">
        <div className="flex items-center space-x-1">
          {onBackToList && (
            <button
              onClick={onBackToList}
              className="md:hidden p-2 rounded-element hover:bg-theme-subtle text-theme-text-secondary mr-1"
              title="返回文章列表"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={onPrevArticle}
            disabled={!hasPrev}
            className="p-2 rounded-element hover:bg-theme-subtle text-theme-text-secondary hover:text-theme-text-primary disabled:opacity-20 disabled:pointer-events-none transition-all duration-fast ease-astryx"
            title="上一篇"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={onNextArticle}
            disabled={!hasNext}
            className="p-2 rounded-element hover:bg-theme-subtle text-theme-text-secondary hover:text-theme-text-primary disabled:opacity-20 disabled:pointer-events-none transition-all duration-fast ease-astryx"
            title="下一篇"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Action Tools */}
        <div className="flex items-center space-x-1.5 sm:space-x-2">
          {/* Immersive / Focus Reading Mode Toggle */}
          {onToggleImmersive && (
            <button
              onClick={onToggleImmersive}
              className={`p-1.5 px-3 rounded-full text-xs font-medium flex items-center space-x-1.5 apple-press border ${
                isImmersive
                  ? 'bg-theme-accent text-theme-accent-contrast border-transparent shadow-low'
                  : 'border-theme-border-subtle hover:bg-theme-subtle text-theme-text-secondary hover:text-theme-text-primary'
              }`}
              title={isImmersive ? '退出沉浸模式 (Esc)' : '沉浸阅读模式 (隐藏侧边栏)'}
            >
              {isImmersive ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">退出沉浸</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">沉浸阅读</span>
                </>
              )}
            </button>
          )}

          {/* Font Type Toggle */}
          <button
            onClick={() => setIsSerif(!isSerif)}
            className={`p-1.5 rounded-element text-xs font-semibold px-2.5 transition-all duration-fast ease-astryx border ${
              isSerif
                ? 'bg-theme-accent-subtle border-theme-accent/30 text-theme-accent font-serif'
                : 'border-transparent hover:bg-theme-subtle text-theme-text-secondary'
            }`}
            title="衬线 / 无衬线字体切换"
          >
            Aa
          </button>

          {/* Font Size Adjuster */}
          <div className="flex items-center bg-theme-subtle rounded-full p-0.5 border border-theme-border-subtle">
            <button
              onClick={() => {
                const sizes: ('sm' | 'md' | 'lg' | 'xl')[] = ['sm', 'md', 'lg', 'xl'];
                const idx = sizes.indexOf(fontSize);
                if (idx > 0) setFontSize(sizes[idx - 1]);
              }}
              className="px-2 py-1 text-theme-text-secondary hover:text-theme-text-primary"
              title="减小字号"
            >
              <span className="text-xs font-bold font-mono">A-</span>
            </button>
            <button
              onClick={() => {
                const sizes: ('sm' | 'md' | 'lg' | 'xl')[] = ['sm', 'md', 'lg', 'xl'];
                const idx = sizes.indexOf(fontSize);
                if (idx < sizes.length - 1) setFontSize(sizes[idx + 1]);
              }}
              className="px-2 py-1 text-theme-text-secondary hover:text-theme-text-primary"
              title="增大字号"
            >
              <span className="text-xs font-bold font-mono">A+</span>
            </button>
          </div>

          <div className="w-[1px] h-4 bg-theme-subtle my-auto mx-1" />

          {/* Toggle Read */}
          <button
            onClick={onToggleRead}
            className="p-2 rounded-element hover:bg-theme-subtle text-theme-text-secondary transition-all duration-fast"
            title={isRead ? '标为未读' : '标为已读'}
          >
            {isRead ? (
              <CheckCircle className="w-4 h-4 text-theme-success" />
            ) : (
              <Circle className="w-4 h-4 text-theme-accent" />
            )}
          </button>

          {/* Toggle Star */}
          <button
            onClick={onToggleStar}
            className={`p-2 rounded-element hover:bg-theme-subtle transition-all duration-fast ${
              isStarred ? 'text-theme-warning' : 'text-theme-text-secondary hover:text-theme-warning'
            }`}
            title={isStarred ? '取消星标' : '添加星标'}
          >
            <Star className={`w-4 h-4 ${isStarred ? 'fill-current' : ''}`} />
          </button>

          {/* Copy link */}
          <button
            onClick={handleCopyLink}
            className="p-2 rounded-element hover:bg-theme-subtle text-theme-text-secondary transition-all duration-fast relative"
            title="复制原文链接"
          >
            <Share2 className="w-4 h-4" />
            {copied && (
              <span className="absolute -bottom-8 right-0 text-xs bg-theme-text-primary text-theme-card px-2 py-0.5 rounded-inner shadow-med whitespace-nowrap font-mono">
                已复制!
              </span>
            )}
          </button>

          {/* Open Original */}
          <a
            href={sanitizeUrl(articleSummary.link)}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-element hover:bg-theme-subtle text-theme-text-secondary hover:text-theme-text-primary transition-all duration-fast"
            title="在新标签页中打开原文"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Article Content Area */}
      <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6">
        <article className={`max-w-3xl mx-auto my-2 p-6 md:p-10 bg-theme-card rounded-sheet apple-squircle border border-theme-border-subtle shadow-apple-card ${isSerif ? 'font-serif' : 'font-sans'}`}>
          {/* Header */}
          <div className="mb-6 border-b border-theme-border-subtle pb-6">
            <div className="flex items-center space-x-2.5 mb-3">
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-theme-accent-subtle text-theme-accent truncate max-w-[240px]"
                title={articleSummary.feedTitle}
              >
                {articleSummary.feedTitle}
              </span>
              <span className="text-xs font-mono tabular-nums text-theme-text-muted">
                {articleSummary.readTime} 分钟阅读
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-theme-text-primary leading-tight mb-4">
              {articleSummary.title}
            </h1>

            <div className="flex items-center text-xs text-theme-text-secondary space-x-2">
              <span className="font-medium text-theme-text-primary">{articleSummary.author || articleSummary.feedTitle}</span>
              <span>•</span>
              <time dateTime={articleSummary.publishedAt} className="font-mono text-theme-text-muted">
                {formatPubDate(articleSummary.publishedAt, true)}
              </time>
            </div>
          </div>

          {/* Podcast / Audio enclosure player */}
          {audioAttachment && (
            <div className="mb-6 p-4 rounded-container bg-theme-accent-subtle border border-theme-accent/20 flex flex-col space-y-2">
              <div className="flex items-center space-x-2 text-xs font-semibold text-theme-accent">
                <Volume2 className="w-4 h-4" />
                <span>播客音频节目</span>
              </div>
              <audio controls className="w-full h-10" preload="metadata">
                <source src={sanitizeUrl(audioAttachment.url)} type={audioAttachment.type || 'audio/mpeg'} />
                您的浏览器不支持播放该音频。
              </audio>
            </div>
          )}

          {/* Loading state */}
          {loading && (
            <div className="py-12 space-y-4 animate-pulse">
              <div className="h-4 bg-theme-subtle rounded-element w-3/4"></div>
              <div className="h-4 bg-theme-subtle rounded-element w-full"></div>
              <div className="h-4 bg-theme-subtle rounded-element w-5/6"></div>
              <div className="h-32 bg-theme-subtle rounded-container"></div>
            </div>
          )}

          {/* Error state (Calm Container) */}
          {error && (
            <div className="p-4 my-4 rounded-container bg-theme-subtle border border-theme-border-subtle text-theme-text-secondary text-xs">
              <p className="font-semibold text-theme-text-primary mb-1 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-theme-error inline-block" />
                <span>加载正文时遇到问题</span>
              </p>
              <p>{error}</p>
              <div className="mt-3">
                <a
                  href={sanitizeUrl(articleSummary.link)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-theme-card border border-theme-border-subtle text-theme-text-primary font-medium hover:bg-theme-subtle-hover apple-press"
                >
                  <span>直接去原网站阅读</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          )}

          {/* HTML Prose Content */}
          {!loading && detail && (
            <div
              className={`article-prose ${getFontSizeClass()} text-theme-text-primary`}
              dangerouslySetInnerHTML={{
                __html: sanitizeHtml(detail.content || `<p>${articleSummary.snippet}</p>`),
              }}
            />
          )}

          {/* Bottom Navigation & Actions */}
          <div className="mt-12 pt-6 border-t border-theme-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
            <a
              href={sanitizeUrl(articleSummary.link)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-xs font-semibold px-4 py-2.5 rounded-full bg-theme-subtle hover:bg-theme-subtle-hover text-theme-text-primary apple-press"
            >
              <span>在原网站打开</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {hasNext && (
              <button
                onClick={onNextArticle}
                className="inline-flex items-center space-x-2 text-xs font-semibold px-5 py-2.5 rounded-full bg-theme-accent hover:bg-theme-accent-hover text-theme-accent-contrast shadow-low apple-press"
              >
                <span>下一篇</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </article>
      </div>
    </div>
  );
};
