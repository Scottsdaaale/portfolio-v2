import type { Metadata } from "next";
import Link from "next/link";
import { Site } from "@/components/site";
import blog from "@/components/blog.module.css";

export const metadata: Metadata = { title: "Page not found - Scotty Peterson" };

export default function NotFound() {
  return (
    <Site>
      <h1 className={blog.title}>This page doesn&apos;t exist</h1>
      <p className={blog.intro}>
        The link may be old. Try <Link href="/">the home page</Link> or <Link href="/blog">my writing</Link>.
      </p>
    </Site>
  );
}
