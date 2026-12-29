import Link from "next/link";
import styles from "./site.module.css";

export const EMAIL = "scottpetersonSE@gmail.com";

/** The home page already shows the name in huge type, so only other pages pass `name`. */
export function Navigation({ name = false }: { name?: boolean }) {
  return (
    <nav aria-label="Main" className={styles.nav}>
      {name && (
        <Link href="/" className={styles.home}>
          Scotty Peterson
        </Link>
      )}
      <Link href="/#work">Work</Link>
      <Link href="/blog">Blog</Link>
      <Link href="/resume">Resume</Link>
      <a href="#contact">Contact</a>
    </nav>
  );
}
