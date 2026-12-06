import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArticleSummary, MobileSettings } from '../../../types';
import { useTheme } from '../../../theme';
import { useArticleDetail } from '../useArticleDetail';
import { RichContentRenderer } from './RichContentRenderer';
import { ErrorBoundary } from '../../../ErrorBoundary';
import { X, Star, CheckCircle2, Circle, ArrowUp, ExternalLink, Share2 } from 'lucide-react-native';

interface ReaderModalProps {
  visible: boolean;
  articleSummary: ArticleSummary | null;
  settings: MobileSettings;
  isRead: boolean;
  isStarred: boolean;
  onClose: () => void;
  onToggleRead: () => void;
  onToggleStar: () => void;
}

export const ReaderModal: React.FC<ReaderModalProps> = ({
  visible,
  articleSummary,
  settings,
  isRead,
  isStarred,
  onClose,
  onToggleRead,
  onToggleStar,
}) => {
  const { tokens } = useTheme();
  const insets = useSafeAreaInsets();
  const {
    detail,
    loading,
    error,
    fontSize,
    updateFontSize: handleUpdateFontSize,
    retry,
    scrollProgress,
    showBottomBar,
    toggleBottomBar,
    handleScroll,
    handleShare,
    handleOpenBrowser,
    formattedPubDate,
  } = useArticleDetail(visible, articleSummary, settings);

  if (!articleSummary) return null;

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView
        edges={['top', 'bottom', 'left', 'right']}
        style={[styles.container, { backgroundColor: tokens.bgPage }]}
      >
        {/* Top Header (Permanently stable, never shifts or disappears on scroll) */}
        <View
          style={[
            styles.navbar,
            {
              borderBottomColor: tokens.borderSubtle,
              backgroundColor: tokens.bgSurface,
            },
          ]}
        >
          {/* Back button */}
          <TouchableOpacity
            onPress={onClose}
            style={[
              styles.toolCircleBtn,
              { backgroundColor: tokens.bgSubtle, borderColor: tokens.borderSubtle },
            ]}
            activeOpacity={0.7}
          >
            <X size={18} color={tokens.textSecondary} />
          </TouchableOpacity>

          {/* Center Brand / Feed pill */}
          <View
            style={[
              styles.feedBrandPill,
              { backgroundColor: tokens.accentSubtle, borderColor: tokens.accentSubtle },
            ]}
          >
            <Text style={[styles.feedBrandText, { color: tokens.accent }]} numberOfLines={1}>
              {articleSummary.feedTitle}
            </Text>
          </View>

          {/* Progress pill */}
          <View
            style={[
              styles.progressPill,
              { backgroundColor: tokens.bgSubtle, borderColor: tokens.borderSubtle },
            ]}
          >
            <Text style={[styles.progressPillText, { color: tokens.textSecondary }]}>
              {Math.round(scrollProgress * 100)}%
            </Text>
          </View>
        </View>

        {/* Reading Progress Line */}
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressBar,
              {
                width: `${Math.round(scrollProgress * 100)}%`,
                backgroundColor: tokens.accent,
              },
            ]}
          />
        </View>

        {/* Article Body Scroll */}
        <ScrollView
          style={styles.scroll}
          nestedScrollEnabled={true}
          directionalLockEnabled={true}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: Math.max(insets.bottom, 16) + 80 },
          ]}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          <Pressable onPress={toggleBottomBar}>
          {/* Article Header Card */}
          <View
            style={[
              styles.headerCard,
              {
                backgroundColor: tokens.bgCard,
                borderColor: tokens.borderSubtle,
              },
            ]}
          >
            <View style={styles.feedRow}>
              <Text
                numberOfLines={1}
                ellipsizeMode="tail"
                style={[
                  styles.feedBadge,
                  {
                    backgroundColor: tokens.accentSubtle,
                    color: tokens.accent,
                    fontSize: Math.max(10, fontSize * 0.72),
                  },
                ]}
              >
                {articleSummary.feedTitle}
              </Text>
              <Text
                style={[
                  styles.readTimeText,
                  {
                    color: tokens.textMuted,
                    fontSize: Math.max(10, fontSize * 0.72),
                  },
                ]}
              >
                {articleSummary.readTime} 分钟阅读
              </Text>
            </View>

            <Text
              style={[
                styles.title,
                {
                  color: tokens.textPrimary,
                  fontSize: fontSize * 1.35,
                  lineHeight: fontSize * 1.8,
                },
              ]}
            >
              {articleSummary.title}
            </Text>

            <View style={styles.metaRow}>
              <Text
                numberOfLines={1}
                ellipsizeMode="tail"
                style={[
                  styles.author,
                  {
                    color: tokens.textSecondary,
                    fontSize: Math.max(11, fontSize * 0.75),
                  },
                ]}
              >
                {articleSummary.author || articleSummary.feedTitle}
              </Text>
              <Text
                style={[
                  styles.metaSeparator,
                  {
                    color: tokens.textMuted,
                    fontSize: Math.max(11, fontSize * 0.75),
                  },
                ]}
              >
                •
              </Text>
              <Text
                style={[
                  styles.metaDate,
                  {
                    color: tokens.textMuted,
                    fontSize: Math.max(11, fontSize * 0.75),
                  },
                ]}
              >
                {formattedPubDate}
              </Text>
            </View>
          </View>

          {/* Article Content Container */}
          <View
            style={[
              styles.contentCard,
              {
                backgroundColor: tokens.bgCard,
                borderColor: tokens.borderSubtle,
              },
            ]}
          >
            {loading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={tokens.accent} />
                <Text style={[styles.loadingText, { color: tokens.textSecondary }]}>
                  正在排版与加载正文...
                </Text>
              </View>
            ) : error ? (
              <View style={styles.loadingContainer}>
                <Text style={[styles.loadingText, { color: tokens.statusError, marginBottom: 10 }]}>
                  加载正文失败：{error}
                </Text>
                <TouchableOpacity
                  onPress={retry}
                  style={[
                    styles.bottomActionBtn,
                    { backgroundColor: tokens.bgSubtle, borderColor: tokens.borderSubtle },
                  ]}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.bottomBtnText, { color: tokens.textPrimary }]}>
                    重新加载
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <ErrorBoundary>
                <RichContentRenderer
                  content={detail?.content || `<p>${articleSummary.snippet}</p>`}
                  fontSize={fontSize}
                  tokens={tokens}
                  coverImage={articleSummary.coverImage}
                />
              </ErrorBoundary>
            )}
          </View>

          {/* Bottom Actions Bar */}
          <View style={styles.bottomBar}>
            <TouchableOpacity
              onPress={handleOpenBrowser}
              style={[
                styles.bottomActionBtn,
                { backgroundColor: tokens.bgCard, borderColor: tokens.borderSubtle },
              ]}
              activeOpacity={0.7}
            >
              <ExternalLink size={15} color={tokens.accent} style={{ marginRight: 6 }} />
              <Text style={[styles.bottomBtnText, { color: tokens.accent }]}>
                在浏览器中打开原网页
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onToggleRead}
              style={[
                styles.bottomActionBtn,
                { backgroundColor: tokens.bgCard, borderColor: tokens.borderSubtle },
              ]}
              activeOpacity={0.7}
            >
              {isRead ? (
                <Circle size={15} color={tokens.textPrimary} style={{ marginRight: 6 }} />
              ) : (
                <CheckCircle2 size={15} color={tokens.accent} style={{ marginRight: 6 }} />
              )}
              <Text style={[styles.bottomBtnText, { color: tokens.textPrimary }]}>
                {isRead ? '标记为未读' : '标记为已读'}
              </Text>
            </TouchableOpacity>
          </View>
          </Pressable>
        </ScrollView>

        {/* Floating Bottom Control Capsule (Click to toggle on / off) */}
        {showBottomBar && (
          <View
            style={[
              styles.bottomFloatingBar,
              {
                bottom: Math.max(insets.bottom, 12) + 8,
                backgroundColor: tokens.bgSurface,
                borderColor: tokens.borderSubtle,
              },
            ]}
          >
            {/* A- */}
            <TouchableOpacity
              onPress={() => handleUpdateFontSize(-2)}
              style={styles.floatingActionBtn}
              activeOpacity={0.7}
            >
              <Text style={[styles.floatingBtnText, { color: tokens.textPrimary }]}>A-</Text>
            </TouchableOpacity>

            {/* A+ */}
            <TouchableOpacity
              onPress={() => handleUpdateFontSize(2)}
              style={styles.floatingActionBtn}
              activeOpacity={0.7}
            >
              <Text style={[styles.floatingBtnText, { color: tokens.textPrimary }]}>A+</Text>
            </TouchableOpacity>

            <View style={[styles.floatingDivider, { backgroundColor: tokens.borderSubtle }]} />

            {/* Star toggle */}
            <TouchableOpacity
              onPress={onToggleStar}
              style={styles.floatingActionBtn}
              activeOpacity={0.7}
            >
              <Star
                size={18}
                color={isStarred ? tokens.statusWarning : tokens.textPrimary}
                fill={isStarred ? tokens.statusWarning : 'none'}
                strokeWidth={2}
              />
            </TouchableOpacity>

            {/* Read toggle */}
            <TouchableOpacity
              onPress={onToggleRead}
              style={styles.floatingActionBtn}
              activeOpacity={0.7}
            >
              {isRead ? (
                <CheckCircle2 size={18} color={tokens.accent} strokeWidth={2} />
              ) : (
                <Circle size={18} color={tokens.textMuted} strokeWidth={2} />
              )}
            </TouchableOpacity>

            <View style={[styles.floatingDivider, { backgroundColor: tokens.borderSubtle }]} />

            {/* Share */}
            <TouchableOpacity
              onPress={handleShare}
              style={styles.floatingActionBtn}
              activeOpacity={0.7}
            >
              <Share2 size={18} color={tokens.textPrimary} strokeWidth={2} />
            </TouchableOpacity>

            {/* Open Browser */}
            <TouchableOpacity
              onPress={handleOpenBrowser}
              style={styles.floatingActionBtn}
              activeOpacity={0.7}
            >
              <ExternalLink size={18} color={tokens.textPrimary} strokeWidth={2} />
            </TouchableOpacity>
          </View>
        )}
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  navbar: {
    height: 52,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderBottomWidth: 1,
  },
  feedBrandPill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    maxWidth: 95,
  },
  feedBrandText: {
    fontSize: 11,
    fontWeight: '700',
  },
  progressPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    borderWidth: 1,
  },
  progressPillText: {
    fontSize: 11,
    fontWeight: '700',
    fontFamily: 'monospace',
  },
  bottomFloatingBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    height: 52,
    borderRadius: 26,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 8,
    zIndex: 30,
  },
  floatingActionBtn: {
    flex: 1,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
  floatingIcon: {
    fontSize: 16,
    fontWeight: '600',
  },
  floatingDivider: {
    width: 1,
    height: 20,
    marginHorizontal: 2,
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  toolCircleBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  toolBtnText: {
    fontSize: 11,
    fontWeight: '700',
  },
  toolIcon: {
    fontSize: 14,
    fontWeight: '600',
  },
  progressTrack: {
    width: '100%',
    height: 2,
    backgroundColor: 'transparent',
  },
  progressBar: {
    height: 2,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 12,
    paddingBottom: 40,
  },
  headerCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  feedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  feedBadge: {
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  readTimeText: {
    fontSize: 11,
    fontWeight: '500',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 30,
    marginBottom: 10,
    letterSpacing: -0.3,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  author: {
    fontSize: 12,
    fontWeight: '500',
  },
  metaSeparator: {
    marginHorizontal: 8,
    fontSize: 12,
  },
  metaDate: {
    fontSize: 12,
  },
  contentCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  loadingContainer: {
    paddingVertical: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 13,
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginTop: 16,
  },
  bottomActionBtn: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomBtnText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
