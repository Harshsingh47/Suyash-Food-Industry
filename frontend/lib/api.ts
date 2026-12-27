const RAW_API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
const API_BASE_URL = RAW_API_URL.replace(/\/+$/, '');

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

const RETRYABLE_STATUSES = new Set([408, 429, 500, 502, 503, 504]);

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchApi<T = any>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = `${API_BASE_URL}${cleanEndpoint}`;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('sfi_admin_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  const method = (options.method || 'GET').toUpperCase();
  const isMutationOrAuth = method !== 'GET' || Boolean(headers['Authorization']);

  const fetchOptions: RequestInit = {
    ...options,
    headers,
  };

  if (options.cache) {
    fetchOptions.cache = options.cache;
  } else if (isMutationOrAuth) {
    fetchOptions.cache = 'no-store';
  } else if (!(options as any)?.next) {
    (fetchOptions as any).next = { revalidate: 120 };
  }

  const maxAttempts = method === 'GET' ? 3 : 1;
  let lastError: any = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const attemptOptions: RequestInit = {
        ...fetchOptions,
        signal:
          options.signal ||
          (typeof AbortSignal !== 'undefined' && 'timeout' in AbortSignal
            ? AbortSignal.timeout(8000)
            : undefined),
      };

      let res: Response;
      try {
        res = await fetch(url, attemptOptions);
      } catch (netErr: any) {
        if (url.includes('localhost') && typeof window === 'undefined') {
          const fallbackUrl = url.replace('localhost', '127.0.0.1');
          res = await fetch(fallbackUrl, attemptOptions);
        } else {
          throw netErr;
        }
      }

      if (!res.ok) {
        const err = await res.json().catch(() => ({ message: res.statusText }));
        const apiErr = new ApiError(
          err.message || `Request failed with status ${res.status}`,
          res.status
        );
        if (method === 'GET' && RETRYABLE_STATUSES.has(res.status) && attempt < maxAttempts) {
          lastError = apiErr;
          await delay(300 * attempt);
          continue;
        }
        throw apiErr;
      }

      const json = await res.json();
      if (
        typeof window !== 'undefined' &&
        method !== 'GET' &&
        headers['Authorization'] &&
        !cleanEndpoint.startsWith('/auth/')
      ) {
        fetch('/api/revalidate', {
          method: 'POST',
          headers: { Authorization: headers['Authorization'] },
        }).catch(() => null);
      }
      return json;
    } catch (error: any) {
      lastError = error;
      if (error instanceof ApiError && !RETRYABLE_STATUSES.has(error.status)) {
        throw error;
      }
      if (attempt < maxAttempts) {
        await delay(300 * attempt);
        continue;
      }
    }
  }

  console.error(`API Error on ${url}:`, lastError?.message || lastError);
  throw lastError;
}

export function buildWhatsAppUrl(phone: string, text: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}
