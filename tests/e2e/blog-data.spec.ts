import { expect, test } from "@playwright/test";
import { BLOG_CACHE_TTL, parseBlogPosts, readBlogCache } from "../../src/lib/devto";

const post = {
  id: 1,
  url: "https://dev.to/author/example",
  title: "Example",
  description: null,
  cover_image: "https://media.dev.to/example.png",
  published_at: "2026-01-01T00:00:00Z",
};

test("DEV posts reject unsafe URLs and malformed records", () => {
  expect(parseBlogPosts(null)).toEqual([]);
  expect(parseBlogPosts([post, post, { ...post, id: 2, url: "javascript:alert(1)" }]))
    .toEqual([post]);
  expect(parseBlogPosts([{ ...post, cover_image: "https://example.com/image.png" }])[0].cover_image)
    .toBeNull();
  expect(parseBlogPosts([{ ...post, url: "https://dev.to.evil.example/post" }])).toEqual([]);
});

test("DEV cache expires and rejects invalid or future timestamps", () => {
  const now = 2 * BLOG_CACHE_TTL;
  const cache = (savedAt: number) => JSON.stringify({ savedAt, posts: [post] });
  expect(readBlogCache(cache(now - 1), now)).toEqual([post]);
  expect(readBlogCache(cache(now - BLOG_CACHE_TTL), now)).toBeNull();
  expect(readBlogCache(cache(now + 1), now)).toBeNull();
  expect(readBlogCache("{", now)).toBeNull();
  expect(readBlogCache(JSON.stringify({ savedAt: now, posts: [{ invalid: true }] }), now)).toBeNull();
  expect(readBlogCache(JSON.stringify({ savedAt: now, posts: [] }), now)).toEqual([]);
});
