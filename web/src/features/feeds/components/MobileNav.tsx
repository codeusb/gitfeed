import React from 'react';
import { Rss, BookOpen, Star, Settings } from 'lucide-react';
import { ViewSelection } from '../../../types';

interface MobileNavProps {
  currentSelection: ViewSelection;
  unreadCount: number;
  starredCount: number;
  onOpenDrawer: () => void;
  onSelectArticles: () => void;
  onSelectStarred: () => void;
  onOpenSettings: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({
  currentSelection,
  unreadCount,
  starredCount,
  onOpenDrawer,
  onSelectArticles,
  onSelectStarred,
  onOpenSettings,
}) => {
  return (
    <nav className="md:hidden h-14 bg-theme-surface/90 backdrop-blur-lg border-t border-theme-border-subtle flex items-center justify-around px-2 shrink-0 z-dropdown pb-safe transition-colors duration-fast ease-astryx">
      <button
        onClick={onOpenDrawer}
        className="flex flex-col items-center justify-center py-1.5 px-3 rounded-element text-theme-text-secondary hover:text-theme-text-primary transition-all duration-fast"
      >
        <Rss className="w-5 h-5 mb-0.5" />
        <span className="text-xs font-medium tracking-tight">订阅源</span>
      </button>

      <button
        onClick={onSelectArticles}
        className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-element relative transition-all duration-fast ${
          currentSelection.type !== 'starred'
            ? 'text-theme-accent font-semibold'
            : 'text-theme-text-secondary'
        }`}
      >
        <BookOpen className="w-5 h-5 mb-0.5" />
        <span className="text-xs tracking-tight">文章</span>
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-2.5 w-1.5 h-1.5 rounded-full bg-theme-accent" />
        )}
      </button>

      <button
        onClick={onSelectStarred}
        className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-element relative transition-all duration-fast ${
          currentSelection.type === 'starred'
            ? 'text-theme-accent font-semibold'
            : 'text-theme-text-secondary'
        }`}
      >
        <Star className={`w-5 h-5 mb-0.5 ${currentSelection.type === 'starred' ? 'fill-current text-theme-warning' : ''}`} />
        <span className="text-xs tracking-tight">星标</span>
        {starredCount > 0 && (
          <span className="absolute top-1.5 right-2.5 w-1.5 h-1.5 rounded-full bg-theme-warning" />
        )}
      </button>

      <button
        onClick={onOpenSettings}
        className="flex flex-col items-center justify-center py-1.5 px-3 rounded-element text-theme-text-secondary hover:text-theme-text-primary transition-all duration-fast"
      >
        <Settings className="w-5 h-5 mb-0.5" />
        <span className="text-xs font-medium tracking-tight">设置</span>
      </button>
    </nav>
  );
};
