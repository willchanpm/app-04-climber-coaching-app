"use client";
import { useEffect, useState } from "react";
import BlogCard from "@/components/BlogCard";
import type { BlogPost } from "@/types";
import { getBlogPosts } from "@/lib/storage";
import styles from "./blog.module.css";

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[] | null>(null);
  useEffect(() => setPosts(getBlogPosts()), []);
  return (
    <div className={styles.index}>
      <h1>Climbing tips &amp; advice</h1>
      {!posts ? (
        <p role="status">Loading articles…</p>
      ) : !posts.length ? (
        <p>No articles yet.</p>
      ) : (
        <ul>
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </ul>
      )}
    </div>
  );
}
