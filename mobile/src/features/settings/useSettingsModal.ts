import { useState, useEffect, useCallback } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MobileSettings } from '../../types';
import { Storage } from '../../storage';
import { MobileSyncService } from '../../services';
import { UpdateService } from './updateService';
import { DEFAULT_GITHUB_REPO } from '../../constant';

const KEY_FONT_SIZE = '@gitfeed_reader_font_size';

/**
 * 移动端设置弹窗表单、同步与更新检查逻辑 Hook。
 */
export function useSettingsModal(
  visible: boolean,
  settings: MobileSettings,
  onUpdateSettings: (settings: MobileSettings) => void,
  onClose: () => void
) {
  const [formData, setFormData] = useState<MobileSettings>({ ...settings });
  const [syncing, setSyncing] = useState(false);
  const [checkingUpdate, setCheckingUpdate] = useState(false);
  const [readerFontSize, setReaderFontSize] = useState<number>(16);

  useEffect(() => {
    if (visible) {
      setFormData({ ...settings });
      AsyncStorage.getItem(KEY_FONT_SIZE).then((val) => {
        if (val) {
          const num = Number(val);
          if (num >= 12 && num <= 26) setReaderFontSize(num);
        }
      });
    }
  }, [visible, settings]);

  const handleSelectFontSize = useCallback(async (size: number) => {
    setReaderFontSize(size);
    await AsyncStorage.setItem(KEY_FONT_SIZE, String(size));
  }, []);

  const handleSave = useCallback(async () => {
    await Storage.saveSettings(formData);
    onUpdateSettings(formData);
    Alert.alert('设置已保存', '配置已成功更新');
    onClose();
  }, [formData, onUpdateSettings, onClose]);

  const handleSyncNow = useCallback(async () => {
    if (syncing) return;
    setSyncing(true);
    try {
      await Storage.saveSettings(formData);
      onUpdateSettings(formData);
      const res = await MobileSyncService.syncWithGitHub(formData);
      Alert.alert(res.success ? '同步成功' : '同步失败', res.message);
    } finally {
      setSyncing(false);
    }
  }, [syncing, formData, onUpdateSettings]);

  const handleCheckUpdate = useCallback(async () => {
    if (checkingUpdate) return;
    setCheckingUpdate(true);
    try {
      await UpdateService.checkForUpdates(formData.githubRepo || DEFAULT_GITHUB_REPO, false);
    } finally {
      setCheckingUpdate(false);
    }
  }, [checkingUpdate, formData.githubRepo]);

  return {
    formData,
    setFormData,
    syncing,
    checkingUpdate,
    readerFontSize,
    handleSelectFontSize,
    handleSave,
    handleSyncNow,
    handleCheckUpdate,
  };
}
