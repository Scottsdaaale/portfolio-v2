"use client";

import { useState, type CSSProperties } from "react";
import { CHAINS } from "./chains";
import styles from "./home.module.css";

export function Automation() {
  const [picked, setPicked] = useState(0);
  const chain = CHAINS[picked];

  return (
    <section className={`${styles.wrap} ${styles.section}`}>
      <h2>The automation behind all of it</h2>
      <p className={styles.lede}>
        I wrote the code that connects the forms, payments, CRM, EMP, course platform, and help desk. Some of it
        runs on a schedule, and the rest starts when something happens. Pick an event to see what the system does.
      </p>
      <div className={styles.chains}>
        <div role="group" aria-label="Pick something that happens" className={styles.triggers}>
          {CHAINS.map(({ name, color }, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === picked}
              onClick={() => setPicked(i)}
              style={{ "--c": color } as CSSProperties}
            >
              {name}
            </button>
          ))}
        </div>
        <div className={styles.chainArea}>
          <p className={styles.key}>
            <span>Does something</span>
            <span data-check>Checks something first</span>
          </p>
          <ol key={chain.name} aria-label={chain.name} className={styles.chain} style={{ "--c": chain.color } as CSSProperties}>
            {chain.links.map(([title, text, check], i) => (
              <li key={title} data-check={check || undefined} style={{ "--i": i } as CSSProperties}>
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
