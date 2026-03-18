/**
 * Simple in-memory rate limiter.
 * Good enough for a single Vercel serverless instance.
 * For production at scale, swap for Upstash Redis rate limiting.
 */

const store = new Map<string, { count: number; resetAt: number }>();

// Clean up expired entries periodically
setInterval(() => {
	const now = Date.now();
	for (const [key, value] of store) {
		if (now > value.resetAt) store.delete(key);
	}
}, 60_000);

export function rateLimit(
	ip: string,
	{ limit, windowMs }: { limit: number; windowMs: number }
): { allowed: boolean; remaining: number } {
	const now = Date.now();
	const entry = store.get(ip);

	if (!entry || now > entry.resetAt) {
		store.set(ip, { count: 1, resetAt: now + windowMs });
		return { allowed: true, remaining: limit - 1 };
	}

	entry.count++;
	const allowed = entry.count <= limit;
	return { allowed, remaining: Math.max(0, limit - entry.count) };
}
