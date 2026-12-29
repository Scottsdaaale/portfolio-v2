import Image from "next/image";
import type { ReactNode } from "react";
import { Emails } from "./emails";
import styles from "./home.module.css";

const FEATURES = [
  ["#8ab4f8", "AI document review", "Staff upload a document, AI gives a first assessment, and a manager approves it."],
  ["#3fd6c0", "Rules by state", "Licensing requirements by state, type of practice, and role."],
  ["#b49cff", "Teams and roles", "Separate manager and employee accounts, with invite codes to sign up."],
  ["#ffc93c", "Expiration alerts", "Deadlines are tracked and reminders go out before anything lapses."],
];

export function Chapter({ id, color, logo, name, note }: { id?: string; color: string; logo: ReactNode; name: string; note: string }) {
  return (
    <div id={id} className={`${styles.wrap} ${styles.chapter}`}>
      <div aria-hidden="true" className={styles.chapterLine} style={{ color }} />
      <div className={styles.company}>
        {logo}
        <div>
          <h2>{name}</h2>
          <p>{note}</p>
        </div>
      </div>
    </div>
  );
}

export function Product() {
  return (
    <section className={styles.wrap}>
      <p className={styles.lede} style={{ marginTop: 0 }}>
        It keeps dental practices on top of licenses and compliance. <a href="https://mymedpath.com">Visit MyMedPath</a>
      </p>
      <Image
        src="/work/mymedpath-overview.webp"
        alt="The MyMedPath manager dashboard for a sample dental center, with 56 of 82 requirements complete"
        width={2800}
        height={1440}
        sizes="(min-width: 1800px) 76vw, 92vw"
        className={`${styles.shot} ${styles.wideOnly}`}
      />
      <Image
        src="/work/mymedpath-overview-phone.webp"
        alt="The MyMedPath manager dashboard on a phone"
        width={1170}
        height={2325}
        sizes="92vw"
        className={`${styles.shot} ${styles.phoneOnly}`}
      />
      <div className={styles.duo}>
        <figure className={styles.wideOnly}>
          <Image
            src="/work/mymedpath-team.webp"
            alt="A table of nine team members with their progress, next expiration, and overdue items"
            width={2800}
            height={2000}
            sizes="(min-width: 1800px) 38vw, 46vw"
            className={styles.shot}
          />
          <figcaption>Every team member&apos;s progress</figcaption>
        </figure>
        <figure>
          <Image
            src="/work/mymedpath-review.webp"
            alt="A certificate marked as met by the AI review, with its reasoning, waiting for a manager"
            width={2800}
            height={2000}
            sizes="(min-width: 1800px) 38vw, 46vw"
            className={`${styles.shot} ${styles.wideOnly}`}
          />
          <Image
            src="/work/mymedpath-review-phone.webp"
            alt="A certificate marked as met by the AI review, on a phone"
            width={1170}
            height={2340}
            sizes="92vw"
            className={`${styles.shot} ${styles.phoneOnly}`}
          />
          <figcaption>The AI review of a certificate, with sample data</figcaption>
        </figure>
      </div>
      <ul className={styles.features}>
        {FEATURES.map(([color, name, text]) => (
          <li key={name} style={{ borderColor: color }}>
            <h3>{name}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Speed() {
  return (
    <section className={`${styles.wrap} ${styles.section}`}>
      <h2>Campaign setup cut to under 30 minutes</h2>
      <p className={styles.lede}>
        Setting up each send used to take over an hour. I wrote an AI guide, a component library, and a style guide, so
        a new email starts from those three files instead of a blank page.
      </p>
      <div className={styles.times}>
      <dl>
        <div>
          <dt>Before</dt>
          <dd>
            <b>Over an hour</b>
          </dd>
        </div>
        <div>
          <dt>With my workflow</dt>
          <dd>
            <b>Under 30 minutes</b>
          </dd>
        </div>
      </dl>
        <div aria-hidden="true" className={styles.ticks}>
          <i style={{ left: 0 }}>0</i>
          <i style={{ left: "40%" }}>30 min</i>
          <i style={{ left: "80%" }}>1 hour</i>
        </div>
      </div>
      <h3 className={styles.jobsTitle}>Campaign emails</h3>
      <Emails />
    </section>
  );
}

const PUBLISHING = [
  ["#ffc93c", "Placed in the post", "Writers drop a marker into an article, and the training goes there."],
  ["#3fd6c0", "Picked by tag", "The system matches trainings to the article's tags."],
  ["#b49cff", "Expert profiles", "Each subject expert gets a page of their own."],
];

export function Site() {
  return (
    <section className={`${styles.wrap} ${styles.section}`}>
      <h2>The company website and its publishing system</h2>
      <p className={styles.lede}>
        I was the main developer on <a href="https://yourtrainingprovider.com">YourTrainingProvider</a> and on the system
        the team publishes articles with.
      </p>
      <div className={`${styles.duo} ${styles.site}`}>
        <figure>
          <Image
            src="/work/ytp-home.webp"
            alt="The YourTrainingProvider home page, with the headline Specialized Training for Human Services Professionals"
            width={1920}
            height={1050}
            sizes="(min-width: 1800px) 42vw, (min-width: 900px) 50vw, 92vw"
            className={styles.shot}
          />
          <figcaption>The home page</figcaption>
        </figure>
        <figure>
          <Image
            src="/work/ytp-article.webp"
            alt="An article page with a row of three matching trainings placed between its paragraphs"
            width={1920}
            height={1290}
            sizes="(min-width: 1800px) 34vw, (min-width: 900px) 41vw, 92vw"
            className={styles.shot}
          />
          <figcaption>The article page, with a sample post</figcaption>
        </figure>
      </div>
      <ul className={`${styles.features} ${styles.three}`}>
        {PUBLISHING.map(([color, name, text]) => (
          <li key={name} style={{ borderColor: color }}>
            <h3>{name}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
