// Cache general
const cache = new Map<string, { data: unknown; timestamp: number }>();
const CACHE_EXPIRATION = 60 * 60 * 1000; // 1 hora

// Headers que simulan un navegador real
const BROWSER_HEADERS: Record<string, string> = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
  Accept:
    'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
  'Accept-Language': 'es-ES,es;q=0.9,en-US;q=0.8,en;q=0.7',
  'Cache-Control': 'no-cache',
  'Sec-Fetch-Dest': 'document',
  'Sec-Fetch-Mode': 'navigate',
  'Sec-Fetch-Site': 'none',
  'Upgrade-Insecure-Requests': '1',
};

export function normalizarNombreAnime(nombre: string): string {
  return nombre
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function obtenerDeCache<T>(clave: string): T | null {
  const item = cache.get(clave);
  if (!item) return null;

  if (Date.now() - item.timestamp > CACHE_EXPIRATION) {
    cache.delete(clave);
    return null;
  }

  return item.data as T;
}

export function guardarEnCache<T>(clave: string, data: T): void {
  cache.set(clave, {
    data,
    timestamp: Date.now(),
  });
}

export async function obtenerHtml(
  url: string,
  headers: Record<string, string> = {}
): Promise<string> {
  const response = await fetch(url, {
    headers: {
      ...BROWSER_HEADERS,
      Referer: `${new URL(url).origin}/`,
      ...headers,
    },
    signal: AbortSignal.timeout(25000),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} en ${url}`);
  }

  return response.text();
}
