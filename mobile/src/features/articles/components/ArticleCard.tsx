import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { ArticleSummary } from '../../../types';
import { useTheme } from '../../../theme';
import { Star, CheckCircle2, Circle } from 'lucide-react-native';
import { formatRelativeTime } from '../../../../../shared/utils/dateFormat';

interface ArticleCardProps {
  article: ArticleSummary;
  isRead: boolean;
  isStarred: boolean;
  onPress: () => void;
  onToggleRead: () => void;
  onToggleStar: () => void;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({
  article,
  isRead,
  isStarred,
  onPress,
  onToggleRead,
  onToggleStar,
}) => {
  const { tokens } = useTheme();
  const [imageError, setImageError] = React.useState(false);

  const isValidCover = Boolean(
    article.coverImage &&
    !imageError &&
    typeof article.coverImage === 'string' &&
    article.coverImage.startsWith('http') &&
    !article.coverImage.toLowerCase().endsWith('.svg') &&
    !article.coverImage.includes('shields.io') &&
    !article.coverImage.includes('/assets/icons/')
  );

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.container,
        {
          backgroundColor: isRead ? tokens.bgCardRead : tokens.bgCard,
          borderColor: tokens.borderSubtle,
          opacity: isRead ? 0.72 : 1,
        },
      ]}
    >
      {/* Top Meta */}
      <View style={styles.topMeta}>
        <View style={styles.leftMeta}>
          {!isRead && <View style={[styles.unreadDot, { backgroundColor: tokens.accent }]} />}
          <Text style={[styles.feedTitle, { color: tokens.textPrimary }]} numberOfLines={1}>
            {article.feedTitle}
          </Text>
          <Text style={[styles.dotSeparator, { color: tokens.textMuted }]}>•</Text>
          <Text style={[styles.timeText, { color: tokens.textSecondary }]}>{formatRelativeTime(article.publishedAt)}</Text>
        </View>

        <View style={styles.rightActions}>
          <TouchableOpacity onPress={onToggleStar} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }} activeOpacity={0.7}>
            <Star
              size={16}
              color={isStarred ? tokens.statusWarning : tokens.textMuted}
              fill={isStarred ? tokens.statusWarning : 'none'}
              strokeWidth={2}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onToggleRead}
            style={{ marginLeft: 12 }}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            activeOpacity={0.7}
          >
            {isRead ? (
              <CheckCircle2 size={16} color={tokens.textMuted} strokeWidth={2} />
            ) : (
              <Circle size={16} color={tokens.accent} strokeWidth={2} />
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Title & Body */}
      <View style={styles.contentRow}>
        <View style={styles.textColumn}>
          <Text
            style={[
              styles.title,
              { color: isRead ? tokens.textSecondary : tokens.textPrimary },
              isRead && styles.titleRead,
            ]}
            numberOfLines={2}
          >
            {article.title}
          </Text>
          <Text style={[styles.snippet, { color: tokens.textMuted }]} numberOfLines={2}>
            {article.snippet}
          </Text>
        </View>

        {isValidCover ? (
          <Image
            source={{ uri: article.coverImage! }}
            style={[styles.thumbnail, { backgroundColor: tokens.bgSubtle, borderColor: tokens.borderSubtle }]}
            resizeMode="cover"
            onError={() => setImageError(true)}
          />
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 12,
    marginVertical: 5,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  topMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  leftMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 10,
  },
  unreadDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  feedTitle: {
    fontSize: 12,
    fontWeight: '700',
    maxWidth: 160,
  },
  dotSeparator: {
    marginHorizontal: 6,
    fontSize: 10,
  },
  timeText: {
    fontSize: 11,
    fontVariant: ['tabular-nums'],
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 15,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  textColumn: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
    marginBottom: 4,
    letterSpacing: -0.2,
  },
  titleRead: {
    fontWeight: '400',
  },
  snippet: {
    fontSize: 12.5,
    lineHeight: 18,
  },
  thumbnail: {
    width: 68,
    height: 68,
    borderRadius: 14,
    borderWidth: 1,
  },
});
