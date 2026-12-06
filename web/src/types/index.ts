export type {
  Category,
  Feed,
  Attachment,
  ArticleSummary,
  ArticleDetail,
  FeedStatusRecord,
  FeedStats,
  ColorPalette,
  ThemeMode,
  FilterMode,
  SelectionType,
  ViewSelection,
  RemoteState,
  BaseAppSettings,
} from '../../../shared/types';

import type { BaseAppSettings } from '../../../shared/types';

export interface UserSettings extends BaseAppSettings {
  fontFamily: 'sans' | 'serif';
  fontSize: 'sm' | 'md' | 'lg' | 'xl';
}
