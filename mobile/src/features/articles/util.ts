/**
 * 移动端富文本 HTML 解析器与内联 Token 提取工具。
 */

export function decodeHtmlEntities(str: string): string {
  if (!str) return '';
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&#x2F;/g, '/')
    .replace(/&nbsp;/g, ' ')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&hellip;/g, '…')
    .replace(/&#(\d+);/g, (_, dec) => {
      try {
        return String.fromCharCode(Number(dec));
      } catch {
        return '';
      }
    });
}

export interface InlineToken {
  type: 'text' | 'bold' | 'italic' | 'code' | 'link';
  text: string;
  url?: string;
}

export function parseInlineTokens(text: string): InlineToken[] {
  if (!text) return [];

  const tokens: InlineToken[] = [];
  const tagPattern =
    /(<a\s+[^>]*href=["']([^"']+)["'][^>]*>(.*?)<\/a>)|(<strong[^>]*>(.*?)<\/strong>)|(<b[^>]*>(.*?)<\/b>)|(<em[^>]*>(.*?)<\/em>)|(<i[^>]*>(.*?)<\/i>)|(<code[^>]*>(.*?)<\/code>)|(\[(.*?)\]\((.*?)\))|(\*\*(.*?)\*\*)|(\*(.*?)\*)|(`(.*?)`)/gi;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tagPattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      const plain = text.slice(lastIndex, match.index);
      if (plain) {
        tokens.push({ type: 'text', text: decodeHtmlEntities(plain) });
      }
    }

    if (match[1]) {
      tokens.push({
        type: 'link',
        url: match[2],
        text: decodeHtmlEntities(match[3].replace(/<[^>]+>/g, '')),
      });
    } else if (match[4] || match[6]) {
      const inner = match[5] || match[7];
      tokens.push({ type: 'bold', text: decodeHtmlEntities(inner.replace(/<[^>]+>/g, '')) });
    } else if (match[8] || match[10]) {
      const inner = match[9] || match[11];
      tokens.push({ type: 'italic', text: decodeHtmlEntities(inner.replace(/<[^>]+>/g, '')) });
    } else if (match[12]) {
      tokens.push({ type: 'code', text: decodeHtmlEntities(match[13].replace(/<[^>]+>/g, '')) });
    } else if (match[14]) {
      tokens.push({ type: 'link', text: decodeHtmlEntities(match[15]), url: match[16] });
    } else if (match[17]) {
      tokens.push({ type: 'bold', text: decodeHtmlEntities(match[18]) });
    } else if (match[19]) {
      tokens.push({ type: 'italic', text: decodeHtmlEntities(match[20]) });
    } else if (match[21]) {
      tokens.push({ type: 'code', text: decodeHtmlEntities(match[22]) });
    }

    lastIndex = tagPattern.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push({ type: 'text', text: decodeHtmlEntities(text.slice(lastIndex)) });
  }

  return tokens;
}

export interface OverviewItem {
  text: string;
  link?: string;
  ref?: string;
}

export interface OverviewCategory {
  title: string;
  items: OverviewItem[];
}

export interface TableRow {
  isHeader: boolean;
  cells: string[];
}

export type ContentBlock =
  | { type: 'video'; youtubeUrl?: string; bilibiliUrl?: string; title?: string }
  | { type: 'overview'; categories: OverviewCategory[] }
  | { type: 'heading'; level: number; text: string; anchor?: string; link?: string }
  | { type: 'paragraph'; text: string }
  | { type: 'image'; src: string; alt?: string }
  | { type: 'image_gallery'; images: { src: string; alt?: string }[] }
  | { type: 'code'; code: string; lang?: string }
  | { type: 'table'; rows: TableRow[] }
  | { type: 'quote'; text: string }
  | { type: 'list'; items: string[]; ordered: boolean }
  | { type: 'related_links'; links: { title?: string; url: string }[] }
  | { type: 'hr' };

export function parseContentToBlocks(raw: string, coverImage?: string | null): ContentBlock[] {
  if (!raw) return [];

  let cleaned = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  cleaned = cleaned.replace(/<(script|style|noscript)[^>]*>[\s\S]*?<\/\1>/gi, '');
  cleaned = cleaned.replace(/<\/?(source|picture)[^>]*>/gi, '');

  const rawBlocks: ContentBlock[] = [];

  // 1. Detect Hero Video Block
  const videoRegex =
    /<(?:p|section)[^>]*>[\s\S]*?(?:视频版|Video|视频)[\s\S]*?<a\s+[^>]*href=["']([^"']*(?:youtube|youtu\.be)[^"']*)["'][^>]*>[\s\S]*?<\/a>[\s\S]*?<a\s+[^>]*href=["']([^"']*(?:bilibili)[^"']*)["'][^>]*>[\s\S]*?<\/a>[\s\S]*?<\/(?:p|section)>/i;
  const videoMatch = cleaned.match(videoRegex);
  if (videoMatch) {
    rawBlocks.push({
      type: 'video',
      youtubeUrl: videoMatch[1],
      bilibiliUrl: videoMatch[2],
    });
    cleaned = cleaned.replace(videoMatch[0], '');
  }

  // 2. Detect Overview Card
  const overviewRegex = /<h2[^>]*>(?:概览|Overview|目录)<\/h2>([\s\S]*?)(?=<hr|<h2|$)/i;
  const overviewMatch = cleaned.match(overviewRegex);
  if (overviewMatch) {
    const overviewContent = overviewMatch[1];
    const categories: OverviewCategory[] = [];
    const catRegex = /<h3[^>]*>([\s\S]*?)<\/h3>([\s\S]*?)(?=<h3|$)/gi;
    let catMatch: RegExpExecArray | null;

    while ((catMatch = catRegex.exec(overviewContent)) !== null) {
      const catTitle = decodeHtmlEntities(catMatch[1].replace(/<[^>]+>/g, '').trim());
      const catBody = catMatch[2];
      const items: OverviewItem[] = [];

      const liRegex = /<li[^>]*>([\s\S]*?)<\/li>/gi;
      let liMatch: RegExpExecArray | null;
      while ((liMatch = liRegex.exec(catBody)) !== null) {
        const liHtml = liMatch[1];
        const linkMatch = liHtml.match(/<a\s+[^>]*href=["']([^"']+)["'][^>]*>(?:↗|&nearr;)?<\/a>/i);
        const refMatch = liHtml.match(/(?:<code>|&lt;code&gt;)?#(\d+)(?:<\/code>|&lt;\/code&gt;)?/i);

        const cleanText = liHtml
          .replace(/<a\s+[^>]*href=["'][^"']+["'][^>]*>(?:↗|&nearr;)?<\/a>/gi, '')
          .replace(/(?:<code>|&lt;code&gt;)?#\d+(?:<\/code>|&lt;\/code&gt;)?/gi, '')
          .replace(/<[^>]+>/g, '')
          .trim();

        items.push({
          text: decodeHtmlEntities(cleanText),
          link: linkMatch ? linkMatch[1] : undefined,
          ref: refMatch ? `#${refMatch[1]}` : undefined,
        });
      }

      if (items.length > 0) {
        categories.push({ title: catTitle, items });
      }
    }

    if (categories.length > 0) {
      rawBlocks.push({ type: 'overview', categories });
      cleaned = cleaned.replace(overviewMatch[0], '');
    }
  }

  // 3. Strip container wrappers
  cleaned = cleaned.replace(/<\/?(div|section|article|main|details|summary)[^>]*>/gi, '');

  // 4. Tag-based block parser
  const blockRegex =
    /<(h[1-6]|blockquote|pre|ul|ol|p|table)([^>]*)>([\s\S]*?)<\/\1>|<img\s+([^>]*)\/?>|<hr\s*\/?>/gi;

  let match: RegExpExecArray | null;
  while ((match = blockRegex.exec(cleaned)) !== null) {
    const tagName = match[1] ? match[1].toLowerCase() : null;
    const tagAttrs = match[2] || '';
    const inner = match[3] || '';
    const isHr = match[0].toLowerCase().startsWith('<hr');
    const isImg = match[0].toLowerCase().startsWith('<img');

    if (isImg) {
      const srcMatch = match[0].match(/src=["']([^"']+)["']/i);
      const altMatch = match[0].match(/alt=["']([^"']*)["']/i);
      const heightMatch = match[0].match(/height=["']?(\d+)/i);
      const widthMatch = match[0].match(/width=["']?(\d+)/i);
      const h = heightMatch ? parseInt(heightMatch[1], 10) : 0;
      const w = widthMatch ? parseInt(widthMatch[1], 10) : 0;
      const src = srcMatch ? srcMatch[1] : '';

      const isSmallIcon =
        (h > 0 && h <= 48) ||
        (w > 0 && w <= 48) ||
        src.includes('/icons/') ||
        src.includes('link.png') ||
        src.includes('badge') ||
        src.includes('shields.io');

      if (src && !isSmallIcon && !src.startsWith('data:image/svg')) {
        rawBlocks.push({ type: 'image', src, alt: altMatch ? altMatch[1] : undefined });
      }
    } else if (isHr) {
      rawBlocks.push({ type: 'hr' });
    } else if (tagName && tagName.startsWith('h')) {
      const level = parseInt(tagName[1], 10) || 2;
      const refMatch = inner.match(/(?:<code>|&lt;code&gt;)?#(\d+)(?:<\/code>|&lt;\/code&gt;)?/i);
      const aMatch = inner.match(/<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/i);
      const cleanText = inner
        .replace(/(?:<code>|&lt;code&gt;)?#\d+(?:<\/code>|&lt;\/code&gt;)?/gi, '')
        .replace(/<[^>]+>/g, '')
        .trim();
      if (cleanText) {
        rawBlocks.push({
          type: 'heading',
          level,
          text: decodeHtmlEntities(cleanText),
          anchor: refMatch ? `#${refMatch[1]}` : undefined,
          link: aMatch ? aMatch[1] : undefined,
        });
      }
    } else if (tagName === 'blockquote') {
      const cleanQuote = inner.replace(/<[^>]+>/g, '').trim();
      if (cleanQuote) {
        rawBlocks.push({ type: 'quote', text: decodeHtmlEntities(cleanQuote) });
      }
    } else if (tagName === 'pre') {
      const cleanCode = inner.replace(/<[^>]+>/g, '').replace(/^\n+|\s+$/g, '');
      rawBlocks.push({ type: 'code', code: decodeHtmlEntities(cleanCode) });
    } else if (tagName === 'table') {
      const rows: TableRow[] = [];
      const trRegex = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
      let trM: RegExpExecArray | null;
      while ((trM = trRegex.exec(inner)) !== null) {
        const cells: string[] = [];
        let isHeader = false;
        const cellRegex = /<(td|th)[^>]*>([\s\S]*?)<\/\1>/gi;
        let cellM: RegExpExecArray | null;
        while ((cellM = cellRegex.exec(trM[1])) !== null) {
          if (cellM[1].toLowerCase() === 'th') {
            isHeader = true;
          }
          cells.push(cellM[2].trim());
        }
        if (cells.length > 0) {
          rows.push({ isHeader, cells });
        }
      }
      if (rows.length > 0) {
        rawBlocks.push({ type: 'table', rows });
      }
    } else if (tagName === 'ul' || tagName === 'ol') {
      if (
        tagAttrs.includes('event-related-links') ||
        inner.includes('event-related-links') ||
        inner.includes('http')
      ) {
        const links: { title?: string; url: string }[] = [];
        const aRegex = /<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
        let aM: RegExpExecArray | null;
        while ((aM = aRegex.exec(inner)) !== null) {
          links.push({
            url: aM[1],
            title: decodeHtmlEntities(aM[2].replace(/<[^>]+>/g, '').trim()),
          });
        }
        if (links.length > 0) {
          rawBlocks.push({ type: 'related_links', links });
        } else {
          const items = extractListItems(inner);
          if (items.length > 0) rawBlocks.push({ type: 'list', items, ordered: tagName === 'ol' });
        }
      } else {
        const items = extractListItems(inner);
        if (items.length > 0) rawBlocks.push({ type: 'list', items, ordered: tagName === 'ol' });
      }
    } else if (tagName === 'p') {
      const imgM = inner.match(/<img\s+([^>]*)\/?>/i);
      if (imgM) {
        const imgAttrs = imgM[1];
        const srcM = imgAttrs.match(/src=["']([^"']+)["']/i);
        const altM = imgAttrs.match(/alt=["']([^"']*)["']/i);
        const heightM = imgAttrs.match(/height=["']?(\d+)/i);
        const widthM = imgAttrs.match(/width=["']?(\d+)/i);
        const h = heightM ? parseInt(heightM[1], 10) : 0;
        const w = widthM ? parseInt(widthM[1], 10) : 0;
        const src = srcM ? srcM[1] : '';

        const isSmallIcon =
          (h > 0 && h <= 48) ||
          (w > 0 && w <= 48) ||
          src.includes('/icons/') ||
          src.includes('link.png') ||
          src.includes('badge') ||
          src.includes('shields.io');

        const hasOtherContent = inner.replace(/<img\s+[^>]*\/?>/gi, '').trim().length > 0;

        if (isSmallIcon || hasOtherContent) {
          let cleanP = inner.replace(/<img\s+[^>]*src=["'][^"']*link\.png["'][^>]*\/?>/gi, '');
          cleanP = cleanP.replace(/<img\s+[^>]*alt=["']([^"']+)["'][^>]*\/?>/gi, '$1 ');
          cleanP = cleanP.replace(/<img\s+[^>]*\/?>/gi, '');
          cleanP = cleanP.trim();
          if (cleanP && cleanP.replace(/<[^>]+>/g, '').trim().length > 0) {
            rawBlocks.push({ type: 'paragraph', text: cleanP });
          }
        } else if (src && !src.startsWith('data:image/svg')) {
          rawBlocks.push({ type: 'image', src, alt: altM ? altMatchFallback(altM[1]) : undefined });
        }
      } else if (!inner.includes('相关链接')) {
        const cleanP = inner.trim();
        if (cleanP && cleanP.replace(/<[^>]+>/g, '').trim().length > 0) {
          rawBlocks.push({ type: 'paragraph', text: cleanP });
        }
      }
    }
  }

  // 5. Merge Adjacent Images into Multi-Image Gallery
  const finalBlocks: ContentBlock[] = [];
  let pendingImages: { src: string; alt?: string }[] = [];

  const flushImages = () => {
    if (pendingImages.length === 1) {
      finalBlocks.push({
        type: 'image',
        src: pendingImages[0].src,
        alt: pendingImages[0].alt,
      });
    } else if (pendingImages.length > 1) {
      finalBlocks.push({
        type: 'image_gallery',
        images: [...pendingImages],
      });
    }
    pendingImages = [];
  };

  for (const block of rawBlocks) {
    if (block.type === 'image') {
      if (coverImage && finalBlocks.length === 0 && block.src.includes(coverImage.slice(-20))) {
        continue;
      }
      pendingImages.push({ src: block.src, alt: block.alt });
    } else {
      flushImages();
      finalBlocks.push(block);
    }
  }
  flushImages();

  return finalBlocks;
}

function extractListItems(inner: string): string[] {
  const items: string[] = [];
  const liRegex = /<li[^>]*>([\s\S]*?)<\/li>/gi;
  let liM: RegExpExecArray | null;
  while ((liM = liRegex.exec(inner)) !== null) {
    const t = liM[1].replace(/<[^>]+>/g, '').trim();
    if (t) items.push(decodeHtmlEntities(t));
  }
  return items;
}

function altMatchFallback(val: string): string | undefined {
  return val || undefined;
}
