import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  RefreshControl,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { MobileSettings } from './types';
import { ArticleCard } from './components/ArticleCard';
import { ReaderModal } from './components/ReaderModal';
import { SettingsModal } from './components/SettingsModal';
import { FeedsDrawerModal } from './components/FeedsDrawerModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ThemeProvider, useTheme } from './theme/ThemeContext';
import { useMobileSettings, useMobileAppController } from './hooks/useMobileAppController';
import { RefreshCw, Settings, ChevronDown, Inbox, AlertCircle } from 'lucide-react-native';

function MainAppContent({
  settings,
  onUpdateSettings,
}: {
  settings: MobileSettings;
  onUpdateSettings: (s: MobileSettings) => void;
}) {
  const { tokens } = useTheme();
  const insets = useSafeAreaInsets();
  const {
    categories,
    feeds,
    articles,
    readIds,
    starredIds,
    refreshing,
    loadError,
    loadAllData,
    toggleRead,
    toggleStar,
    filterMode,
    setFilterMode,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedFeed,
    setSelectedFeed,
    readingArticle,
    setReadingArticle,
    settingsVisible,
    setSettingsVisible,
    drawerVisible,
    setDrawerVisible,
    handleSelectArticle,
    filteredArticles,
    feedUnreadCounts,
    currentViewTitle,
  } = useMobileAppController(settings);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: tokens.bgPage }]}>
      <StatusBar barStyle={tokens.statusBar} backgroundColor={tokens.bgPage} />
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: tokens.borderSubtle, backgroundColor: tokens.bgPage }]}>
        <TouchableOpacity onPress={() => setDrawerVisible(true)} style={styles.scopeButton}>
          <Text style={[styles.scopeTitle, { color: tokens.textPrimary }]} numberOfLines={1}>
            {currentViewTitle}
          </Text>
          <ChevronDown size={14} color={tokens.accent} style={{ marginLeft: 6 }} />
        </TouchableOpacity>

        <View style={styles.headerActions}>
          <TouchableOpacity onPress={() => loadAllData(settings)} style={styles.headerIconBtn} activeOpacity={0.7}>
            <RefreshCw size={19} color={tokens.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setSettingsVisible(true)} style={styles.headerIconBtn} activeOpacity={0.7}>
            <Settings size={19} color={tokens.textSecondary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search & Tabs Bar */}
      <View style={[styles.filterBar, { borderBottomColor: tokens.borderSubtle, backgroundColor: tokens.bgPage }]}>
        <TextInput
          style={[
            styles.searchInput,
            { backgroundColor: tokens.bgSurface, borderColor: tokens.borderSubtle, color: tokens.textPrimary },
          ]}
          placeholder="搜索文章..."
          placeholderTextColor={tokens.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />

        <View style={[styles.tabRow, { backgroundColor: tokens.bgSurface, borderColor: tokens.borderSubtle }]}>
          {(['all', 'unread', 'starred'] as const).map((mode) => (
            <TouchableOpacity
              key={mode}
              onPress={() => setFilterMode(mode)}
              style={[
                styles.tab,
                filterMode === mode && { backgroundColor: tokens.accent },
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  { color: filterMode === mode ? tokens.accentContrast : tokens.textSecondary },
                  filterMode === mode && styles.tabTextActive,
                ]}
              >
                {mode === 'all' ? '全部' : mode === 'unread' ? '未读' : '星标'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Articles List */}
      <FlatList
        data={filteredArticles}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 16) + 20 }}
        renderItem={({ item }) => (
          <ArticleCard
            article={item}
            isRead={readIds.has(item.id)}
            isStarred={starredIds.has(item.id)}
            onPress={() => handleSelectArticle(item)}
            onToggleRead={() => toggleRead(item.id)}
            onToggleStar={() => toggleStar(item.id)}
          />
        )}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadAllData(settings)}
            tintColor={tokens.accent}
            colors={[tokens.accent]}
          />
        }
        ListEmptyComponent={
          refreshing && articles.length === 0 ? (
            <View style={styles.emptyContainer}>
              <ActivityIndicator size="large" color={tokens.accent} style={{ marginBottom: 12 }} />
              <Text style={[styles.emptyTitle, { color: tokens.textPrimary }]}>正在加载订阅...</Text>
              <Text style={[styles.emptyDesc, { color: tokens.textMuted }]}>正在获取最新文章索引</Text>
            </View>
          ) : loadError && articles.length === 0 ? (
            <View style={styles.emptyContainer}>
              <AlertCircle size={44} color="#ef4444" strokeWidth={1.5} style={{ marginBottom: 12 }} />
              <Text style={[styles.emptyTitle, { color: tokens.textPrimary }]}>加载失败</Text>
              <Text style={[styles.emptyDesc, { color: tokens.textMuted }]}>{loadError}</Text>
              <TouchableOpacity
                onPress={() => loadAllData(settings)}
                style={{
                  marginTop: 14,
                  paddingHorizontal: 18,
                  paddingVertical: 8,
                  borderRadius: 10,
                  backgroundColor: tokens.accent,
                }}
                activeOpacity={0.8}
              >
                <Text style={{ color: tokens.accentContrast, fontWeight: '600', fontSize: 13 }}>重试</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.emptyContainer}>
              <Inbox size={44} color={tokens.textMuted} strokeWidth={1.5} style={{ marginBottom: 12 }} />
              <Text style={[styles.emptyTitle, { color: tokens.textPrimary }]}>暂无文章</Text>
              <Text style={[styles.emptyDesc, { color: tokens.textMuted }]}>
                所有文章都已读完或当前分类下无文章
              </Text>
            </View>
          )
        }
      />

      {/* Reader Modal */}
      <ReaderModal
        visible={!!readingArticle}
        articleSummary={readingArticle}
        settings={settings}
        isRead={readingArticle ? readIds.has(readingArticle.id) : false}
        isStarred={readingArticle ? starredIds.has(readingArticle.id) : false}
        onClose={() => setReadingArticle(null)}
        onToggleRead={() => readingArticle && toggleRead(readingArticle.id)}
        onToggleStar={() => readingArticle && toggleStar(readingArticle.id)}
      />

      {/* Settings Modal */}
      <SettingsModal
        visible={settingsVisible}
        onClose={() => setSettingsVisible(false)}
        settings={settings}
        onUpdateSettings={onUpdateSettings}
      />

      {/* Feeds Drawer Modal */}
      <FeedsDrawerModal
        visible={drawerVisible}
        onClose={() => setDrawerVisible(false)}
        categories={categories}
        feeds={feeds}
        selectedCategory={selectedCategory}
        selectedFeed={selectedFeed}
        onSelectCategory={setSelectedCategory}
        onSelectFeed={setSelectedFeed}
        feedUnreadCounts={feedUnreadCounts}
      />
    </SafeAreaView>
  );
}

export default function App() {
  const { settings, updateSettings } = useMobileSettings();

  return (
    <ErrorBoundary>
      <SafeAreaProvider>
        <ThemeProvider mode={settings.theme} palette={settings.palette || 'orange'}>
          <MainAppContent settings={settings} onUpdateSettings={updateSettings} />
        </ThemeProvider>
      </SafeAreaProvider>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  scopeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
    paddingRight: 12,
  },
  scopeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: -0.3,
  },
  scopeArrow: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerIconBtn: {
    padding: 6,
    borderRadius: 8,
  },
  headerIcon: {
    fontSize: 18,
  },
  filterBar: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    gap: 8,
  },
  searchInput: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 8,
    fontSize: 13,
  },
  tabRow: {
    flexDirection: 'row',
    borderRadius: 12,
    padding: 3,
    borderWidth: 1,
  },
  tab: {
    flex: 1,
    paddingVertical: 7,
    alignItems: 'center',
    borderRadius: 9,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
  },
  tabTextActive: {
    fontWeight: 'bold',
  },
  emptyContainer: {
    paddingVertical: 100,
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyDesc: {
    fontSize: 12,
    marginTop: 6,
    textAlign: 'center',
  },
});
