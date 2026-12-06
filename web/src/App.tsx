import React, { Suspense, lazy } from 'react';
import { Sidebar } from './components/Sidebar';
import { ArticleList } from './components/ArticleList';
import { MobileNav } from './components/MobileNav';
import { ErrorBoundary } from './components/ErrorBoundary';
import { useWebAppController } from './hooks/useWebAppController';

const ReaderView = lazy(() =>
  import('./components/ReaderView').then((m) => ({ default: m.ReaderView }))
);
const SettingsModal = lazy(() =>
  import('./components/SettingsModal').then((m) => ({ default: m.SettingsModal }))
);
const FeedManagerModal = lazy(() =>
  import('./components/FeedManagerModal').then((m) => ({ default: m.FeedManagerModal }))
);

export const App: React.FC = () => {
  const {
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
    starredCount,
    feedUnreadCounts,
    categories,
    feeds,
    articles,
    stats,
    readIds,
    starredIds,
    isLoading,
    isRefreshing,
    loadError,
    refreshAllData,
    refreshSyncState,
    toggleRead,
    toggleStar,
    markCurrentViewRead,
  } = useWebAppController();

  return (
    <ErrorBoundary fallbackTitle="应用渲染异常">
      <div className="flex h-screen w-screen overflow-hidden bg-[#f1f1f1] dark:bg-[#1b1b1b] text-black dark:text-white font-sans selection:bg-[#EB6E00]/20 selection:text-[#EB6E00]">
        {/* 1. Desktop Sidebar */}
        <div className={`h-full shrink-0 ${isImmersive ? 'hidden' : 'hidden md:flex'}`}>
          <Sidebar
            categories={categories}
            feeds={feeds}
            stats={stats}
            currentSelection={currentSelection}
            onSelect={(sel) => {
              setCurrentSelection(sel);
              setSelectedArticle(null);
              setIsImmersive(false);
            }}
            unreadCount={totalUnreadCount}
            starredCount={starredCount}
            feedUnreadCounts={feedUnreadCounts}
            onRefresh={() => refreshAllData(settings)}
            isRefreshing={isRefreshing}
            onOpenSettings={() => setSettingsModalOpen(true)}
            onOpenFeedManager={() => setFeedManagerModalOpen(true)}
            onMarkAllRead={() => markCurrentViewRead(currentSelection)}
            theme={settings.theme}
            onToggleTheme={toggleTheme}
          />
        </div>

        {/* Mobile Drawer */}
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-40 md:hidden flex">
            <div
              className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-md"
              onClick={() => setMobileDrawerOpen(false)}
            />
            <div className="relative w-72 max-w-[80vw] h-full z-10 shadow-2xl animate-in slide-in-from-left duration-200">
              <Sidebar
                categories={categories}
                feeds={feeds}
                stats={stats}
                currentSelection={currentSelection}
                onSelect={(sel) => {
                  setCurrentSelection(sel);
                  setSelectedArticle(null);
                  setMobileView('list');
                  setIsImmersive(false);
                }}
                unreadCount={totalUnreadCount}
                starredCount={starredCount}
                feedUnreadCounts={feedUnreadCounts}
                onRefresh={() => refreshAllData(settings)}
                isRefreshing={isRefreshing}
                onOpenSettings={() => setSettingsModalOpen(true)}
                onOpenFeedManager={() => setFeedManagerModalOpen(true)}
                onMarkAllRead={() => markCurrentViewRead(currentSelection)}
                theme={settings.theme}
                onToggleTheme={toggleTheme}
                onCloseMobileDrawer={() => setMobileDrawerOpen(false)}
              />
            </div>
          </div>
        )}

        {/* 2. Middle Article List Column */}
        <div
          className={`h-full flex-col shrink-0 ${
            isImmersive
              ? 'hidden'
              : mobileView === 'list'
              ? 'flex flex-1 md:w-80 lg:w-96'
              : 'hidden md:flex md:w-80 lg:w-96'
          }`}
        >
          <ArticleList
            articles={articles}
            currentSelection={currentSelection}
            selectedArticleId={selectedArticle?.id || null}
            readIds={readIds}
            starredIds={starredIds}
            isLoading={isLoading}
            error={loadError}
            onRetry={() => refreshAllData(settings)}
            onSelectArticle={handleSelectArticle}
            onToggleRead={toggleRead}
            onToggleStar={toggleStar}
            onMarkCurrentViewRead={() => markCurrentViewRead(currentSelection)}
            onOpenMobileDrawer={() => setMobileDrawerOpen(true)}
          />
          <MobileNav
            currentSelection={currentSelection}
            unreadCount={totalUnreadCount}
            starredCount={starredCount}
            onOpenDrawer={() => setMobileDrawerOpen(true)}
            onSelectArticles={() => {
              setCurrentSelection({ type: 'all', title: '全部文章' });
              setMobileView('list');
            }}
            onSelectStarred={() => {
              setCurrentSelection({ type: 'starred', title: '星标收藏' });
              setMobileView('list');
            }}
            onOpenSettings={() => setSettingsModalOpen(true)}
          />
        </div>

        {/* 3. Right Reader View Column */}
        <div
          className={`h-full flex-col flex-1 ${
            isImmersive ? 'flex' : mobileView === 'reader' ? 'flex' : 'hidden md:flex'
          }`}
        >
          <ErrorBoundary fallbackTitle="文章阅读器渲染异常">
            <Suspense
              fallback={
                <div className="flex-1 h-full flex items-center justify-center text-xs text-theme-muted bg-theme-page">
                  正在加载阅读器...
                </div>
              }
            >
              <ReaderView
                articleSummary={selectedArticle}
                settings={settings}
                isRead={selectedArticle ? readIds.has(selectedArticle.id) : false}
                isStarred={selectedArticle ? starredIds.has(selectedArticle.id) : false}
                isImmersive={isImmersive}
                onToggleImmersive={() => setIsImmersive(!isImmersive)}
                onToggleRead={() => selectedArticle && toggleRead(selectedArticle.id)}
                onToggleStar={() => selectedArticle && toggleStar(selectedArticle.id)}
                onNextArticle={handleNextArticle}
                onPrevArticle={handlePrevArticle}
                hasNext={currentIndex + 1 < visibleArticles.length}
                hasPrev={currentIndex > 0}
                onBackToList={() => {
                  setMobileView('list');
                  setIsImmersive(false);
                }}
              />
            </Suspense>
          </ErrorBoundary>
        </div>

        {/* Lazy-loaded Modals */}
        <Suspense fallback={null}>
          {settingsModalOpen && (
            <SettingsModal
              isOpen={settingsModalOpen}
              onClose={() => setSettingsModalOpen(false)}
              settings={settings}
              onSaveSettings={updateSettings}
              onSyncComplete={refreshSyncState}
            />
          )}

          {feedManagerModalOpen && (
            <FeedManagerModal
              isOpen={feedManagerModalOpen}
              onClose={() => setFeedManagerModalOpen(false)}
              categories={categories}
              feeds={feeds}
              stats={stats}
            />
          )}
        </Suspense>
      </div>
    </ErrorBoundary>
  );
};
