import { ALL_BLOG_POSTS } from "@/lib/blog/articles";
import type { BlogPost } from "@/lib/blog/types";
export type { BlogPost };

const WORDS_PER_MINUTE = 200;

/** Compute accurate reading time from actual section word counts (minimum 1 min). */
export function computeReadingMinutes(post: BlogPost): number {
  const text = post.sections
    .flatMap((s) => [s.heading, ...s.paragraphs])
    .join(" ")
    .trim();
  if (!text) return 1;
  const wordCount = text.split(/\s+/).length;
  return Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE));
}

export const BLOG_POSTS: BlogPost[] = ALL_BLOG_POSTS.map((post) => ({
  ...post,
  readingMinutes: computeReadingMinutes(post),
}));

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getBlogSlugs() {
  return BLOG_POSTS.map((p) => p.slug);
}
