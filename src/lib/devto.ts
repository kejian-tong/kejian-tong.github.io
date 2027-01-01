export type BlogPost = {
  id: number;
  url: string;
  title: string;
  description: string | null;
  cover_image: string | null;
  published_at: string;
};

export const BLOG_CACHE_TTL = 60 * 60 * 1000;

function safeUrl(value: unknown, kind: "article" | "image"): string | null {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password) return null;
    const allowed = kind === "article"
      ? url.hostname === "dev.to"
      : url.hostname.endsWith(".dev.to") || url.hostname === "res.cloudinary.com";
    return allowed ? url.href : null;
  } catch {
    return null;
  }
}

export function parseBlogPosts(value: unknown): BlogPost[] {
  if (!Array.isArray(value)) return [];
  const posts: BlogPost[] = [];
  const seen = new Set<number>();
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const post = item as Record<string, unknown>;
    const url = safeUrl(post.url, "article");
    if (!Number.isSafeInteger(post.id) || typeof post.id !== "number" ||
        seen.has(post.id) || !url || typeof post.title !== "string" ||
        !post.title.trim() || typeof post.published_at !== "string") continue;
    seen.add(post.id);
    posts.push({
      id: post.id,
      url,
      title: post.title,
      description: typeof post.description === "string" ? post.description : null,
      cover_image: safeUrl(post.cover_image, "image"),
      published_at: post.published_at,
    });
    if (posts.length === 3) break;
  }
  return posts;
}

export function readBlogCache(raw: string | null, now = Date.now()): BlogPost[] | null {
  if (!raw) return null;
  try {
    const cache = JSON.parse(raw) as { savedAt?: unknown; posts?: unknown };
    if (!cache || typeof cache.savedAt !== "number" || !Number.isFinite(cache.savedAt) ||
        cache.savedAt > now || now - cache.savedAt >= BLOG_CACHE_TTL ||
        !Array.isArray(cache.posts)) return null;
    const posts = parseBlogPosts(cache.posts);
    return cache.posts.length > 0 && posts.length === 0 ? null : posts;
  } catch {
    return null;
  }
}

export async function fetchBlogPosts(username: string, signal: AbortSignal): Promise<BlogPost[]> {
  const response = await fetch(
    `https://dev.to/api/articles?username=${encodeURIComponent(username)}`,
    { signal },
  );
  if (!response.ok) throw new Error(`DEV request failed (${response.status})`);
  const value: unknown = await response.json();
  if (!Array.isArray(value)) throw new Error("Invalid DEV response");
  const posts = parseBlogPosts(value);
  if (value.length > 0 && posts.length === 0) throw new Error("Invalid DEV posts");
  return posts;
}
