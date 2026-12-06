export type {
  Category,
  Feed,
  Attachment,
  ArticleSummary,
  ArticleDetail,
  FeedStatusRecord,
  FeedStats,
  ThemeMode,
  FilterMode,
  SelectionType,
  ViewSelection,
  RemoteState,
  BaseAppSettings,
} from '../../shared/types';

import type { BaseAppSettings } from '../../shared/types';

export interface MobileSettings extends BaseAppSettings {
  fontSize: 'sm' | 'md' | 'lg';
}
