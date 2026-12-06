import React from 'react';
import { Star, CheckCircle, Circle, Clock } from 'lucide-react';
import { ArticleSummary } from '../../../types';
import { sanitizeUrl } from '../../../util';
import { formatRelativeTime } from '../../../../../shared/utils/dateFormat';

interface ArticleCardProps {
  article: ArticleSummary;
  isSelected: boolean;
  isRead: boolean;
  isStarred: boolean;
  onSelect: () => void;
  onToggleRead: (e: React.MouseEvent) => void;
  onToggleStar: (e: React.MouseEvent) => void;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({
  article,
  isSelected,
  isRead,
  isStarred,
  onSelect,
  onToggleRead,
  onToggleStar,
}) => {
  return (
    <div
      onClick={onSelect}
      className={`group relative mx-2.5 my-1.5 p-3.5 rounded-container border transition-all duration-fast ease-astryx cursor-pointer ${
        isSelected
          ? 'bg-theme-accent-subtle border-theme-accent shadow-low ring-1 ring-theme-accent/40'
          : isRead
          ? 'bg-theme-card/60 border-theme-border-subtle opacity-75 hover:opacity-100 hover:bg-theme-card'
          : 'bg-theme-card border-theme-border-subtle hover:border-theme-border-muted shadow-low'
      }`}
    >
      {/* Top Meta */}
      <div className="flex items-center justify-between text-xs mb-1.5 text-theme-text-secondary">
        <div className="flex items-center space-x-1.5 min-w-0 pr-2">
          {!isRead && (
            <span className="w-2 h-2 rounded-full bg-theme-accent shrink-0" title="未读" />
          )}
          <span
            className="font-semibold text-theme-text-primary truncate text-xs tracking-tight"
            title={article.feedTitle}
          >
            {article.feedTitle}
          </span>
          <span className="text-theme-text-muted">•</span>
          <span className="shrink-0 font-mono tabular-nums text-xs text-theme-text-muted">
            {formatRelativeTime(article.publishedAt)}
          </span>
        </div>

        <div className="flex items-center space-x-1.5 shrink-0">
          <span className="text-xs font-mono tabular-nums text-theme-text-muted flex items-center gap-0.5">
            <Clock className="w-3 h-3" />
            {article.readTime}m
          </span>
          <button
            onClick={onToggleStar}
            className={`p-1 rounded-inner transition-all duration-fast ${
              isStarred
                ? 'text-theme-warning hover:opacity-80'
                : 'text-theme-text-muted opacity-0 group-hover:opacity-100 hover:text-theme-warning hover:bg-theme-subtle'
            }`}
            title={isStarred ? '取消收藏' : '添加收藏'}
          >
            <Star className={`w-3.5 h-3.5 ${isStarred ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={onToggleRead}
            className="p-1 rounded-inner text-theme-text-muted hover:text-theme-text-primary opacity-0 group-hover:opacity-100 hover:bg-theme-subtle transition-all duration-fast"
            title={isRead ? '标为未读' : '标为已读'}
          >
            {isRead ? <Circle className="w-3.5 h-3.5" /> : <CheckCircle className="w-3.5 h-3.5 text-theme-accent" />}
          </button>
        </div>
      </div>

      {/* Main Body with thumbnail */}
      <div className="flex gap-3">
        <div className="flex-1 min-w-0">
          <h2
            title={article.title}
            className={`text-sm leading-snug line-clamp-2 mb-1 tracking-tight ${
              isRead
                ? 'text-theme-text-secondary font-normal'
                : 'text-theme-text-primary font-semibold'
            }`}
          >
            {article.title}
          </h2>
          <p className="text-xs text-theme-text-muted line-clamp-2 leading-relaxed">
            {article.snippet}
          </p>
        </div>

        {article.coverImage && sanitizeUrl(article.coverImage) !== '#' && (
          <div className="w-16 h-16 rounded-element overflow-hidden bg-theme-subtle border border-theme-border-subtle shrink-0 self-start">
            <img
              src={sanitizeUrl(article.coverImage)}
              alt=""
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};
