"use client";
import { useEffect, useState } from "react";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { format } from "date-fns";
import type { BlogPost } from "@/types";
import { getBlogPosts } from "@/lib/storage";
import BlogContent from "@/components/BlogContent";
import styles from "../blog.module.css";

export default function BlogPostPage() {
  const params = useParams<{ id: string }>();
  const [posts, setPosts] = useState<BlogPost[] | null>(null);
  useEffect(() => setPosts(getBlogPosts()), []);
  if (!posts || !params)
    return (
      <p role="status" className={styles.article}>
        Loading article…
      </p>
    );
  const index = posts.findIndex((p) => p.id === params.id);
  if (index < 0) return notFound();
  const post = posts[index];
  const next = posts[index + 1];
  return (
    <article className={styles.article}>
      <Link className={styles.back} href="/blog">
        ← All articles
      </Link>
      <header>
        <h1>{post.title}</h1>
        <time dateTime={post.created_at}>
          {format(new Date(post.created_at), "d MMMM yyyy")}
        </time>
      </header>
      <BlogContent post={post} />
      <nav aria-label="More articles">
        <Link className={styles.back} href="/blog">
          ← All articles
        </Link>
        {next && (
          <Link className={styles.next} href={`/blog/${next.id}`}>
            Next article <strong>{next.title} →</strong>
          </Link>
        )}
      </nav>
    </article>
  );
}
