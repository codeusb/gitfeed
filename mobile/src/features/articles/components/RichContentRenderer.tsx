import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Linking,
  ScrollView,
  Dimensions,
  Modal,
  Platform,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { ThemeTokens } from '../../../theme';
import { X, ExternalLink, Play } from 'lucide-react-native';
import {
  decodeHtmlEntities,
  parseInlineTokens,
  parseContentToBlocks,
  type ContentBlock,
  type OverviewCategory,
  type TableRow,
} from '../util';
import { isSafeHttpUrl } from '../../../../../shared/utils/url';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

function openSafeExternalUrl(rawUrl?: string | null) {
  if (isSafeHttpUrl(rawUrl)) {
    Linking.openURL(rawUrl!.trim());
  }
}

interface RichContentRendererProps {
  content: string;
  fontSize?: number;
  tokens: ThemeTokens;
  coverImage?: string | null;
}

/** Preserved pre-HIG reader tokens so Markdown/rich-content rendering stays identical. */
const LEGACY_READER_TOKENS_LIGHT: ThemeTokens = {
  isDark: false,
  bgPage: '#F1F4F7',
  bgSurface: '#FFFFFF',
  bgCard: '#FFFFFF',
  bgCardRead: '#F1F4F7',
  bgSubtle: '#0536590C',
  bgInput: '#FFFFFF',
  borderSubtle: '#05365919',
  borderMuted: '#878D95',
  textPrimary: '#0A1317',
  textSecondary: '#445564',
  textMuted: '#4E606F',
  accent: '#EB6E00',
  accentHover: '#E9690B',
  accentSubtle: '#F2790233',
  accentContrast: '#FFFFFF',
  statusBar: 'dark-content',
  statusSuccess: '#0D8626',
  statusWarning: '#E9AF08',
  statusError: '#E3193B',
  statusInfo: '#0064E0',
};

const LEGACY_READER_TOKENS_DARK: ThemeTokens = {
  isDark: true,
  bgPage: '#111112',
  bgSurface: '#1F1F22',
  bgCard: '#1F1F22',
  bgCardRead: '#1111127F',
  bgSubtle: '#FFFFFF0C',
  bgInput: '#111112',
  borderSubtle: '#F2F4F619',
  borderMuted: '#666A70',
  textPrimary: '#DFE2E5',
  textSecondary: '#B0B5BB',
  textMuted: '#AAAFB5',
  accent: '#FB8C00',
  accentHover: '#FDB876',
  accentSubtle: '#F2790233',
  accentContrast: '#FFFFFF',
  statusBar: 'light-content',
  statusSuccess: '#0D8626',
  statusWarning: '#F2C00B',
  statusError: '#F5394F',
  statusInfo: '#0064E0',
};

// -------------------------------------------------------------
// Component: Fullscreen Lightbox Modal
// -------------------------------------------------------------
interface LightboxModalProps {
  visible: boolean;
  images: { src: string; alt?: string }[];
  initialIndex: number;
  tokens: ThemeTokens;
  onClose: () => void;
}

const LightboxModal: React.FC<LightboxModalProps> = ({
  visible,
  images,
  initialIndex,
  tokens,
  onClose,
}) => {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    setIndex(initialIndex);
  }, [initialIndex]);

  if (!visible || images.length === 0) return null;

  const current = images[index] || images[0];

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.lightboxContainer}>
        <View style={styles.lightboxHeader}>
          <Text style={styles.lightboxCounter}>
            {images.length > 1 ? `${index + 1} / ${images.length}` : '图片预览'}
          </Text>
          <TouchableOpacity onPress={onClose} style={styles.lightboxCloseBtn} activeOpacity={0.8}>
            <X size={20} color="#ffffff" />
          </TouchableOpacity>
        </View>

        <View style={styles.lightboxImageWrap}>
          <Image
            source={{ uri: current.src }}
            style={styles.lightboxImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.lightboxFooter}>
          {Boolean(current.alt) ? (
            <Text style={styles.lightboxAltText} numberOfLines={2}>
              {current.alt}
            </Text>
          ) : null}

          <View style={styles.lightboxControlsRow}>
            {images.length > 1 ? (
              <View style={styles.lightboxNavRow}>
                <TouchableOpacity
                  disabled={index <= 0}
                  onPress={() => setIndex((i) => Math.max(0, i - 1))}
                  style={[styles.lightboxNavBtn, index <= 0 && { opacity: 0.3 }]}
                >
                  <Text style={styles.lightboxNavBtnText}>‹</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  disabled={index >= images.length - 1}
                  onPress={() => setIndex((i) => Math.min(images.length - 1, i + 1))}
                  style={[styles.lightboxNavBtn, index >= images.length - 1 && { opacity: 0.3 }]}
                >
                  <Text style={styles.lightboxNavBtnText}>›</Text>
                </TouchableOpacity>
              </View>
            ) : null}

            <TouchableOpacity
              onPress={() => openSafeExternalUrl(current.src)}
              style={styles.lightboxOpenBtn}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <ExternalLink size={13} color="#ffffff" style={{ marginRight: 5 }} />
                <Text style={styles.lightboxOpenText}>查看原图</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

// -------------------------------------------------------------
// Component: Single Article Image
// -------------------------------------------------------------
const ArticleImage: React.FC<{
  src: string;
  alt?: string;
  tokens: ThemeTokens;
  onOpenLightbox: (src: string, alt?: string) => void;
}> = ({ src, alt, tokens, onOpenLightbox }) => {
  const [aspectRatio, setAspectRatio] = useState<number>(16 / 9);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!src || src.startsWith('data:')) return;
    try {
      const safeUrl = src.includes('%') ? src : encodeURI(src);
      Image.getSize(
        safeUrl,
        (w, h) => {
          if (w > 0 && h > 0) {
            setAspectRatio(Math.min(2.5, Math.max(0.65, w / h)));
          }
        },
        () => setError(true)
      );
    } catch {
      setError(true);
    }
  }, [src]);

  if (error || !src) return null;

  if (src.includes('shields.io') || src.includes('badge')) {
    return (
      <View style={styles.badgeContainer}>
        <Image source={{ uri: src }} style={styles.badgeImage} resizeMode="contain" />
      </View>
    );
  }

  const hasCaption = Boolean(alt && alt.trim().length > 0 && !alt.startsWith('http'));

  return (
    <TouchableOpacity
      activeOpacity={0.92}
      onPress={() => onOpenLightbox(src, alt)}
      style={[
        styles.singleImageCard,
        {
          borderColor: tokens.borderSubtle,
          backgroundColor: tokens.bgSubtle,
        },
      ]}
    >
      <Image
        source={{ uri: src }}
        style={[styles.singleImage, { aspectRatio }]}
        resizeMode="contain"
      />
      {hasCaption ? (
        <View style={[styles.captionBox, { borderTopColor: tokens.borderSubtle }]}>
          <Text style={[styles.captionText, { color: tokens.textMuted }]}>{alt}</Text>
        </View>
      ) : null}
      <View style={[styles.imageZoomBadge, { backgroundColor: 'rgba(0,0,0,0.5)' }]}>
        <Text style={styles.imageZoomText}>查看大图</Text>
      </View>
    </TouchableOpacity>
  );
};

// -------------------------------------------------------------
// Component: Multi-Image Horizontal Gallery
// -------------------------------------------------------------
const ArticleImageGallery: React.FC<{
  images: { src: string; alt?: string }[];
  tokens: ThemeTokens;
  onOpenLightbox: (index: number) => void;
}> = ({ images, tokens, onOpenLightbox }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const cardWidth = SCREEN_WIDTH - 64;

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = e.nativeEvent.contentOffset.x;
    const idx = Math.round(x / cardWidth);
    if (idx !== currentIndex && idx >= 0 && idx < images.length) {
      setCurrentIndex(idx);
    }
  };

  const scrollTo = (idx: number) => {
    if (idx >= 0 && idx < images.length) {
      scrollRef.current?.scrollTo({ x: idx * cardWidth, animated: true });
      setCurrentIndex(idx);
    }
  };

  return (
    <View style={styles.galleryContainer} onStartShouldSetResponder={() => true}>
      <ScrollView
        ref={scrollRef}
        horizontal
        nestedScrollEnabled={true}
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        snapToInterval={cardWidth}
        decelerationRate="fast"
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentContainerStyle={styles.galleryScrollContent}
      >
        {images.map((item, idx) => (
          <TouchableOpacity
            key={idx}
            activeOpacity={0.92}
            onPress={() => onOpenLightbox(idx)}
            style={[
              styles.galleryCard,
              {
                width: cardWidth,
                borderColor: tokens.borderSubtle,
                backgroundColor: tokens.bgSubtle,
              },
            ]}
          >
            <Image
              source={{ uri: item.src }}
              style={styles.galleryImage}
              resizeMode="contain"
            />
            {Boolean(item.alt) ? (
              <View style={[styles.captionBox, { borderTopColor: tokens.borderSubtle }]}>
                <Text style={[styles.captionText, { color: tokens.textMuted }]} numberOfLines={1}>
                  {item.alt}
                </Text>
              </View>
            ) : null}
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.galleryControls}>
        <TouchableOpacity
          disabled={currentIndex <= 0}
          onPress={() => scrollTo(currentIndex - 1)}
          style={[
            styles.galleryButton,
            { backgroundColor: tokens.bgSubtle },
            currentIndex <= 0 && { opacity: 0.3 },
          ]}
        >
          <Text style={[styles.galleryButtonText, { color: tokens.textPrimary }]}>‹</Text>
        </TouchableOpacity>

        <View
          style={[
            styles.galleryCountBadge,
            { backgroundColor: tokens.bgSubtle, borderColor: tokens.borderSubtle },
          ]}
        >
          <Text style={[styles.galleryCountText, { color: tokens.textSecondary }]}>
            {currentIndex + 1} / {images.length}
          </Text>
        </View>

        <TouchableOpacity
          disabled={currentIndex >= images.length - 1}
          onPress={() => scrollTo(currentIndex + 1)}
          style={[
            styles.galleryButton,
            { backgroundColor: tokens.bgSubtle },
            currentIndex >= images.length - 1 && { opacity: 0.3 },
          ]}
        >
          <Text style={[styles.galleryButtonText, { color: tokens.textPrimary }]}>›</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// -------------------------------------------------------------
// Component: Hero Video / Media Player Card
// -------------------------------------------------------------
const HeroVideoCard: React.FC<{
  video: { youtubeUrl?: string; bilibiliUrl?: string; title?: string };
  coverImage?: string | null;
  tokens: ThemeTokens;
}> = ({ video, coverImage, tokens }) => {
  const [platform, setPlatform] = useState<'youtube' | 'bilibili'>('youtube');

  const primaryUrl =
    platform === 'youtube'
      ? video.youtubeUrl || video.bilibiliUrl
      : video.bilibiliUrl || video.youtubeUrl;

  const handleOpenVideo = () => {
    if (primaryUrl) {
      Linking.openURL(primaryUrl);
    }
  };

  return (
    <View
      style={[
        styles.heroVideoCard,
        {
          borderColor: tokens.borderSubtle,
          backgroundColor: tokens.bgSubtle,
        },
      ]}
    >
      <View style={styles.heroVideoFrame}>
        {Boolean(coverImage) ? (
          <Image source={{ uri: coverImage! }} style={styles.heroVideoCover} resizeMode="cover" />
        ) : (
          <View style={[styles.heroVideoCover, { backgroundColor: '#18181b' }]} />
        )}

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleOpenVideo}
          style={styles.heroPlayOverlay}
        >
          <View style={[styles.heroPlayCircle, { backgroundColor: '#e11d48' }]}>
            <Play size={24} color="#ffffff" fill="#ffffff" style={{ marginLeft: 2 }} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleOpenVideo}
          style={styles.heroTopRightBadge}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <ExternalLink size={12} color="#ffffff" style={{ marginRight: 4 }} />
            <Text style={styles.heroTopRightText}>前往平台观看</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={[styles.heroVideoToolbar, { borderTopColor: tokens.borderSubtle }]}>
        <View style={styles.heroPlatformSwitchRow}>
          {Boolean(video.youtubeUrl) ? (
            <TouchableOpacity
              onPress={() => setPlatform('youtube')}
              style={[
                styles.heroPlatformBtn,
                platform === 'youtube' && {
                  backgroundColor: tokens.accent,
                },
                platform !== 'youtube' && {
                  backgroundColor: tokens.bgSubtle,
                },
              ]}
            >
              <Text
                style={[
                  styles.heroPlatformBtnText,
                  {
                    color: platform === 'youtube' ? '#ffffff' : tokens.textSecondary,
                  },
                ]}
              >
                YouTube
              </Text>
            </TouchableOpacity>
          ) : null}

          {Boolean(video.bilibiliUrl) ? (
            <TouchableOpacity
              onPress={() => setPlatform('bilibili')}
              style={[
                styles.heroPlatformBtn,
                platform === 'bilibili' && {
                  backgroundColor: tokens.accent,
                },
                platform !== 'bilibili' && {
                  backgroundColor: tokens.bgSubtle,
                },
              ]}
            >
              <Text
                style={[
                  styles.heroPlatformBtnText,
                  {
                    color: platform === 'bilibili' ? '#ffffff' : tokens.textSecondary,
                  },
                ]}
              >
                哔哩哔哩
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>

        <TouchableOpacity onPress={handleOpenVideo} style={styles.heroWatchDirectBtn}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={[styles.heroWatchDirectText, { color: tokens.accent, marginRight: 4 }]}>
              立即播放
            </Text>
            <ExternalLink size={13} color={tokens.accent} />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// -------------------------------------------------------------
// Component: Issue Overview Card (TOC / 概览) with Full Font Scaling
// -------------------------------------------------------------
const IssueOverviewCard: React.FC<{
  categories: OverviewCategory[];
  fontSize: number;
  tokens: ThemeTokens;
}> = ({ categories, fontSize, tokens }) => {
  return (
    <View
      style={[
        styles.overviewContainer,
        {
          borderColor: tokens.borderSubtle,
          backgroundColor: tokens.bgSurface,
        },
      ]}
    >
      <View style={styles.overviewHeaderRow}>
        <Text style={[styles.overviewMainTitle, { color: tokens.textPrimary, fontSize: fontSize * 1.25 }]}>
          概览
        </Text>
        <View style={[styles.overviewBadge, { backgroundColor: tokens.accentSubtle }]}>
          <Text style={[styles.overviewBadgeText, { color: tokens.accent, fontSize: Math.max(10, fontSize * 0.7) }]}>
            导读目录
          </Text>
        </View>
      </View>

      {categories.map((cat, catIdx) => (
        <View key={catIdx} style={styles.overviewCategorySection}>
          <Text style={[styles.overviewCategoryTitle, { color: tokens.textPrimary, fontSize: fontSize * 1.05 }]}>
            {cat.title}
          </Text>
          <View style={styles.overviewItemList}>
            {cat.items.map((item, itemIdx) => (
              <View key={itemIdx} style={styles.overviewItemRow}>
                <Text style={[styles.overviewBullet, { color: tokens.accent, fontSize: fontSize * 0.95 }]}>•</Text>
                <View style={styles.overviewItemContent}>
                  <Text style={[styles.overviewItemText, { color: tokens.textPrimary, fontSize: fontSize * 0.95, lineHeight: fontSize * 1.55 }]}>
                    {item.text}
                    {Boolean(item.link) ? (
                      <Text
                        style={[styles.overviewExternalArrow, { color: tokens.accent, fontSize: fontSize * 0.85 }]}
                        onPress={() => item.link && openSafeExternalUrl(item.link)}
                      >
                        {' '}
                        ↗
                      </Text>
                    ) : null}
                  </Text>
                </View>
                {Boolean(item.ref) ? (
                  <View
                    style={[
                      styles.overviewAnchorPill,
                      {
                        backgroundColor: tokens.accentSubtle,
                        borderColor: tokens.accent,
                      },
                    ]}
                  >
                    <Text style={[styles.overviewAnchorText, { color: tokens.accent, fontSize: Math.max(10, fontSize * 0.72) }]}>
                      {item.ref}
                    </Text>
                  </View>
                ) : null}
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
};

// -------------------------------------------------------------
// Component: Related Links Card (daily.juya.uk .event-related-links style)
// -------------------------------------------------------------
const RelatedLinksCard: React.FC<{
  links: { title?: string; url: string }[];
  fontSize: number;
  tokens: ThemeTokens;
}> = ({ links, fontSize, tokens }) => {
  return (
    <View style={styles.relatedLinksContainer}>
      <Text style={[styles.relatedTitle, { color: tokens.textSecondary, fontSize: fontSize * 0.9 }]}>
        相关链接：
      </Text>
      <View style={styles.relatedList}>
        {links.map((link, idx) => (
          <TouchableOpacity
            key={idx}
            activeOpacity={0.7}
            onPress={() => openSafeExternalUrl(link.url)}
            style={styles.relatedLinkRow}
          >
            <Text style={[styles.relatedBullet, { color: tokens.textMuted, fontSize: fontSize * 0.9 }]}>•</Text>
            <Text style={[styles.relatedLinkText, { color: tokens.accent, fontSize: fontSize * 0.85, lineHeight: fontSize * 1.45 }]}>
              {link.title || link.url}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

// -------------------------------------------------------------
// Main RichContentRenderer Component
// -------------------------------------------------------------
export const RichContentRenderer: React.FC<RichContentRendererProps> = ({
  content,
  fontSize = 16,
  tokens: externalTokens,
  coverImage,
}) => {
  const tokens = externalTokens.isDark
    ? LEGACY_READER_TOKENS_DARK
    : LEGACY_READER_TOKENS_LIGHT;
  const [lightboxState, setLightboxState] = useState<{
    visible: boolean;
    images: { src: string; alt?: string }[];
    index: number;
  }>({
    visible: false,
    images: [],
    index: 0,
  });

  const blocks = useMemo(() => {
    try {
      const parsed = parseContentToBlocks(content, coverImage);
      if (parsed.length > 0) return parsed;
      return [
        {
          type: 'paragraph' as const,
          text: content ? decodeHtmlEntities(content.replace(/<[^>]+>/g, '')) : '',
        },
      ];
    } catch (e) {
      console.warn('Failed to parse rich content:', e);
      return [
        {
          type: 'paragraph' as const,
          text: content ? decodeHtmlEntities(content.replace(/<[^>]+>/g, '')) : '',
        },
      ];
    }
  }, [content, coverImage]);

  const openLightbox = (images: { src: string; alt?: string }[], index: number = 0) => {
    setLightboxState({
      visible: true,
      images,
      index,
    });
  };

  const renderInline = (text: string, baseStyle: any) => {
    const tokensList = parseInlineTokens(text);
    return (
      <Text style={baseStyle}>
        {tokensList.map((token, idx) => {
          if (token.type === 'bold') {
            return (
              <Text key={idx} style={{ fontWeight: '700', color: tokens.textPrimary }}>
                {token.text}
              </Text>
            );
          }
          if (token.type === 'italic') {
            return (
              <Text key={idx} style={{ fontStyle: 'italic', color: tokens.textSecondary }}>
                {token.text}
              </Text>
            );
          }
          if (token.type === 'code') {
            return (
              <Text
                key={idx}
                style={[
                  styles.inlineCode,
                  {
                    backgroundColor: tokens.bgSubtle,
                    color: tokens.textPrimary,
                    borderColor: tokens.borderSubtle,
                    fontSize: fontSize * 0.88,
                  },
                ]}
              >
                {` ${token.text} `}
              </Text>
            );
          }
          if (token.type === 'link' && token.url) {
            return (
              <Text
                key={idx}
                style={[styles.inlineLink, { color: tokens.accent }]}
                onPress={() => {
                  if (token.url) {
                    Linking.canOpenURL(token.url).then((ok) => {
                      if (ok) Linking.openURL(token.url!);
                    });
                  }
                }}
              >
                {token.text}
              </Text>
            );
          }
          return <Text key={idx}>{token.text}</Text>;
        })}
      </Text>
    );
  };

  if (!blocks || blocks.length === 0) {
    return (
      <Text style={{ color: tokens.textSecondary, fontSize, lineHeight: fontSize * 1.7 }}>
        {decodeHtmlEntities(content.replace(/<[^>]+>/g, ''))}
      </Text>
    );
  }

  return (
    <View style={styles.container}>
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'video':
            return (
              <HeroVideoCard
                key={index}
                video={block}
                coverImage={coverImage}
                tokens={tokens}
              />
            );

          case 'overview':
            return (
              <IssueOverviewCard
                key={index}
                categories={block.categories}
                fontSize={fontSize}
                tokens={tokens}
              />
            );

          case 'heading': {
            const hFontSize =
              block.level === 1
                ? fontSize * 1.45
                : block.level === 2
                ? fontSize * 1.3
                : fontSize * 1.15;
            return (
              <View key={index} style={styles.headingBox}>
                <View style={styles.headingRow}>
                  <Text
                    style={[
                      styles.headingText,
                      {
                        fontSize: hFontSize,
                        lineHeight: hFontSize * 1.35,
                        color: tokens.textPrimary,
                        flex: 1,
                      },
                    ]}
                    onPress={() => {
                      if (block.link) openSafeExternalUrl(block.link);
                    }}
                  >
                    {block.text}
                    {Boolean(block.link) ? (
                      <Text style={{ color: tokens.accent, fontSize: hFontSize * 0.85 }}> ↗</Text>
                    ) : null}
                  </Text>
                  {Boolean(block.anchor) ? (
                    <View
                      style={[
                        styles.headingAnchorPill,
                        {
                          backgroundColor: tokens.accentSubtle,
                          borderColor: tokens.accent,
                        },
                      ]}
                    >
                      <Text style={[styles.headingAnchorText, { color: tokens.accent, fontSize: Math.max(10, fontSize * 0.72) }]}>
                        {block.anchor}
                      </Text>
                    </View>
                  ) : null}
                </View>
              </View>
            );
          }

          case 'image':
            return (
              <ArticleImage
                key={index}
                src={block.src}
                alt={block.alt}
                tokens={tokens}
                onOpenLightbox={(src, alt) => openLightbox([{ src, alt }], 0)}
              />
            );

          case 'image_gallery':
            return (
              <ArticleImageGallery
                key={index}
                images={block.images}
                tokens={tokens}
                onOpenLightbox={(idx) => openLightbox(block.images, idx)}
              />
            );

          case 'quote':
            return (
              <View
                key={index}
                style={[
                  styles.quoteBox,
                  {
                    borderColor: tokens.borderSubtle,
                    backgroundColor: tokens.bgSurface,
                  },
                ]}
              >
                {renderInline(block.text, {
                  fontSize: fontSize * 0.98,
                  lineHeight: fontSize * 1.75,
                  color: tokens.textPrimary,
                })}
              </View>
            );

          case 'code':
            return (
              <View
                key={index}
                style={[
                  styles.codeBox,
                  {
                    backgroundColor: tokens.bgSurface,
                    borderColor: tokens.borderSubtle,
                  },
                ]}
              >
                <View
                  style={[
                    styles.codeHeader,
                    {
                      borderBottomColor: tokens.borderSubtle,
                      backgroundColor: tokens.bgSubtle,
                    },
                  ]}
                >
                  <View style={styles.codeHeaderLeft}>
                    <Text
                      style={[
                        styles.codeBadge,
                        {
                          color: tokens.accent,
                          backgroundColor: tokens.accentSubtle,
                        },
                      ]}
                    >
                      {block.lang ? block.lang.toUpperCase() : 'CODE'}
                    </Text>
                  </View>
                </View>
                <ScrollView
                  horizontal
                  nestedScrollEnabled={true}
                  directionalLockEnabled={true}
                  showsHorizontalScrollIndicator={false}
                  overScrollMode="never"
                  bounces={false}
                  contentContainerStyle={styles.codeScrollContent}
                >
                  <Text
                    selectable={true}
                    style={[
                      styles.codeText,
                      {
                        color: tokens.textPrimary,
                        fontSize: Math.max(11, fontSize * 0.84),
                        lineHeight: Math.max(16, fontSize * 1.35),
                      },
                    ]}
                  >
                    {block.code}
                  </Text>
                </ScrollView>
              </View>
            );

          case 'table':
            return (
              <View
                key={index}
                style={[
                  styles.tableCard,
                  {
                    backgroundColor: tokens.bgSurface,
                    borderColor: tokens.borderSubtle,
                  },
                ]}
              >
                <ScrollView
                  horizontal
                  nestedScrollEnabled={true}
                  directionalLockEnabled={true}
                  showsHorizontalScrollIndicator={false}
                  overScrollMode="never"
                  bounces={false}
                >
                  <View style={styles.tableInner}>
                    {block.rows.map((row, rowIdx) => {
                      const isHeader = row.isHeader || rowIdx === 0;
                      const isLastRow = rowIdx === block.rows.length - 1;
                      return (
                        <View
                          key={rowIdx}
                          style={[
                            styles.tableRow,
                            {
                              backgroundColor: isHeader
                                ? tokens.bgSubtle
                                : rowIdx % 2 === 1
                                ? tokens.bgCard
                                : tokens.bgSurface,
                              borderBottomColor: tokens.borderSubtle,
                              borderBottomWidth: isLastRow ? 0 : 1,
                            },
                          ]}
                        >
                          {row.cells.map((cellText, cellIdx) => {
                            const isLastCell = cellIdx === row.cells.length - 1;
                            return (
                              <View
                                key={cellIdx}
                                style={[
                                  styles.tableCell,
                                  {
                                    borderRightColor: tokens.borderSubtle,
                                    borderRightWidth: isLastCell ? 0 : 1,
                                  },
                                ]}
                              >
                                {renderInline(cellText, {
                                  color: tokens.textPrimary,
                                  fontWeight: isHeader ? '600' : '400',
                                  fontSize: Math.max(12, fontSize * 0.88),
                                  lineHeight: Math.max(18, fontSize * 1.32),
                                })}
                              </View>
                            );
                          })}
                        </View>
                      );
                    })}
                  </View>
                </ScrollView>
              </View>
            );

          case 'list':
            return (
              <View key={index} style={styles.listBox}>
                {block.items.map((item, i) => (
                  <View key={i} style={styles.listItemRow}>
                    <Text style={[styles.listBullet, { color: tokens.accent, fontSize: fontSize * 0.95 }]}>
                      {block.ordered ? `${i + 1}.` : '•'}
                    </Text>
                    <View style={styles.listItemContent}>
                      {renderInline(item, {
                        fontSize: fontSize * 0.95,
                        lineHeight: fontSize * 1.65,
                        color: tokens.textPrimary,
                      })}
                    </View>
                  </View>
                ))}
              </View>
            );

          case 'related_links':
            return <RelatedLinksCard key={index} links={block.links} fontSize={fontSize} tokens={tokens} />;

          case 'hr':
            return (
              <View
                key={index}
                style={[styles.hrLine, { backgroundColor: tokens.borderSubtle }]}
              />
            );

          case 'paragraph':
          default:
            return (
              <View key={index} style={styles.paragraphBox}>
                {renderInline(block.text, {
                  fontSize,
                  lineHeight: fontSize * 1.75,
                  color: tokens.textPrimary,
                })}
              </View>
            );
        }
      })}

      {/* Lightbox Modal */}
      <LightboxModal
        visible={lightboxState.visible}
        images={lightboxState.images}
        initialIndex={lightboxState.index}
        tokens={tokens}
        onClose={() => setLightboxState({ visible: false, images: [], index: 0 })}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  paragraphBox: {
    marginBottom: 16,
  },
  headingBox: {
    marginTop: 24,
    marginBottom: 12,
  },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  headingText: {
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  headingAnchorPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  headingAnchorText: {
    fontWeight: '700',
    fontFamily: 'monospace',
  },
  inlineLink: {
    textDecorationLine: 'underline',
    fontWeight: '500',
  },
  inlineCode: {
    fontFamily: 'monospace',
    borderRadius: 4,
    borderWidth: 0.5,
  },
  quoteBox: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    marginVertical: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  codeBox: {
    borderWidth: 1,
    borderRadius: 14,
    marginVertical: 14,
    overflow: 'hidden',
  },
  codeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderBottomWidth: 1,
  },
  codeHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  codeBadge: {
    fontSize: 10,
    fontWeight: '700',
    fontFamily: 'monospace',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 8,
  },
  codeHeaderHint: {
    fontSize: 11,
    fontWeight: '500',
  },
  codeScrollContent: {
    padding: 12,
  },
  codeText: {
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  tableCard: {
    borderWidth: 1,
    borderRadius: 8,
    marginVertical: 16,
    overflow: 'hidden',
  },
  tableInner: {
    flexDirection: 'column',
  },
  tableRow: {
    flexDirection: 'row',
  },
  tableCell: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    justifyContent: 'center',
    minWidth: 100,
  },
  listBox: {
    marginVertical: 10,
    paddingLeft: 4,
  },
  listItemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  listBullet: {
    marginRight: 8,
    lineHeight: 24,
    fontWeight: '700',
  },
  listItemContent: {
    flex: 1,
  },
  hrLine: {
    height: 1,
    marginVertical: 24,
    width: '100%',
  },
  singleImageCard: {
    borderWidth: 1,
    borderRadius: 18,
    marginVertical: 16,
    overflow: 'hidden',
    alignItems: 'center',
  },
  singleImage: {
    width: '100%',
    maxHeight: 420,
  },
  captionBox: {
    width: '100%',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderTopWidth: 1,
  },
  captionText: {
    fontSize: 12,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  imageZoomBadge: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  imageZoomText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '600',
  },
  badgeContainer: {
    marginVertical: 4,
    marginRight: 6,
  },
  badgeImage: {
    height: 20,
    width: 80,
  },
  // Gallery styles
  galleryContainer: {
    marginVertical: 16,
  },
  galleryScrollContent: {
    gap: 12,
  },
  galleryCard: {
    borderWidth: 1,
    borderRadius: 18,
    overflow: 'hidden',
    height: 250,
  },
  galleryImage: {
    width: '100%',
    height: 210,
  },
  galleryControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    marginTop: 10,
  },
  galleryButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  galleryButtonText: {
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 20,
  },
  galleryCountBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    borderWidth: 1,
  },
  galleryCountText: {
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'monospace',
  },
  // Hero Video Card styles
  heroVideoCard: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
    marginVertical: 14,
  },
  heroVideoFrame: {
    width: '100%',
    aspectRatio: 16 / 9,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroVideoCover: {
    ...StyleSheet.absoluteFillObject,
  },
  heroPlayOverlay: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroPlayCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 5,
  },
  heroPlayTriangle: {
    color: '#ffffff',
    fontSize: 22,
    marginLeft: 3,
  },
  heroTopRightBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  heroTopRightText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '600',
  },
  heroVideoToolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopWidth: 1,
  },
  heroPlatformSwitchRow: {
    flexDirection: 'row',
    gap: 8,
  },
  heroPlatformBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  heroPlatformBtnText: {
    fontSize: 12,
    fontWeight: '600',
  },
  heroWatchDirectBtn: {
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  heroWatchDirectText: {
    fontSize: 12,
    fontWeight: '600',
  },
  // Overview TOC Card styles (daily.juya.uk)
  overviewContainer: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
    marginVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  overviewHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(150, 150, 150, 0.15)',
  },
  overviewMainTitle: {
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  overviewBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  overviewBadgeText: {
    fontWeight: '700',
  },
  overviewCategorySection: {
    marginBottom: 16,
  },
  overviewCategoryTitle: {
    fontWeight: '700',
    marginBottom: 10,
    marginTop: 4,
  },
  overviewItemList: {
    paddingLeft: 4,
  },
  overviewItemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
    gap: 8,
  },
  overviewBullet: {
    lineHeight: 22,
    fontWeight: '700',
  },
  overviewItemContent: {
    flex: 1,
  },
  overviewItemText: {
  },
  overviewExternalArrow: {
    fontWeight: '700',
  },
  overviewAnchorPill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  overviewAnchorText: {
    fontWeight: '700',
    fontFamily: 'monospace',
  },
  // Related Links styles (daily.juya.uk .event-related-links style)
  relatedLinksContainer: {
    marginVertical: 16,
    paddingTop: 10,
  },
  relatedTitle: {
    fontWeight: '700',
    marginBottom: 10,
  },
  relatedList: {
    paddingLeft: 4,
  },
  relatedLinkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
    gap: 8,
  },
  relatedBullet: {
    lineHeight: 20,
    fontWeight: '700',
  },
  relatedLinkText: {
    flex: 1,
    fontFamily: 'monospace',
    textDecorationLine: 'none',
  },
  // Lightbox Modal styles
  lightboxContainer: {
    flex: 1,
    backgroundColor: 'rgba(15, 15, 15, 0.96)',
    justifyContent: 'space-between',
  },
  lightboxHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
  },
  lightboxCounter: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'monospace',
  },
  lightboxCloseBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lightboxCloseText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  lightboxImageWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  lightboxImage: {
    width: '100%',
    height: '100%',
  },
  lightboxFooter: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 16,
  },
  lightboxAltText: {
    color: '#e4e4e7',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 14,
  },
  lightboxControlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lightboxNavRow: {
    flexDirection: 'row',
    gap: 16,
  },
  lightboxNavBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lightboxNavBtnText: {
    color: '#ffffff',
    fontSize: 24,
    lineHeight: 26,
    fontWeight: '700',
  },
  lightboxOpenBtn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  lightboxOpenText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '600',
  },
});
