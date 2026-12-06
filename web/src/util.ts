import DOMPurify from 'dompurify';

const SAFE_URL_PROTOCOLS = new Set(['http:', 'https:', 'mailto:']);

/**
 * 校验并净化外部链接 URL，阻止 javascript:/data: 等危险协议。
 */
export function sanitizeUrl(rawUrl?: string | null): string {
  if (!rawUrl) return '#';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '#';

  if (trimmed.startsWith('/') || trimmed.startsWith('./') || trimmed.startsWith('#')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (SAFE_URL_PROTOCOLS.has(parsed.protocol.toLowerCase())) {
      return trimmed;
    }
  } catch {
    // 非法 URL 一律降级为不可跳转占位
  }

  return '#';
}

let hooksRegistered = false;

function ensurePurifyHooks() {
  if (hooksRegistered) return;
  hooksRegistered = true;

  DOMPurify.addHook('afterSanitizeAttributes', (node) => {
    if (node.tagName === 'A') {
      const href = node.getAttribute('href');
      if (href) {
        node.setAttribute('href', sanitizeUrl(href));
      }
      node.setAttribute('target', '_blank');
      node.setAttribute('rel', 'noopener noreferrer');
    }
    if (node.tagName === 'IMG') {
      const src = node.getAttribute('src');
      if (src) {
        const safeSrc = sanitizeUrl(src);
        if (safeSrc === '#') {
          node.removeAttribute('src');
        }
      }
      node.setAttribute('loading', 'lazy');
    }
  });
}

/**
 * 对不可信的第三方 RSS HTML 内容进行 XSS 过滤。
 */
export function sanitizeHtml(dirtyHtml: string): string {
  ensurePurifyHooks();
  return DOMPurify.sanitize(dirtyHtml, {
    USE_PROFILES: { html: true },
    FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'textarea', 'button'],
    FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover', 'onfocus', 'onblur'],
  });
}
