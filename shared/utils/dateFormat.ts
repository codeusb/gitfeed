/**
 * 格式化相对时间（刚刚 / Xm 前 / Xh 前 / 昨天 / Xd 前 / 短日期）。
 */
export function formatRelativeTime(dateStr?: string): string {
  if (!dateStr) return '';
  try {
    const pubDate = new Date(dateStr);
    const ts = pubDate.getTime();
    if (Number.isNaN(ts)) return '';
    const diffMs = Date.now() - ts;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return '刚刚';
    if (diffMins < 60) return `${diffMins}m 前`;
    if (diffHours < 24) return `${diffHours}h 前`;
    if (diffDays === 1) return '昨天';
    if (diffDays < 7) return `${diffDays}d 前`;
    return pubDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  } catch {
    return '';
  }
}

/**
 * 格式化文章发布时间（月日 + 时分，可选年份）。
 */
export function formatPubDate(dateStr?: string, includeYear = false): string {
  if (!dateStr) return '';
  try {
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleString(undefined, {
      ...(includeYear ? { year: 'numeric' } : {}),
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}
