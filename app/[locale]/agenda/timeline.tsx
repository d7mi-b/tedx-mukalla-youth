"use client";

import { useEffect, useRef } from "react";
import { getTimelineProgress } from "./progress";
import styles from "./agenda.module.css";

type AgendaItem = { id: string; start: string; end: string; title: string; titleLines?: string[] };

export function AgendaTimeline({ items, toLabel }: { items: AgendaItem[]; toLabel: string }) {
  const timelineRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;
    const rows = Array.from(timeline.querySelectorAll<HTMLElement>("[data-agenda-item]"));
    const lines = Array.from(timeline.querySelectorAll<HTMLElement>("[data-agenda-line]"));
    const entries = Array.from(timeline.querySelectorAll<HTMLElement>("[data-agenda-entry]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const activationY = window.innerHeight * 0.6;
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      // Batch layout reads before changing styles.
      const lineBounds = lines.map((line) => line.getBoundingClientRect());
      const entryTops = entries.map((entry) => entry.getBoundingClientRect().top);
      const { current, progress } = getTimelineProgress(activationY, lineBounds, entryTops, atBottom);
      rows.forEach((row, index) => {
        row.dataset.state = index < current ? "past" : index === current ? "current" : "upcoming";
        if (index === current) row.setAttribute("aria-current", "step");
        else row.removeAttribute("aria-current");
        lines[index].style.setProperty("--progress", String(progress[index]));
      });
    };

    const scheduleUpdate = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("pageshow", scheduleUpdate);
    // Font loading, translated text and theme changes can move the entries.
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(timeline);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("pageshow", scheduleUpdate);
    };
  }, [items]);

  return (
    <ol ref={timelineRef} className={styles.timeline}>
      {items.map((item) => (
        <li key={item.id} className={styles.item} data-agenda-item={item.id}>
          <div className={styles.line} data-agenda-line aria-hidden="true"><span /></div>
          <div className={styles.entry} data-agenda-entry>
            <p className={styles.time}>
              <bdi dir="ltr">{item.start}</bdi>{" "}{toLabel}{" "}<bdi dir="ltr">{item.end}</bdi>
            </p>
            <h2 className={styles.name}>
              {item.titleLines ? item.titleLines.map((line, index) => (
                <span key={line}>{index > 0 ? <>{" "}<br className={styles.mobileBreak} /></> : null}{line}</span>
              )) : item.title}
            </h2>
          </div>
        </li>
      ))}
    </ol>
  );
}
