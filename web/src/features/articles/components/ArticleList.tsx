import React from 'react';
import { Search, CheckCheck, Menu, X, Inbox, AlertCircle, RotateCcw } from 'lucide-react';
import { ArticleSummary, ViewSelection, FilterMode } from '../../../types';
import { ArticleCard } from './ArticleCard';
import { useArticleList } from '../hooks/useArticleList';

interface ArticleListProps {
  articles: ArticleSummary[];
  currentSelection: ViewSelection;
  selectedArticleId: string | null;
  readIds: Set<string>;
  starredIds: Set<string>;
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  onSelectArticle: (article: ArticleSummary) => void;
  onToggleRead: (articleId: string) => void;
  onToggleStar: (articleId: string) => void;
  onMarkCurrentViewRead: () => Promise<void> | void;
  onOpenMobileDrawer: () => void;
}

export const ArticleList: React.FC<ArticleListProps> = ({
  articles,
  currentSelection,
  selectedArticleId,
  readIds,
  starredIds,
  isLoading = false,
  error = null,
  onRetry,
  onSelectArticle,
  onToggleRead,
  onToggleStar,
  onMarkCurrentViewRead,
  onOpenMobileDrawer,
}) => {
  const {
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
  } = useArticleList(articles, currentSelection, readIds, starredIds, onMarkCurrentViewRead);

  const headerTitle = currentSelection.title || '全部文章';

  return (
    <div className="flex-1 md:w-80 lg:w-96 md:flex-initial h-full flex flex-col bg-theme-page border-r border-theme-border-subtle select-none transition-colors duration-fast ease-apple">
      {/* Header (Liquid Glass Sticky Bar) */}
      <div className="p-3 apple-glass shadow-none border-x-0 border-t-0 z-sticky space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 min-w-0">
            <button
              onClick={onOpenMobileDrawer}
              className="md:hidden p-1.5 rounded-element hover:bg-theme-subtle text-theme-text-secondary"
              aria-label="打开订阅源菜单"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h2
              className="font-bold text-base text-theme-text-primary truncate max-w-[200px] tracking-tight"
              title={headerTitle}
            >
              {headerTitle}
            </h2>
            <span className="text-xs font-mono tabular-nums text-theme-text-muted shrink-0">
              ({filteredArticles.length})
            </span>
          </div>

          {unreadInCurrentView > 0 && (
            <button
              onClick={handleMarkAllClick}
              disabled={isMarkingAll}
              className="text-xs flex items-center space-x-1 text-theme-text-secondary hover:text-theme-accent disabled:opacity-50 disabled:cursor-not-allowed py-1 px-2.5 rounded-full hover:bg-theme-subtle apple-press shrink-0"
              title="将当前列表全部标为已读"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span className="hidden sm:inline font-medium">
                {isMarkingAll ? '处理中...' : '标为已读'}
              </span>
            </button>
          )}
        </div>

        {/* Search bar */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-theme-text-muted" />
          <input
            type="text"
            placeholder="搜索文章或作者 (按 / 聚焦)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-8 py-2 text-xs rounded-full bg-theme-input border border-theme-border-subtle apple-focus-ring text-theme-text-primary placeholder:text-theme-text-muted transition-all duration-fast ease-apple"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-theme-text-muted hover:text-theme-text-primary"
              aria-label="清空搜索"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Filter pills */}
        <div className="flex items-center space-x-1 bg-theme-subtle p-1 rounded-full text-xs font-medium border border-theme-border-subtle">
          {(['all', 'unread', 'starred'] as FilterMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => setFilterMode(mode)}
              className={`flex-1 py-1 rounded-full apple-press capitalize ${
                filterMode === mode
                  ? 'bg-theme-card text-theme-text-primary shadow-low font-semibold'
                  : 'text-theme-text-secondary hover:text-theme-text-primary'
              }`}
            >
              {mode === 'all' ? '全部' : mode === 'unread' ? '未读' : '星标'}
            </button>
          ))}
        </div>
      </div>

      {/* Articles List */}
      <div
        ref={listContainerRef}
        onScroll={(e) => {
          if (useVirtualScroll) {
            setScrollTop(e.currentTarget.scrollTop);
          }
        }}
        className="flex-1 overflow-y-auto py-1.5"
      >
        {isLoading && articles.length === 0 ? (
          <div className="p-4 space-y-3">
            {[1, 2, 3, 4].map((idx) => (
              <div key={idx} className="p-3 rounded-container bg-theme-card border border-theme-border-subtle animate-pulse space-y-2">
                <div className="h-3.5 bg-theme-subtle rounded-inner w-3/4" />
                <div className="h-3 bg-theme-subtle rounded-inner w-full" />
                <div className="h-2.5 bg-theme-subtle rounded-inner w-1/3" />
              </div>
            ))}
          </div>
        ) : error && articles.length === 0 ? (
          <div className="py-14 px-6 flex flex-col items-center justify-center text-center">
            <div className="w-11 h-11 rounded-full bg-theme-card border border-theme-border-subtle shadow-apple-card flex items-center justify-center mb-3.5">
              <AlertCircle className="w-4 h-4 stroke-[2] text-theme-error" />
            </div>
            <p className="text-[15px] font-semibold tracking-tight text-theme-text-primary">
              加载文章失败
            </p>
            <p
              className="text-xs text-theme-text-secondary mt-1.5 max-w-[240px] leading-relaxed line-clamp-3 break-words"
              title={error}
            >
              {error}
            </p>
            {onRetry && (
              <button
                onClick={onRetry}
                className="mt-5 inline-flex items-center space-x-1.5 px-5 py-2 rounded-full bg-theme-accent hover:bg-theme-accent-hover text-theme-accent-contrast text-xs font-semibold shadow-low apple-press"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>重新加载</span>
              </button>
            )}
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center p-6 text-center text-theme-text-muted">
            <Inbox className="w-12 h-12 stroke-[1.2] mb-3 opacity-40 text-theme-text-primary" />
            <p className="text-sm font-medium text-theme-text-primary">暂无文章</p>
            <p className="text-xs text-theme-text-muted mt-1">
              {searchQuery ? '没有找到匹配的搜索结果' : '所有文章已读完，放松一下吧'}
            </p>
          </div>
        ) : (
          <div style={{ paddingTop, paddingBottom }}>
            {visibleSlice.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                isSelected={selectedArticleId === article.id}
                isRead={readIds.has(article.id)}
                isStarred={starredIds.has(article.id)}
                onSelect={() => onSelectArticle(article)}
                onToggleRead={(e) => {
                  e.stopPropagation();
                  onToggleRead(article.id);
                }}
                onToggleStar={(e) => {
                  e.stopPropagation();
                  onToggleStar(article.id);
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
