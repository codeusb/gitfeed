import { RemoteState } from '../types';
import { base64DecodeUtf8, base64EncodeUtf8 } from '../utils/base64';
import { requestResponse } from '../utils/httpClient';

export interface SyncStorageAdapter {
  getLocalReadIds: () => Promise<Set<string>>;
  getLocalStarredIds: () => Promise<Set<string>>;
  markMultipleArticlesRead: (ids: string[]) => Promise<void>;
  toggleArticleStarred: (id: string, isStarred: boolean) => Promise<void>;
}

export interface GitHubSyncOptions {
  githubToken: string;
  githubRepo: string;
  commitLabel?: string;
}

export interface SyncResult {
  success: boolean;
  message: string;
  newReadCount: number;
}

/**
 * 基于 GitHub Contents API 的多端阅读状态双向合并同步引擎。
 * 支持 409 并发冲突自动拉取重试。
 */
export async function syncStateWithGitHub(
  options: GitHubSyncOptions,
  adapter: SyncStorageAdapter
): Promise<SyncResult> {
  const token = (options.githubToken || '').trim();
  const repo = (options.githubRepo || '').trim().replace(/^https?:\/\/github\.com\//, '').replace(/\/+$/, '');

  if (!token || !repo) {
    return {
      success: false,
      message: '请先配置 GitHub Token 与仓库名',
      newReadCount: 0,
    };
  }

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github.v3+json',
    Authorization: `Bearer ${token}`,
  };
  const apiUrl = `https://api.github.com/repos/${repo}/contents/data/state.json`;

  try {
    let fileSha: string | null = null;
    let remoteState: RemoteState = {
      version: 1,
      lastUpdated: new Date().toISOString(),
      readIds: [],
      starredIds: [],
    };

    const getResp = await requestResponse(apiUrl, { headers });
    if (getResp.status === 200) {
      const fileData = await getResp.json();
      fileSha = fileData?.sha || null;
      const decodedContent = base64DecodeUtf8(fileData?.content || '');
      if (decodedContent.trim()) {
        remoteState = JSON.parse(decodedContent);
      }
    } else if (getResp.status === 404) {
      fileSha = null;
    } else if (getResp.status === 401 || getResp.status === 403) {
      throw new Error('GitHub Token 鉴权失效或权限不足，请检查设置');
    } else {
      const errJson = await getResp.json().catch(() => ({}));
      throw new Error(errJson?.message || `GitHub API 错误: ${getResp.status}`);
    }

    const [localReadSet, localStarredSet] = await Promise.all([
      adapter.getLocalReadIds(),
      adapter.getLocalStarredIds(),
    ]);

    const remoteReadSet = new Set(remoteState.readIds || []);
    const remoteStarredSet = new Set(remoteState.starredIds || []);
    const mergedReadSet = new Set([...localReadSet, ...remoteReadSet]);
    const mergedStarredSet = new Set([...localStarredSet, ...remoteStarredSet]);

    const idsToMarkLocal: string[] = [];
    for (const id of remoteReadSet) {
      if (!localReadSet.has(id)) {
        idsToMarkLocal.push(id);
      }
    }
    if (idsToMarkLocal.length > 0) {
      await adapter.markMultipleArticlesRead(idsToMarkLocal);
    }

    for (const id of remoteStarredSet) {
      if (!localStarredSet.has(id)) {
        await adapter.toggleArticleStarred(id, true);
      }
    }

    const hasNewLocalData =
      mergedReadSet.size > remoteReadSet.size ||
      mergedStarredSet.size > remoteStarredSet.size ||
      fileSha === null;

    if (hasNewLocalData) {
      const commitPrefix = options.commitLabel || 'chore: sync reading state';
      let retries = 3;

      while (retries > 0) {
        const updatedPayload: RemoteState = {
          version: 1,
          lastUpdated: new Date().toISOString(),
          readIds: Array.from(mergedReadSet),
          starredIds: Array.from(mergedStarredSet),
        };

        const encodedContent = base64EncodeUtf8(JSON.stringify(updatedPayload, null, 2));
        const putBody: Record<string, unknown> = {
          message: `${commitPrefix} [skip ci] (${mergedReadSet.size} read)`,
          content: encodedContent,
        };
        if (fileSha) {
          putBody.sha = fileSha;
        }

        const putResp = await requestResponse(apiUrl, {
          method: 'PUT',
          headers: {
            ...headers,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(putBody),
        });

        if (putResp.ok) {
          break;
        }

        if (putResp.status === 409 && retries > 1) {
          retries--;
          const reGet = await requestResponse(apiUrl, { headers });
          if (reGet.status === 200) {
            const fileData = await reGet.json();
            fileSha = fileData?.sha || null;
            const latestRemote: RemoteState = JSON.parse(base64DecodeUtf8(fileData?.content || ''));
            (latestRemote.readIds || []).forEach((id) => mergedReadSet.add(id));
            (latestRemote.starredIds || []).forEach((id) => mergedStarredSet.add(id));
            continue;
          }
        }

        const putErr = await putResp.json().catch(() => ({}));
        throw new Error(putErr?.message || `更新远端同步状态失败: ${putResp.status}`);
      }
    }

    return {
      success: true,
      message: '同步完成',
      newReadCount: idsToMarkLocal.length,
    };
  } catch (e: any) {
    return {
      success: false,
      message: e?.message || '同步失败',
      newReadCount: 0,
    };
  }
}
