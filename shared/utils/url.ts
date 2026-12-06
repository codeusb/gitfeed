/**
 * 校验是否为安全的 http(s) 外部链接。
 */
export function isSafeHttpUrl(rawUrl?: string | null): boolean {
  if (!rawUrl) return false;
  return /^https?:\/\//i.test(rawUrl.trim());
}
