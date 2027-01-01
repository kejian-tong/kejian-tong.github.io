"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeInView } from "@/components/ui/fade-in-view";

import { fetchBlogPosts, readBlogCache, type BlogPost } from "@/lib/devto";

type BlogSectionProps = {
  username: string;
  initialPosts?: BlogPost[];
};

const EMPTY_POSTS: BlogPost[] = [];

export default function BlogSection({
  username,
  initialPosts = EMPTY_POSTS,
}: BlogSectionProps) {
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts);
  const [loading, setLoading] = useState(initialPosts.length === 0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!username) {
      setPosts([]);
      setLoading(false);
      return;
    }
    const cacheKey = `devto:posts:v2:${username}`;
    try {
      const cached = readBlogCache(localStorage.getItem(cacheKey));
      if (cached !== null) {
        setPosts(cached);
        setLoading(false);
        setFailed(false);
        return;
      }
    } catch {
      // Storage may be unavailable in private browsing.
    }

    setPosts(initialPosts);
    setLoading(initialPosts.length === 0);
    setFailed(false);
    let cancelled = false;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    async function loadPosts() {
      try {
        const fresh = await fetchBlogPosts(username, controller.signal);
        if (cancelled) return;
        setPosts(fresh);
        try {
          localStorage.setItem(cacheKey, JSON.stringify({ savedAt: Date.now(), posts: fresh }));
        } catch {
          // The current response remains available without storage.
        }
      } catch {
        if (!cancelled) setFailed(true);
      } finally {
        clearTimeout(timeout);
        if (!cancelled) setLoading(false);
      }
    }
    void loadPosts();
    return () => {
      cancelled = true;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [username, initialPosts]);

  return (
    <section id="blog" className="scroll-mt-24">
      <FadeInView>
        <SectionHeading
          eyebrow="Writing"
          title="Latest posts"
          description="Occasional notes on building reliable systems and polished products."
        />
      </FadeInView>
      {loading ? (
        <FadeInView>
          <p className="mt-6 text-sm text-ink/60">Loading posts…</p>
        </FadeInView>
      ) : posts.length === 0 ? (
        <FadeInView>
          <p className="mt-6 text-sm text-ink/60">
            {failed
              ? "Posts are temporarily unavailable. Please visit DEV for updates."
              : "No recent posts found. Follow me on DEV to catch updates."}
          </p>
        </FadeInView>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <motion.article data-motion=""
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              className="group overflow-hidden rounded-3xl border border-line/10 bg-panel/30"
            >
              <div className="relative h-40 w-full">
                {post.cover_image ? (
                  <Image
                    src={post.cover_image}
                    alt={post.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-ink/5 text-ink/70">
                    No cover
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
              </div>
              <div className="space-y-2 p-5">
                <h3 className="line-clamp-2 text-base font-semibold text-ink">
                  {post.title}
                </h3>
                {post.description ? (
                  <p className="line-clamp-2 text-sm text-ink/70">
                    {post.description}
                  </p>
                ) : null}
                <div className="pt-2">
                  <Link
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-ink transition hover:text-ink"
                  >
                    Read on DEV
                    <span className="transition group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}
