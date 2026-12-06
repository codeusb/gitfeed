import { UserSettings } from '../types';
import {
  getLocalReadIds,
  getLocalStarredIds,
  markMultipleArticlesRead,
  toggleArticleStarred,
} from '../db';
import { syncStateWithGitHub, type SyncResult } from '../../../shared/services/githubSync';

export type { RemoteState } from '../types';

export class SyncService {
  static async syncWithGitHub(settings: UserSettings): Promise<SyncResult> {
    return syncStateWithGitHub(
      {
        githubToken: settings.githubToken,
        githubRepo: settings.githubRepo,
        commitLabel: 'chore: sync reading state',
      },
      {
        getLocalReadIds,
        getLocalStarredIds,
        markMultipleArticlesRead,
        toggleArticleStarred,
      }
    );
  }
}
