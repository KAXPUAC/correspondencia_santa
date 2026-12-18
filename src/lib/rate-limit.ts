interface RateLimitEntry {
    count: number;
    resetAt: number;
}

declare global {
    var __santaRateLimitMap: Map<string, RateLimitEntry> | undefined;
}

function getRateLimitMap(): Map<string, RateLimitEntry> {
    if (!globalThis.__santaRateLimitMap) {
        globalThis.__santaRateLimitMap = new Map();
    }
    return globalThis.__santaRateLimitMap;
}

/**
 * Verifica si una clave (p. ej. IP del cliente) excede el límite de solicitudes en la ventana.
 */
export function checkRateLimit(
    key: string,
    maxRequests = 10,
    windowMs = 60_000,
    now = Date.now()
): { allowed: boolean; retryAfterSeconds: number } {
    const store = getRateLimitMap();

    // Limpieza ligera cuando el mapa crece
    if (store.size > 500) {
        for (const [entryKey, entry] of store.entries()) {
            if (entry.resetAt <= now) {
                store.delete(entryKey);
            }
        }
    }

    const current = store.get(key);
    if (!current || current.resetAt <= now) {
        store.set(key, {count: 1, resetAt: now + windowMs});
        return {allowed: true, retryAfterSeconds: 0};
    }

    if (current.count >= maxRequests) {
        const retryAfterSeconds = Math.max(
            1,
            Math.ceil((current.resetAt - now) / 1000)
        );
        return {allowed: false, retryAfterSeconds};
    }

    current.count += 1;
    return {allowed: true, retryAfterSeconds: 0};
}
