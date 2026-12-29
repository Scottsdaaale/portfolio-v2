"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { formatDate } from "@/lib/utils";
import { TOPICS, type Topic } from "@/lib/topics";
import styles from "./blog.module.css";

interface BlogPostContentProps {
  title: string;
  description: string;
  publishedAt: string;
  readingTime: number;
  topic: Topic;
  more: { slug: string; title: string }[];
  children: ReactNode;
}

interface Part {
  id: string;
  text: string;
}

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function BlogPostContent({
  title,
  description,
  publishedAt,
  readingTime,
  topic,
  more,
  children,
}: BlogPostContentProps) {
  const pathname = usePathname();
  const body = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [parts, setParts] = useState<Part[]>([]);
  const [reached, setReached] = useState(-1);

  // Posts are plain components, so the list of parts is read from their headings.
  useEffect(() => {
    const headings = [...(body.current?.querySelectorAll<HTMLElement>("h2, h3") ?? [])];
    headings.forEach((heading) => (heading.id ||= slugify(heading.textContent ?? "")));
    setParts(headings.map(({ id, textContent }) => ({ id, text: textContent ?? "" })));

    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = headings.filter((heading) => heading.getBoundingClientRect().top < window.innerHeight * 0.4);
      setReached(atEnd ? headings.length - 1 : passed.length - 1);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const share = async () => {
    const url = `${window.location.origin}${pathname}`;
    try {
      if (navigator.share) {
        await navigator.share({ title, text: description, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // They closed the share menu, or the browser blocked the clipboard.
    }
  };

  return (
    <article style={{ "--c": TOPICS[topic].color } as React.CSSProperties}>
      <h1 className={`${styles.title} ${styles.postTitle}`}>{title}</h1>
      <p className={styles.intro}>{description}</p>

      <div className={styles.post}>
        <aside className={styles.side}>
          <p>
            <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
          </p>
          <p>{readingTime} minute read</p>
          <button type="button" onClick={share}>
            {copied ? "Link copied" : "Share this post"}
          </button>
          <nav aria-label="Parts of this post" className={styles.parts}>
            <ol>
              {parts.map((part, i) => (
                <li key={part.id} data-read={i <= reached || undefined}>
                  <a href={`#${part.id}`} aria-current={i === reached || undefined}>
                    {part.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
        <div ref={body} className={styles.body}>
          {children}
        </div>
      </div>

      <nav aria-label="More posts" className={styles.more}>
        <h2>More writing</h2>
        <ul>
          {more.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </li>
          ))}
          <li>
            <Link href="/blog">All posts</Link>
          </li>
        </ul>
      </nav>
    </article>
  );
}
