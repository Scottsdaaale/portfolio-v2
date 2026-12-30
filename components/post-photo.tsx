import type { ReactNode } from "react";
import { Shot } from "@/components/shot";
import styles from "./blog.module.css";

/** A picture in a post, with a caption. The file is public/work/<name>.webp; run `npm run images` after adding it. */
export function PostPhoto({ name, width, height, alt, children }: { name: string; width: number; height: number; alt: string; children?: ReactNode }) {
  return (
    <figure className={styles.photo}>
      <Shot name={name} width={width} height={height} alt={alt} sizes="(min-width: 900px) 760px, 100vw" />
      {children && <figcaption>{children}</figcaption>}
    </figure>
  );
}

/** Marks where a photo still has to go. Only shows while working on the site. */
export function PhotoNeeded({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV === "production") return null;
  return <p className={styles.photoNeeded}>Photo needed: {children}</p>;
}
