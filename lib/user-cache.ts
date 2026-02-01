// lib/user-cache.ts - Cache en memoria para datos de usuario
interface CachedUser {
  data: any;
  expiresAt: number;
}

const userCache = new Map<string, CachedUser>();

const CACHE_TTL = 60 * 60 * 1000; // 1 hora en milisegundos

export function getCachedUser(token: string): any | null {
  const cached = userCache.get(token);

  if (!cached) {
    return null;
  }

  // Verificar si expiró
  if (Date.now() > cached.expiresAt) {
    userCache.delete(token);
    return null;
  }

  return cached.data;
}

export function setCachedUser(token: string, userData: any): void {
  userCache.set(token, {
    data: userData,
    expiresAt: Date.now() + CACHE_TTL,
  });
}

export function clearCachedUser(token: string): void {
  userCache.delete(token);
}

export function clearAllCache(): void {
  userCache.clear();
}
