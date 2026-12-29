"use client";

import Link from "next/link";
import { useState } from "react";
import { TOPICS, type Topic } from "@/lib/topics";
import styles from "./blog.module.css";

interface BlogPostData {
  slug: string;
  topic: Topic;
  title: string;
  description: string;
  publishedAt: string;
}

const day = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", timeZone: "UTC" });
const color = (topic: Topic) => ({ "--c": TOPICS[topic].color }) as React.CSSProperties;

export function BlogContent({ posts }: { posts: BlogPostData[] }) {
  const [topic, setTopic] = useState<Topic | null>(null);
  const shown = topic ? posts.filter((post) => post.topic === topic) : posts;
  const years = [...new Set(shown.map((post) => post.publishedAt.slice(0, 4)))];

  return (
    <>
      <h1 className={styles.title}>Writing</h1>
      <p className={styles.intro}>
        Marketing systems, email, and development. Plus hiking, music, and whatever else I&apos;m obsessing over at the
        moment.
      </p>

      <div role="group" aria-label="Filter by topic" className={styles.topics}>
        {(Object.keys(TOPICS) as Topic[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={topic === key}
            onClick={() => setTopic(topic === key ? null : key)}
            style={color(key)}
          >
            {TOPICS[key].label}
          </button>
        ))}
      </div>

      {years.map((year) => (
        <section key={year} aria-labelledby={`year-${year}`} className={styles.year}>
          <h2 id={`year-${year}`}>{year}</h2>
          <ul>
            {shown
              .filter((post) => post.publishedAt.startsWith(year))
              .map((post) => (
                <li key={post.slug} style={color(post.topic)}>
                  <time dateTime={post.publishedAt}>{day.format(new Date(post.publishedAt))}</time>
                  <h3>
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p>{post.description}</p>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </>
  );
}
