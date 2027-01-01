import Markdown from "react-markdown";
import type { Root } from "mdast";
import type { BlogPost } from "@/types";
import styles from "../app/blog/blog.module.css";

// Work on parsed blocks so excerpts never cut through inline Markdown.
function excerpt() {
  return (tree: Root) => {
    const lead =
      tree.children.find((block) => block.type === "paragraph") ??
      tree.children[0];
    tree.children = lead ? [lead] : [];
  };
}

export default function BlogContent({
  post,
  preview = false,
}: {
  post: BlogPost;
  preview?: boolean;
}) {
  const source = post.content.trimStart();
  const heading = source.match(/^#\s+([^\r\n]+)(?:\r?\n|$)/);
  const body =
    heading?.[1].trim() === post.title.trim()
      ? source.slice(heading[0].length)
      : source;
  if (preview)
    return (
      <div className={styles.excerpt}>
        <Markdown
          remarkPlugins={[excerpt]}
          allowedElements={["strong", "em", "code", "br"]}
          unwrapDisallowed
          skipHtml
        >
          {body}
        </Markdown>
      </div>
    );
  return (
    <div className={styles.body}>
      <Markdown components={{ h1: "h2" }} skipHtml>
        {body}
      </Markdown>
    </div>
  );
}
