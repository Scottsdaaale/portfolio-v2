import Link from "next/link";
import { Name } from "@/components/home/name";
import { Scene } from "@/components/home/scene";
import { Automation } from "@/components/home/automation";
import { Tools } from "@/components/home/tools";
import { Chapter, Product, Site, Speed } from "@/components/home/work";
import { AmpersandIcon, ShieldIcon } from "@/components/home/icons";
import styles from "@/components/home/home.module.css";
import { Shot } from "@/components/shot";
import { ContactForm } from "@/components/contact-form";
import { EMAIL, Navigation } from "@/components/navigation";
import { getBlogPost } from "@/lib/blog";

const SCALE = [
  ["2M+", "emails in a year"],
  ["187", "campaigns in a year"],
  ["1,900+", "webinar registrations"],
];

const TIMELINE = [
  { label: "Goodwill ecommerce", year: "2020", color: "#ff7fb0", x: 0 },
  { label: "Flatiron School", year: "2022", color: "#3fd6c0", x: 25 },
  { label: "Freelance web work", year: "2022", color: "#8ab4f8", x: 48 },
  { label: "Lifecycle program", year: "2024", color: "#ffc93c", x: 70 },
];

const POSTS = [
  "i-built-a-bot-that-reviews-my-saved-reels",
  "how-i-kept-1900-webinar-registrations-from-wrecking-our-crm",
  "job-hunting-is-a-funnel-problem",
  "lifecycle-marketing-program-from-scratch",
];

const month = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

export default async function Home() {
  const posts = (await Promise.all(POSTS.map((slug) => getBlogPost(slug)))).filter((post) => !!post);

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div className={styles.wrap}>
          <Navigation />
        </div>
        <div className={`${styles.wrap} ${styles.intro}`}>
          <Name className={styles.name} />
          <div className={styles.pitch}>
            <div>
              <p className={styles.claim}>I design and build lifecycle marketing programs, and the tools around them.</p>
              <p className={styles.role}>Marketing technologist in New Haven, CT</p>
            </div>
            <dl className={styles.scale}>
              {SCALE.map(([number, label]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{number}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className={styles.wrap}>
          <div className={styles.timeline} style={{ "--done": `${TIMELINE[TIMELINE.length - 1].x}%` } as React.CSSProperties}>
            <ul aria-label="Timeline" className={styles.events}>
              {TIMELINE.map((event) => (
                <li key={event.label} style={{ "--x": `${event.x}%`, "--c": event.color } as React.CSSProperties}>
                  <span>
                    {event.label} <em>{event.year}</em>
                  </span>
                </li>
              ))}
              <li className={styles.next} style={{ "--x": "100%", "--c": "#e8835f" } as React.CSSProperties}>
                <span>Next role</span>
              </li>
            </ul>
          </div>
        </div>
      </header>

      <main>
        <Chapter
          id="work"
          color="#b49cff"
          logo={<AmpersandIcon />}
          name="Training & eTracking Solutions"
          note="Five things I built there, February 2024 to June 2026"
        />
        <Scene />
        <Speed />
        <Tools />
        <Automation />
        <Site />

        <Chapter
          color="#6fcf7c"
          logo={<ShieldIcon />}
          name="MyMedPath"
          note="A software product I built alone, front to back, with AI-assisted development"
        />
        <Product />

        <section className={`${styles.wrap} ${styles.section} ${styles.writing}`}>
          <h2>Writing</h2>
          <ul className={styles.posts}>
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                <time dateTime={post.publishedAt}>{month.format(new Date(post.publishedAt))}</time>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.wrap} ${styles.contact}`}>
          <Shot
            name="scotty-peterson-headshot"
            alt="Scotty Peterson"
            width={460}
            height={460}
            sizes="(min-width: 900px) 360px, 300px"
            className={styles.photo}
          />
          <div>
            <div aria-hidden="true" className={styles.lineEnd} />
            <h2>I&apos;m looking for my next role</h2>
            <p className={styles.want}>
              Ideally in lifecycle marketing or marketing operations, remote or near New Haven.
            </p>
            <p className={styles.about}>
              I started out as a web developer and ended up running the whole technical side of marketing. I decide how
              a system should work, then build it, and AI tools help me move at the pace of a small team.
            </p>
            <p className={styles.email}>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
            <div className={styles.nav}>
              <a href="https://www.linkedin.com/in/scotty-peterson/">LinkedIn</a>
              <a href="https://github.com/Scottsdaaale">GitHub</a>
              <Link href="/resume">Resume</Link>
            </div>
          </div>
        </div>
        <div className={`${styles.wrap} ${styles.message}`}>
          <ContactForm title="Send me a message">
            <p>Tell me about the role, or what you&apos;re trying to build.</p>
          </ContactForm>
        </div>
      </footer>

      {/* Additional Schema Markup for Portfolio/Professional Service */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "Scotty Peterson - Marketing Systems & GTM Engineering",
            description: "Marketing technology services: lifecycle automation programs, API and webhook integrations, email marketing systems, and internal GTM tooling.",
            provider: {
              "@type": "Person",
              name: "Scotty Peterson",
              jobTitle: "Marketing Technologist",
              email: "scottpetersonSE@gmail.com",
              url: "https://www.scottypeterson.net"
            },
            serviceType: [
              "Lifecycle Marketing Automation",
              "Marketing Operations", 
              "API & Webhook Integration",
              "Email Marketing Systems",
              "Internal Tooling Development",
              "GTM Engineering",
              "AWS Cloud Solutions",
              "AI-Assisted Development"
            ],
            areaServed: {
              "@type": "Country",
              name: "United States"
            },
            availableLanguage: "English"
          })
        }}
      />
    </div>
  );
}
