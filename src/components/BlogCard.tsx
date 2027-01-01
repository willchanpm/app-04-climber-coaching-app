import Link from "next/link";
import { format } from "date-fns";
import type { BlogPost } from "@/types";
import BlogContent from "./BlogContent";
import styles from "../app/blog/blog.module.css";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <li>
      <Link href={`/blog/${post.id}`} className={styles.entry}>
        <time dateTime={post.created_at}>
          {format(new Date(post.created_at), "d MMM yyyy")}
        </time>
        <div>
          <h2>{post.title}</h2>
          <BlogContent post={post} preview />
        </div>
        <span aria-hidden="true">→</span>
      </Link>
    </li>
  );
}
