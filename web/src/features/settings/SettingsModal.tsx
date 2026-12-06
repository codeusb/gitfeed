import React from 'react';
import { X, Save, RefreshCw, Key, Database, Sliders, CheckCircle2, AlertCircle, Moon, Sun, Laptop } from 'lucide-react';
import { UserSettings, ThemeMode, ColorPalette } from '../../types';
import { useSettingsModal } from './useSettingsModal';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: UserSettings;
  onSaveSettings: (settings: UserSettings) => void;
  onSyncComplete?: (newReadCount: number) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onSaveSettings,
  onSyncComplete,
}) => {
  const { formData, setFormData, syncStatus, handleSave, handleManualSync } = useSettingsModal(
    isOpen,
    settings,
    onSaveSettings,
    onClose,
    onSyncComplete
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-modal flex items-center justify-center p-4 bg-theme-overlay backdrop-blur-md animate-in fade-in duration-fast">
      <div className="w-full max-w-lg bg-theme-modal rounded-container shadow-high border border-theme-border-subtle overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-theme-border-subtle flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <Sliders className="w-5 h-5 text-theme-accent" />
            <h2 className="text-base font-bold text-theme-text-primary tracking-tight">系统与同步设置</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-element text-theme-text-muted hover:text-theme-text-primary hover:bg-theme-subtle transition-all duration-fast"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm">
          {/* Section 1: Data Source */}
          <div className="space-y-2.5">
            <div className="flex items-center space-x-2 text-theme-text-primary font-semibold">
              <Database className="w-4 h-4 text-theme-accent" />
              <span>数据源加速地址 (CDN / Pages)</span>
            </div>
            <p className="text-xs text-theme-text-secondary leading-relaxed">
              国内网络环境下可将仓库连接到 Cloudflare Pages，并在此填入分配的域名（例如 <code className="bg-theme-subtle px-1.5 py-0.5 rounded-inner font-mono text-xs">https://gitfeed.pages.dev/data</code>）。留空则使用默认相对路径 <code className="bg-theme-subtle px-1.5 py-0.5 rounded-inner font-mono text-xs">./data</code>。
            </p>
            <input
              type="text"
              placeholder="默认相对路径: ./data"
              value={formData.dataSourceUrl}
              onChange={(e) => setFormData({ ...formData, dataSourceUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-element bg-theme-input border border-theme-border-subtle text-xs text-theme-text-primary focus:border-theme-accent focus:ring-1 focus:ring-theme-accent/40 focus:outline-none transition-all duration-fast"
            />
          </div>

          <div className="h-[1px] bg-theme-border-subtle" />

          {/* Section 2: Git-as-Backend Sync */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-theme-text-primary font-semibold">
              <Key className="w-4 h-4 text-theme-accent" />
              <span>多设备已读同步 (Git-as-Backend)</span>
            </div>
            <p className="text-xs text-theme-text-secondary leading-relaxed">
              无需自建或购买数据库，通过 GitHub Fine-grained PAT 读写本仓库的 <code className="bg-theme-subtle px-1.5 py-0.5 rounded-inner font-mono text-xs">data/state.json</code> 实现全平台无缝已读同步。
            </p>

            <div className="space-y-3">
              <div>
                <label className="text-xs text-theme-text-secondary block mb-1 font-medium">
                  GitHub 仓库 (格式: 用户名/仓库名)
                </label>
                <input
                  type="text"
                  placeholder="例如: yourname/gitfeed"
                  value={formData.githubRepo}
                  onChange={(e) => setFormData({ ...formData, githubRepo: e.target.value })}
                  className="w-full px-3 py-2 rounded-element bg-theme-input border border-theme-border-subtle text-xs text-theme-text-primary focus:border-theme-accent focus:ring-1 focus:ring-theme-accent/40 focus:outline-none transition-all duration-fast"
                />
                <p className="text-xs text-theme-text-muted mt-1">
                  提示：Web 端与移动端填写的仓库名必须完全相同，才能共享同一个同步状态。
                </p>
              </div>

              <div>
                <label className="text-xs text-theme-text-secondary block mb-1 font-medium">
                  GitHub Personal Access Token (仅需当前仓库 contents:write 权限)
                </label>
                <input
                  type="password"
                  placeholder="github_pat_..."
                  value={formData.githubToken}
                  onChange={(e) => setFormData({ ...formData, githubToken: e.target.value })}
                  className="w-full px-3 py-2 rounded-element bg-theme-input border border-theme-border-subtle text-xs text-theme-text-primary focus:border-theme-accent focus:ring-1 focus:ring-theme-accent/40 focus:outline-none font-mono transition-all duration-fast"
                />
                <p className="text-xs text-theme-text-muted mt-1">
                  提示：Web 端与移动端可填入完全相同的 PAT，两端享有后台自动双向静默同步。
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleManualSync}
                  disabled={syncStatus.loading || !formData.githubToken || !formData.githubRepo}
                  className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-element text-xs font-semibold bg-theme-subtle hover:bg-theme-subtle-hover text-theme-text-primary disabled:opacity-40 transition-all duration-fast"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${syncStatus.loading ? 'animate-spin' : ''}`} />
                  <span>立即同步远程已读状态</span>
                </button>

                {syncStatus.message && (
                  <span className={`text-xs flex items-center gap-1 font-medium ${
                    syncStatus.success ? 'text-theme-success' : 'text-theme-error'
                  }`}>
                    {syncStatus.success ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                    {syncStatus.message}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="h-[1px] bg-theme-border-subtle" />

          {/* Section 3: Appearance & Tokenized Palette */}
          <div className="space-y-4">
            <span className="text-theme-text-primary font-semibold block">外观与颜色色系 (Astryx Tokens)</span>

            {/* Mode selection */}
            <div>
              <label className="text-xs text-theme-text-secondary block mb-2 font-medium">
                显示模式 (Theme Mode)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {([
                  { id: 'dark', label: '深色模式', icon: Moon },
                  { id: 'light', label: '浅色模式', icon: Sun },
                  { id: 'system', label: '跟随系统', icon: Laptop },
                ] as { id: ThemeMode; label: string; icon: typeof Moon }[]).map((m) => {
                  const IconComp = m.icon;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, theme: m.id })}
                      className={`py-2 px-3 rounded-element text-xs font-semibold border inline-flex items-center justify-center gap-1.5 transition-all duration-fast ${
                        formData.theme === m.id
                          ? 'border-theme-accent bg-theme-accent-subtle text-theme-accent'
                          : 'border-theme-border-subtle bg-theme-subtle/50 text-theme-text-secondary hover:text-theme-text-primary'
                      }`}
                    >
                      <IconComp className="w-3.5 h-3.5" />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Palette selection */}
            <div>
              <label className="text-xs text-theme-text-secondary block mb-2 font-medium">
                强调色系 (Accent Palette)
              </label>
              <div className="grid grid-cols-5 gap-2">
                {([
                  { id: 'orange', name: '暖橙', color: '#EB6E00' },
                  { id: 'blue', name: '蔚蓝', color: '#0064E0' },
                  { id: 'purple', name: '极光紫', color: '#5B08D8' },
                  { id: 'green', name: '翡翠绿', color: '#0D8626' },
                  { id: 'monochrome', name: '黑白', color: '#0A1317' },
                ] as { id: ColorPalette; name: string; color: string }[]).map((p) => {
                  const isSelected = (formData.palette || 'orange') === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, palette: p.id })}
                      className={`flex flex-col items-center gap-1.5 p-2 rounded-element border transition-all duration-fast ${
                        isSelected
                          ? 'border-theme-accent bg-theme-subtle'
                          : 'border-theme-border-subtle hover:bg-theme-subtle/50'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full border border-theme-border-subtle shadow-low"
                        style={{ backgroundColor: p.color }}
                      />
                      <span className="text-xs font-medium text-theme-text-primary">
                        {p.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="h-[1px] bg-theme-border-subtle" />

          {/* Section 4: Reader Preferences */}
          <div className="space-y-3">
            <span className="text-theme-text-primary font-semibold block">阅读器偏好</span>

            <div className="flex items-center justify-between">
              <span className="text-xs text-theme-text-secondary">打开文章时自动标记已读</span>
              <input
                type="checkbox"
                checked={formData.autoMarkReadOnOpen}
                onChange={(e) => setFormData({ ...formData, autoMarkReadOnOpen: e.target.checked })}
                className="w-4 h-4 accent-theme-accent rounded-inner focus:ring-theme-accent focus:ring-offset-0"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-theme-border-subtle bg-theme-subtle/50 flex items-center justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-element text-xs font-semibold text-theme-text-secondary hover:bg-theme-subtle transition-all duration-fast"
          >
            取消
          </button>
          <button
            onClick={handleSave}
            className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-element text-xs font-semibold bg-theme-accent hover:bg-theme-accent-hover text-theme-accent-contrast shadow-low transition-all duration-fast ease-astryx"
          >
            <Save className="w-3.5 h-3.5" />
            <span>保存设置</span>
          </button>
        </div>
      </div>
    </div>
  );
};
