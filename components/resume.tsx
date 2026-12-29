"use client";

import { EMAIL } from "@/components/navigation";
import { trackDownloadResume } from "@/lib/analytics";
import styles from "./resume.module.css";

const metrics = [
  { metric: "187", label: "Campaigns last year" },
  { metric: "2M+", label: "Email sends" },
  { metric: "1,900+", label: "Webinar registrations" },
  { metric: "1,200+", label: "Leads through recovery flows" },
];

const experiences = [
  {
    title: "Technical Marketing & Lifecycle Engineering",
    company: "Training & eTracking Solutions",
    duration: "Feb 2024 – Jun 2026",
    location: "Remote",
    type: "Full-time",
    description:
      "Sole owner of marketing technology at a B2B company. Built the entire lifecycle automation program from nothing: no prior automation, no engineering team, no existing infrastructure.",
    groups: [
      {
        label: "Lifecycle automation",
        items: [
          "Designed and built lifecycle marketing program connecting Brevo, Pipeline CRM, Stripe, and Calendly via API integration and webhook orchestration",
          "Designed B2B lead journey covering form capture, attribution tagging, demo nurture email sequences, and Calendly-driven booking with cross-system attribution preservation",
          "Built behavioral trigger sequences that identify leads who click a demo booking link without completing the booking, then run an automated recovery sequence until they book or opt out: 1,200+ contacts processed",
          "Built B2C post-purchase email automation with merge-not-retrigger logic for customers who purchase multiple times mid-sequence",
        ],
      },
      {
        label: "Email & campaigns",
        items: [
          "Program delivered 187 campaigns totaling 2M+ sends last year",
          "Built webinar registration system handling 7 webinars and 1,900+ registrations, with audience segmentation, multi-webinar deduplication, and confirmation automation including calendar adds and progressive profiling surveys",
          "Built responsive email templates in MJML with dynamic personalization and variable-based content",
        ],
      },
      {
        label: "Engineering & tooling",
        items: [
          "Built API integrations, webhook handlers, and landing pages in Cursor using maintained context documents for company styling, brand guidelines, and integration patterns",
          "Built a suite of internal tools in Next.js + Flask: finance dashboards connected to Mercury, Stripe, and Pipeline CRM; Freshdesk analytics; email automation monitoring; invoice generation; and weekly business review reporting",
          "Managed AWS infrastructure (Lambda, S3, SES) for marketing automation and email delivery",
          "Designed and documented full lifecycle architecture in Figma for cross-team reference",
        ],
      },
      {
        label: "Marketing site & content",
        items: [
          "Built yourtrainingprovider.com from scratch (React + Flask): blog, lead capture forms, and expert directory",
          "Built a custom in-house CMS with blog publishing, ad injection, tag-based content recommendations, and expert profile management",
          "Created and published blog content regularly",
        ],
      },
    ],
  },
  {
    title: "Business Operations & Customer Success",
    company: "Goodwill Industries & Urban Outfitters",
    duration: "2016 – 2022",
    location: "New York / Connecticut",
    type: "Early career",
    description:
      "Customer-facing operations background that directly informs how I design customer journeys and lifecycle programs today.",
    groups: [
      {
        label: "Highlights",
        items: [
          "Helped build Goodwill's ecommerce department from the ground up; team ranked among the highest earners nationally at the end of year one (2020 – 2022)",
          "Sales and customer service at Urban Outfitters across New York and Chicago (2016 – 2020)",
          "Developed deep understanding of the customer journey and where it breaks down",
        ],
      },
    ],
  },
];

const projects = [
  {
    title: "MyMedPath",
    date: "2025",
    description:
      "Production SaaS for dental practice licensure and compliance management, built completely solo. Multi-tenant org management with role-based access, AI-powered document analysis, automated licensure tracking with real-time dashboards, and state compliance database",
    tech: "Next.js, PostgreSQL, AWS Amplify, AI Document Analysis, Multi-tenant Architecture",
    link: "mymedpath.com",
  },
  {
    title: "Lifecycle Automation Program",
    date: "2024 – 2026",
    description:
      "Full B2B/B2C lifecycle program connecting four platforms via webhook and API orchestration: lead capture, demo nurture, booking recovery, post-purchase onboarding, and renewal flows. 187 campaigns totaling 2M+ sends last year",
    tech: "Brevo, Pipeline CRM, Stripe, Calendly, Webhooks, REST APIs",
    link: null,
  },
  {
    title: "Webinar Registration System",
    date: "2024 – 2026",
    description:
      "Registration infrastructure handling 7 webinars and 1,900+ registrations with audience segmentation, multi-webinar deduplication, calendar adds, and progressive profiling surveys",
    tech: "Brevo, AWS Lambda, Webhooks, MJML",
    link: null,
  },
  {
    title: "Internal Tools Suite",
    date: "2024 – 2026",
    description:
      "Finance dashboards pulling live data from Mercury, Stripe, and Pipeline CRM, Freshdesk analytics, email automation monitoring, invoice generation, and automated weekly business review reporting",
    tech: "Next.js, Flask, Mercury API, Stripe API, Freshdesk API",
    link: null,
  },
  {
    title: "Marketing Site + Custom CMS",
    date: "2024",
    description:
      "Built yourtrainingprovider.com full stack with a custom in-house CMS: blog management, ad injection into blog content, tag-based training recommendations, and expert profile management",
    tech: "React, Flask, Custom CMS, Lead Capture, SEO",
    link: "yourtrainingprovider.com",
  },
  {
    title: "Transactional Email Infrastructure",
    date: "2024 – 2025",
    description:
      "Built transactional email delivery infrastructure for the company LMS using AWS SES, SQS, and Lambda, supporting onboarding of the first 100 users",
    tech: "AWS SES, AWS SQS, AWS Lambda",
    link: null,
  },
];

const skillGroups = [
  {
    label: "Lifecycle & Automation",
    skills:
      "Lifecycle Marketing, Marketing Automation, Marketing Operations, Email Marketing, Customer Segmentation, Attribution Tracking, Behavioral Triggers, MarTech",
  },
  {
    label: "Martech Platforms",
    skills:
      "Brevo, HubSpot, Pipeline CRM, Stripe, Calendly, Zapier, Freshdesk, Mercury, MJML",
  },
  {
    label: "Languages & Frameworks",
    skills:
      "Python, JavaScript, TypeScript, Next.js, React, Flask, HTML, CSS, Tailwind CSS",
  },
  {
    label: "APIs & Integration",
    skills:
      "REST APIs, Webhooks, Webhook Orchestration, API Integration, Cross-System Attribution, Data Sync",
  },
  {
    label: "Cloud & Data",
    skills:
      "AWS Lambda, AWS S3, AWS SES, AWS SQS, AWS Amplify, PostgreSQL, SQL",
  },
  {
    label: "AI-Assisted Development",
    skills:
      "Claude, Cursor, Prompt Engineering, Context Documents, Integration Templates",
  },
];

const education = [
  {
    institution: "Flatiron School",
    degree: "Certification, Software Engineering",
    duration: "Feb 2022 – Jun 2022",
    description:
      "15 week intensive full stack software engineering program. JavaScript (ES6+), React, Ruby on Rails, SQL.",
  },
  {
    institution: "SAE Institute North America",
    degree: "Certification, Audio Engineering",
    duration: "2016",
    description:
      "Professional audio engineering and production. Pro Tools, Logic Pro, Ableton.",
  },
];

export function Resume() {
  return (
    <div className={styles.resume}>
      <div className={styles.head}>
        <div>
          <h1>Scotty Peterson</h1>
          <p className={styles.role}>Lifecycle Marketing Engineer, Marketing Technologist</p>
        </div>
        <ul className={styles.contact}>
          <li>New Haven, CT</li>
          <li>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/scotty-peterson/">linkedin.com/in/scotty-peterson</a>
          </li>
          <li>
            <a href="https://github.com/Scottsdaaale">github.com/Scottsdaaale</a>
          </li>
        </ul>
      </div>

      <a
        href="/scotty-peterson-resume.pdf"
        download="Scotty Peterson - Resume.pdf"
        onClick={trackDownloadResume}
        className={styles.download}
      >
        Download PDF
      </a>

      <p className={styles.summary}>
        Lifecycle marketing engineer who designs and ships the technical systems behind marketing automation programs.
        End-to-end ownership of lead capture, CRM integration, email automation, post-purchase nurture sequences, and
        webinar registration infrastructure. Connects marketing platforms, CRMs, payment systems, and scheduling tools
        into automated customer journeys that run without manual intervention. Leans heavily on AI-assisted development
        to ship at the pace of a small engineering team.
      </p>

      <dl className={styles.metrics}>
        {metrics.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.metric}</dd>
          </div>
        ))}
      </dl>

      <section>
        <h2>Experience</h2>
        {experiences.map((job) => (
          <article key={job.company} className={styles.job}>
            <div className={styles.when}>
              <p>{job.duration}</p>
              <p>{job.location}</p>
              <p>{job.type}</p>
            </div>
            <div>
              <h3>{job.title}</h3>
              <p className={styles.company}>{job.company}</p>
              <p className={styles.about}>{job.description}</p>
              {job.groups.map((group) => (
                <div key={group.label} className={styles.group}>
                  <h4>{group.label}</h4>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section>
        <h2>Projects</h2>
        <div className={styles.projects}>
          {projects.map((project) => (
            <article key={project.title}>
              <h3>{project.title}</h3>
              <p className={styles.date}>{project.date}</p>
              <p>{project.description}</p>
              <p className={styles.date}>{project.tech}</p>
              {project.link && (
                <p>
                  <a href={`https://${project.link}`}>{project.link}</a>
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>Skills</h2>
        <dl className={styles.rows}>
          {skillGroups.map((group) => (
            <div key={group.label}>
              <dt>{group.label}</dt>
              <dd>{group.skills}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2>Education</h2>
        <dl className={styles.rows}>
          {education.map((school) => (
            <div key={school.institution}>
              <dt>
                {school.institution}
                <span>{school.duration}</span>
              </dt>
              <dd>
                {school.degree}
                <span>{school.description}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
