import React from 'react';
import { X, Rss, Download, ExternalLink, CheckCircle, AlertTriangle, FileCode } from 'lucide-react';
import { Category, Feed, FeedStats } from '../../../types';
import { sanitizeUrl } from '../../../util';
import { useFeedManager } from '../hooks/useFeedManager';

interface FeedManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  feeds: Feed[];
  stats: FeedStats | null;
}

export const FeedManagerModal: React.FC<FeedManagerModalProps> = ({
  isOpen,
  onClose,
  categories,
  feeds,
  stats,
}) => {
  const { selectedCategory, setSelectedCategory, filteredFeeds, exportOpml: handleExportOpml } =
    useFeedManager(categories, feeds);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-modal flex items-center justify-center p-4 bg-theme-overlay backdrop-blur-md animate-in fade-in duration-fast">
      <div className="w-full max-w-2xl bg-theme-modal rounded-container shadow-high border border-theme-border-subtle overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-theme-border-subtle flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <Rss className="w-5 h-5 text-theme-accent" />
            <h2 className="text-base font-bold text-theme-text-primary tracking-tight">订阅源管理与健康状态</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-element text-theme-text-muted hover:text-theme-text-primary hover:bg-theme-subtle transition-all duration-fast"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toolbar & Category filter */}
        <div className="px-6 py-3 bg-theme-subtle/50 border-b border-theme-border-subtle flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center space-x-1.5 overflow-x-auto text-xs py-1">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-element font-medium transition-all duration-fast ease-astryx ${
                selectedCategory === 'all'
                  ? 'bg-theme-accent text-theme-accent-contrast shadow-low'
                  : 'bg-theme-subtle text-theme-text-secondary hover:text-theme-text-primary'
              }`}
            >
              全部 ({feeds.length})
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`px-3 py-1.5 rounded-element font-medium transition-all duration-fast ease-astryx ${
                  selectedCategory === c.id
                    ? 'bg-theme-accent text-theme-accent-contrast shadow-low'
                    : 'bg-theme-subtle text-theme-text-secondary hover:text-theme-text-primary'
                }`}
              >
                {c.name} ({feeds.filter((f) => f.category === c.id).length})
              </button>
            ))}
          </div>

          <button
            onClick={handleExportOpml}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-element text-xs font-semibold bg-theme-card hover:bg-theme-subtle text-theme-text-primary border border-theme-border-subtle shadow-low transition-all duration-fast ease-astryx"
          >
            <Download className="w-3.5 h-3.5 text-theme-accent" />
            <span>导出 OPML 订阅列表</span>
          </button>
        </div>

        {/* Feeds List Table */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="p-3.5 bg-theme-accent-subtle border border-theme-accent-border rounded-element text-xs text-theme-accent flex items-start space-x-2.5">
            <FileCode className="w-4 h-4 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>提示：</strong> 增加或删除订阅源非常简单，只需在你的 GitHub 仓库根目录编辑 <code className="bg-theme-accent-subtle px-1.5 py-0.5 rounded-inner font-mono text-xs">feeds.json</code> 即可。下次 GitHub Actions 运行时会自动抓取新增的订阅源。
            </p>
          </div>

          <div className="border border-theme-border-subtle rounded-container overflow-hidden bg-theme-card">
            <table className="w-full text-left text-xs">
              <thead className="bg-theme-subtle text-theme-text-secondary font-semibold border-b border-theme-border-subtle">
                <tr>
                  <th className="py-3 px-4">订阅源名称</th>
                  <th className="py-3 px-4">分类</th>
                  <th className="py-3 px-4">状态</th>
                  <th className="py-3 px-4 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-theme-border-subtle">
                {filteredFeeds.map((feed) => {
                  const feedStat = stats?.feedStatuses?.[feed.id];
                  const isOk = feedStat?.status === 'ok' || !feedStat;

                  return (
                    <tr key={feed.id} className="hover:bg-theme-subtle transition-colors duration-fast">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-theme-text-primary truncate max-w-xs" title={feed.title}>
                          {feed.title}
                        </div>
                        <div className="text-xs text-theme-text-muted truncate max-w-xs font-mono" title={feed.url}>
                          {feed.url}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded-full font-mono text-xs bg-theme-subtle text-theme-text-secondary">
                          {categories.find((c) => c.id === feed.category)?.name || feed.category}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        {isOk ? (
                          <span className="inline-flex items-center space-x-1 text-theme-success font-medium">
                            <CheckCircle className="w-3.5 h-3.5" />
                            <span>正常</span>
                          </span>
                        ) : (
                          <span
                            className="inline-flex items-center space-x-1 text-theme-error font-medium cursor-help"
                            title={feedStat?.error || '抓取遇到错误'}
                          >
                            <AlertTriangle className="w-3.5 h-3.5" />
                            <span>异常</span>
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <a
                          href={sanitizeUrl(feed.siteUrl || feed.url)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 text-theme-text-muted hover:text-theme-text-primary inline-block rounded-inner hover:bg-theme-subtle transition-colors"
                          title="访问主页"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-theme-border-subtle bg-theme-subtle/50 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-element text-xs font-semibold bg-theme-subtle hover:bg-theme-subtle-hover text-theme-text-primary transition-all duration-fast"
          >
            完成
          </button>
        </div>
      </div>
    </div>
  );
};
