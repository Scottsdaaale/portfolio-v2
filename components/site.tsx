import type { ReactNode } from "react";
import { ContactForm } from "./contact-form";
import { EMAIL, Navigation } from "./navigation";
import styles from "./site.module.css";

/** Everything around the content on every page except the home page. */
export function Site({ children }: { children: ReactNode }) {
  return (
    <div className={styles.root}>
      <div className={`${styles.wrap} ${styles.top}`}>
        <Navigation name />
      </div>
      <main className={styles.wrap}>{children}</main>
      <footer className={`${styles.wrap} ${styles.footer}`}>
        <div aria-hidden="true" className={styles.lineEnd} />
        <ContactForm title="I'm looking for my next role">
          <p>
            Ideally in lifecycle marketing or marketing operations, remote or near New Haven. Tell me about the role, or
            what you&apos;re trying to build.
          </p>
        </ContactForm>
        <p className={styles.email}>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
        <div className={styles.links}>
          <a href="https://www.linkedin.com/in/scotty-peterson/">LinkedIn</a>
          <a href="https://github.com/Scottsdaaale">GitHub</a>
        </div>
      </footer>
    </div>
  );
}
