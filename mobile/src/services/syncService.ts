import { MobileSettings } from '../types';
import { Storage } from '../storage';
import { syncStateWithGitHub, type SyncResult } from '../../../shared/services/githubSync';

export { base64EncodeUtf8, base64DecodeUtf8 } from '../../../shared/utils/base64';

export class MobileSyncService {
  static async syncWithGitHub(settings: MobileSettings): Promise<SyncResult> {
    return syncStateWithGitHub(
      {
        githubToken: settings.githubToken,
        githubRepo: settings.githubRepo,
        commitLabel: 'chore: mobile sync reading state',
      },
      {
        getLocalReadIds: () => Storage.getReadIds(),
        getLocalStarredIds: () => Storage.getStarredIds(),
        markMultipleArticlesRead: (ids) => Storage.markMultipleRead(ids),
        toggleArticleStarred: (id, isStarred) => Storage.toggleStar(id, isStarred),
      }
    );
  }
}
