export type HttpErrorCode = 'TIMEOUT' | 'ABORTED' | 'NETWORK_ERROR' | 'UNAUTHORIZED' | 'HTTP_ERROR';

export class HttpError extends Error {
  readonly code: HttpErrorCode;
  readonly status?: number;
  readonly url: string;

  constructor(message: string, code: HttpErrorCode, url: string, status?: number) {
    super(message);
    this.name = 'HttpError';
    this.code = code;
    this.url = url;
    this.status = status;
  }
}

export interface RequestOptions extends RequestInit {
  timeoutMs?: number;
}

const DEFAULT_TIMEOUT_MS = 15000;

type UnauthorizedHandler = (url: string, status: number) => void;
let unauthorizedHandler: UnauthorizedHandler | null = null;

/**
 * 注册全局 401 鉴权失效处理回调。
 */
export function setUnauthorizedHandler(handler: UnauthorizedHandler | null): void {
  unauthorizedHandler = handler;
}

/**
 * 统一 HTTP 请求封装层：集中处理超时控制、外部取消信号与标准错误分类。
 */
export async function requestResponse(url: string, options: RequestOptions = {}): Promise<Response> {
  const { timeoutMs = DEFAULT_TIMEOUT_MS, signal: externalSignal, ...fetchOptions } = options;

  const controller = new AbortController();
  let timedOut = false;

  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      throw new HttpError('Request aborted', 'ABORTED', url);
    }
    externalSignal.addEventListener('abort', onExternalAbort, { once: true });
  }

  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  try {
    const resp = await fetch(url, {
      ...fetchOptions,
      signal: controller.signal,
    });
    if (resp.status === 401) {
      unauthorizedHandler?.(url, resp.status);
    }
    return resp;
  } catch (err: any) {
    if (timedOut) {
      throw new HttpError(`请求超时 (${timeoutMs}ms)`, 'TIMEOUT', url);
    }
    if (err?.name === 'AbortError' || externalSignal?.aborted) {
      throw new HttpError('请求已取消', 'ABORTED', url);
    }
    throw new HttpError(err?.message || '网络请求失败', 'NETWORK_ERROR', url);
  } finally {
    clearTimeout(timer);
    externalSignal?.removeEventListener('abort', onExternalAbort);
  }
}

export async function requestJson<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const resp = await requestResponse(url, options);
  if (!resp.ok) {
    const code: HttpErrorCode = resp.status === 401 ? 'UNAUTHORIZED' : 'HTTP_ERROR';
    throw new HttpError(`HTTP ${resp.status} ${resp.statusText}`.trim(), code, url, resp.status);
  }
  const contentType = resp.headers.get('content-type') || '';
  if (contentType.includes('text/html')) {
    throw new HttpError(
      '数据源返回了 HTML 页面而非 JSON 数据，请检查数据源地址或静态资源配置',
      'HTTP_ERROR',
      url,
      resp.status
    );
  }
  try {
    return (await resp.json()) as T;
  } catch {
    throw new HttpError('数据解析失败，响应内容不是有效的 JSON 格式', 'HTTP_ERROR', url, resp.status);
  }
}
