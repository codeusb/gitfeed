import { useState, useEffect, useCallback } from 'react';
import { UserSettings } from '../types';
import { SyncService } from '../services/syncService';

export interface SyncStatusState {
  loading: boolean;
  success?: boolean;
  message?: string;
}

/**
 * 设置弹窗表单状态与手动同步逻辑 Hook。
 */
export function useSettingsModal(
  isOpen: boolean,
  settings: UserSettings,
  onSaveSettings: (settings: UserSettings) => void,
  onClose: () => void,
  onSyncComplete?: (newReadCount: number) => void
) {
  const [formData, setFormData] = useState<UserSettings>({ ...settings });
  const [syncStatus, setSyncStatus] = useState<SyncStatusState>({ loading: false });

  useEffect(() => {
    if (isOpen) {
      setFormData({ ...settings });
      setSyncStatus({ loading: false });
    }
  }, [isOpen, settings]);

  const handleSave = useCallback(() => {
    onSaveSettings(formData);
    onClose();
  }, [formData, onSaveSettings, onClose]);

  const handleManualSync = useCallback(async () => {
    if (syncStatus.loading) return;
    setSyncStatus({ loading: true });
    onSaveSettings(formData);

    const res = await SyncService.syncWithGitHub(formData);
    setSyncStatus({
      loading: false,
      success: res.success,
      message: res.message,
    });
    if (res.success && onSyncComplete) {
      onSyncComplete(res.newReadCount);
    }
  }, [formData, syncStatus.loading, onSaveSettings, onSyncComplete]);

  return {
    formData,
    setFormData,
    syncStatus,
    handleSave,
    handleManualSync,
  };
}
