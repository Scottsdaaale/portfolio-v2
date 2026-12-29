"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import styles from "./home.module.css";

const EMAILS = [
  ["email-launch", "Product launch", "An email with the word training in six languages, each on its own band of color"],
  ["email-caregivers", "National Caregivers Day", "A green email with a photo of a caregiver and an older woman, offering 20% off trainings"],
  ["email-sale", "Black Friday", "A yellow email with 50% in huge black numbers and a discount code"],
];

export function Emails() {
  const row = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  const onScroll = () => {
    const el = row.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max > 0) setCurrent(Math.round((el.scrollLeft / max) * (EMAILS.length - 1)));
  };

  const show = (i: number) => {
    const el = row.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({
      left: ((el.scrollWidth - el.clientWidth) * i) / (EMAILS.length - 1),
      behavior: still ? "auto" : "smooth",
    });
  };

  return (
    <>
      <div ref={row} onScroll={onScroll} role="region" aria-label="Campaign emails" tabIndex={0} className={styles.emails}>
        {EMAILS.map(([file, name, alt]) => (
          <figure key={file}>
            <Image src={`/work/${file}.webp`} alt={alt} width={900} height={1406} sizes="(min-width: 900px) 30vw, 82vw" />
            <figcaption>{name}</figcaption>
          </figure>
        ))}
      </div>
      <div role="group" aria-label="Choose an email" className={styles.dots}>
        {EMAILS.map(([file, name], i) => (
          <button key={file} type="button" aria-label={name} aria-pressed={i === current} onClick={() => show(i)} />
        ))}
      </div>
    </>
  );
}
