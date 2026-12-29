"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import styles from "./name.module.css";

// Scotty's pixel character, one letter per pixel.
const COLORS: Record<string, string> = {
  y: "#fff9bd", // hair
  d: "#d1c66f",
  c: "#c7bb5f",
  s: "#b4b4b4", // skin
  r: "#8f8f8f",
  g: "#858585",
  e: "#0085ad", // eyes
  h: "#d2d2d2", // hands
  // The jacket is a little lighter than the original, so it shows on the dark page.
  a: "#85868f", // sleeve
  j: "#5c5d66",
  k: "#4a4b53",
  l: "#3c3d45",
  p: "#30313a", // legs
};
const BODY = [
  "..dyycccc",
  ".cdyyyyydc",
  "ccydccddyc",
  "cdccsssccc",
  "grssessesg",
  "grssessesg",
  "grsssssssg",
  ".gggggggg",
  "..lkjjjl",
  "..lkljjl",
  "..lkhjjl",
  "..lkhjjl",
  "...pppp",
  "...p..p",
  "...h..h",
];
const EYES = [[4, 4], [7, 4], [4, 5], [7, 5]];
const ARM = [[8, 8], [9, 8], [10, 8], [10, 7], [11, 7], [11, 6]];
const HANDS = [
  [[10, 4], [11, 4], [10, 5], [11, 5]],
  [[12, 4], [13, 4], [12, 5], [13, 5]],
];

// The openings inside letters, in ems: from the left of the word, and from the middle of the line.
const PIXEL = 0.02;
const WORDS = [
  { text: "Scotty", spots: [{ x: 1.072, y: -0.041, w: 0.341, h: 0.346, rows: 11.5, round: "50%" }] },
  {
    text: "Peterson",
    spots: [
      { x: 0.163, y: -0.253, w: 0.321, h: 0.281, rows: 11, round: "0 50% 50% 0" },
      { x: 0.656, y: -0.041, w: 0.316, h: 0.138, rows: 6.4, round: "50% 50% 0 0 / 100% 100% 0 0" },
      { x: 1.451, y: -0.041, w: 0.311, h: 0.138, rows: 6.4, round: "50% 50% 0 0 / 100% 100% 0 0" },
      { x: 2.691, y: -0.041, w: 0.341, h: 0.346, rows: 11.5, round: "50%" },
    ],
  },
];
const SPOTS = 5;
const EDGE = 0.012; // Tucks the edge of each opening under the letter's stroke.
const em = (n: number) => `${n.toFixed(3)}em`;

function Pixels({ at, fill, className }: { at: number[][]; fill: string; className?: string }) {
  return (
    <g fill={fill} className={className}>
      {at.map(([x, y]) => (
        <rect key={`${x} ${y}`} x={x} y={y} width="1.03" height="1.03" />
      ))}
    </g>
  );
}

function PixelGuy() {
  return (
    <svg viewBox="0 0 14 15" className={styles.guy}>
      {BODY.flatMap((row, y) =>
        [...row].map((pixel, x) => pixel !== "." && <Pixels key={`${x} ${y}`} at={[[x, y]]} fill={COLORS[pixel]} />),
      )}
      <Pixels at={EYES} fill={COLORS.s} className={styles.blink} />
      <Pixels at={ARM} fill={COLORS.a} />
      <Pixels at={HANDS[0]} fill={COLORS.h} className={styles.waveIn} />
      <Pixels at={HANDS[1]} fill={COLORS.h} className={styles.waveOut} />
    </svg>
  );
}

/** The name, with a small visitor who pops up inside its letters and waves. */
export function Name({ className }: { className: string }) {
  const name = useRef<HTMLHeadingElement>(null);
  const last = useRef(-1);
  const [spot, setSpot] = useState(-1);

  // While he's hidden, wait a bit, then pick a different letter.
  useEffect(() => {
    if (spot !== -1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const wait = (ms: number) => {
      timer = setTimeout(() => {
        const box = name.current?.getBoundingClientRect();
        if (document.hidden || !box || box.bottom < 0) return wait(1500);
        const first = last.current === -1;
        const next = first ? 0 : (last.current + 1 + Math.floor(Math.random() * (SPOTS - 1))) % SPOTS;
        last.current = next;
        setSpot(next);
      }, ms);
    };
    wait(last.current === -1 ? 1200 : 2200 + Math.random() * 2600);
    return () => clearTimeout(timer);
  }, [spot]);

  return (
    <h1 ref={name} className={`${className} ${styles.name}`}>
      {WORDS.map(({ text, spots }, word) => (
        <span key={text}>
          {word > 0 && (
            <>
              {" "}
              <br />
            </>
          )}
          <span className={styles.word}>
            {text}
            {spots.map((hole, i) => {
              const id = word + i;
              return (
                id === spot && (
                  <span
                    key={id}
                    aria-hidden="true"
                    data-spot={id}
                    className={styles.hole}
                    onAnimationEnd={(event) => event.animationName.includes("visit") && setSpot(-1)}
                    style={
                      {
                        left: em(hole.x - EDGE),
                        top: `calc(50% + ${em(hole.y - EDGE)})`,
                        width: em(hole.w + 2 * EDGE),
                        height: em(hole.h + 2 * EDGE),
                        borderRadius: hole.round,
                        "--size": em(14 * PIXEL),
                        "--left": em((hole.w + 2 * EDGE - 14 * PIXEL) / 2),
                        "--top": em(hole.h + EDGE - hole.rows * PIXEL),
                        "--down": em(hole.rows * PIXEL + EDGE),
                      } as CSSProperties
                    }
                  >
                    <PixelGuy />
                  </span>
                )
              );
            })}
          </span>
        </span>
      ))}
    </h1>
  );
}
