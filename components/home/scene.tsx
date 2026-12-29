"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { JOURNEYS, SYSTEMS } from "./journeys";
import { layout } from "./geometry";
import styles from "./home.module.css";

const POST = "/blog/lifecycle-marketing-program-from-scratch";
const LAST = 5;

export function Scene() {
  const chart = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [who, setWho] = useState(-1);
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = chart.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      setAt(at + 1);
      setPlaying(at + 1 < LAST);
    }, 3400);
    return () => clearTimeout(timer);
  }, [playing, at]);

  const geo = useMemo(() => (width ? layout(width) : null), [width]);
  const all = who < 0;
  const journey = JOURNEYS[all ? 0 : who];
  const [, when, title, body] = journey.steps[at];

  const follow = (next: number) => {
    setWho(next);
    setAt(0);
    setPlaying(next >= 0);
  };

  const play = () => {
    if (at === LAST && !playing) follow(who);
    else setPlaying(!playing);
  };

  return (
    <section className={styles.scene}>
      <div className={styles.wrap}>
        <h2 className={styles.sceneTitle}>The lifecycle program</h2>
        <p className={styles.lede}>
          I built this on my own, connecting the website, Stripe, Calendly,
          the EMP, and the CRM. Demo bookings rose about 25% in its first year. Here are four of the ways people move through it.
          Pick one to follow.
        </p>
        <div role="group" aria-label="Pick someone to follow" className={styles.people}>
          {[{ name: "All four", color: "#ededed" }, ...JOURNEYS].map((person, i) => {
            const on = who === i - 1;
            return (
              <button
                key={person.name}
                type="button"
                aria-pressed={on}
                className={styles.person}
                onClick={() => follow(i - 1)}
              >
                <span style={{ borderColor: person.color, background: on ? person.color : undefined }} />
                {person.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.wrap}>
      <div ref={chart} className={styles.chart}>
        {geo && (
          <>
            <svg aria-hidden="true" width={geo.width} height={geo.height} className={styles.layer}>
              {SYSTEMS.map((name, i) =>
                geo.wide ? (
                  <g key={name}>
                    <path className={styles.lane} d={`M${geo.lineStart} ${geo.lanes[i]}H${geo.width}`} />
                    <text x={0} y={geo.lanes[i] + 8} className={styles.laneName}>
                      {name}
                    </text>
                  </g>
                ) : (
                  <g key={name}>
                    <path className={styles.lane} d={`M${geo.lanes[i]} 34V${geo.height}`} />
                    <text x={geo.lanes[i]} y={16} textAnchor="middle" className={styles.laneName}>
                      {name}
                    </text>
                  </g>
                ),
              )}
            </svg>

            {geo.paths.map((path, k) => (
              <svg
                key={k}
                aria-hidden="true"
                width={geo.width}
                height={geo.height}
                className={`${styles.layer} ${styles.fade}`}
                style={{ opacity: all || k === who ? 1 : 0.13 }}
                fill="none"
                stroke={JOURNEYS[k].color}
                strokeWidth={geo.wide ? 5 : 4}
              >
                <path d={path.d} strokeOpacity={0.28} />
                <path
                  d={path.d}
                  pathLength={100}
                  strokeDasharray="100 200"
                  className={styles.draw}
                  style={{ strokeDashoffset: all || k !== who ? 0 : 100 - path.fractions[at] }}
                />
              </svg>
            ))}

            <div aria-hidden="true" className={`${styles.layer} ${styles.fade}`} style={{ opacity: all ? 1 : 0 }}>
              {geo.paths.map((path, k) => (
                <div key={k}>
                  {path.points.map(([x, y], i) => (
                    <span
                      key={i}
                      data-stop
                      className={styles.stop}
                      style={{ left: x, top: y, background: JOURNEYS[k].color }}
                    />
                  ))}
                  {[0, 1].map((i) => {
                    const start = (i + k / 4) / 2;
                    const duration = 20 + k * 2;
                    return (
                      <span
                        key={i}
                        data-traveller
                        className={styles.traveller}
                        style={{
                          offsetPath: `path('${path.d}')`,
                          offsetDistance: `${start * 100}%`,
                          animationDuration: `${duration}s`,
                          animationDelay: `-${start * duration}s`,
                        }}
                      />
                    );
                  })}
                </div>
              ))}
            </div>

            {!all &&
              journey.steps.map(([, time, name], i) => {
                const [x, y] = geo.paths[who].points[i];
                const column = Math.min(190, geo.step - 8);
                return (
                  <div key={`${who}-${i}`}>
                    <button
                      type="button"
                      data-step
                      aria-label={name}
                      aria-pressed={i === at}
                      className={styles.step}
                      style={{ left: x, top: y }}
                      onClick={() => {
                        setAt(i);
                        setPlaying(false);
                      }}
                    >
                      <span style={{ borderColor: journey.color, background: i <= at ? journey.color : undefined }} />
                    </button>
                    {geo.wide && (
                      <span
                        data-when
                        className={styles.when}
                        style={{ left: x - column / 2, width: column, color: i === at ? "#ededed" : undefined }}
                      >
                        {time}
                      </span>
                    )}
                  </div>
                );
              })}

            {geo.paths.map((path, k) => (
              <span
                key={k}
                data-rider={k === who ? "" : undefined}
                aria-hidden="true"
                className={styles.rider}
                style={{
                  visibility: k === who ? "visible" : "hidden",
                  borderColor: JOURNEYS[k].color,
                  offsetPath: `path('${path.d}')`,
                  offsetDistance: `${path.fractions[k === who ? at : 0]}%`,
                }}
              />
            ))}
          </>
        )}
      </div>
      </div>

      <div className={`${styles.wrap} ${styles.under} ${all ? "" : styles.following}`}>
        {!all && (
          <div className={styles.story}>
            <div role="status">
              <p className={styles.storyWhen}>{when}</p>
              <h3 style={{ color: journey.color }}>{title}</h3>
              <p>{body}</p>
            </div>
            <button type="button" className={styles.play} onClick={play}>
              {playing ? "Pause" : at === LAST ? "Play again" : "Play"}
            </button>
          </div>
        )}
        <Link href={POST} className={styles.how}>
          Read how I built it
        </Link>
      </div>
    </section>
  );
}
