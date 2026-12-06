"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

type DayHours = { openMin: number; closeMin: number; openLabel: string; closeLabel: string };

function parseTime(t: string): number {
  const m = t.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!m) return 0;
  let h = parseInt(m[1], 10);
  const min = parseInt(m[2], 10);
  const ap = m[3].toUpperCase();
  if (ap === "PM" && h !== 12) h += 12;
  if (ap === "AM" && h === 12) h = 0;
  return h * 60 + min;
}

const DAY_ORDER = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const hoursByDay: Record<string, DayHours> = Object.fromEntries(
  site.hours.map((h) => {
    const [openLabel, closeLabel] = h.time.split("–").map((s) => s.trim());
    const openMin = parseTime(openLabel);
    let closeMin = parseTime(closeLabel);
    // "12:00 AM" close means end of day (midnight), e.g. Fri/Sat.
    if (closeMin === 0) closeMin = 1440;
    return [h.day, { openMin, closeMin, openLabel, closeLabel }];
  })
);

function karachiNow(): { day: string; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Karachi",
    weekday: "long",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = get("weekday");
  let hour = parseInt(get("hour"), 10);
  if (hour === 24) hour = 0;
  const minute = parseInt(get("minute"), 10);
  return { day, minutes: hour * 60 + minute };
}

function status(): { open: boolean; label: string } {
  const { day, minutes } = karachiNow();
  const today = hoursByDay[day];
  if (today && minutes >= today.openMin && minutes < today.closeMin) {
    return { open: true, label: `Open Now · Closes ${today.closeLabel}` };
  }
  if (today && minutes < today.openMin) {
    return { open: false, label: `Closed · Opens ${today.openLabel}` };
  }
  const idx = DAY_ORDER.indexOf(day);
  const nextDay = DAY_ORDER[(idx + 1) % 7];
  const next = hoursByDay[nextDay];
  return { open: false, label: `Closed · Opens ${next?.openLabel ?? "12:00 PM"}` };
}

/** Live open/closed pill computed from lib/site.ts hours (Asia/Karachi). */
export default function OpenNow() {
  const [s, setS] = useState<{ open: boolean; label: string } | null>(null);

  useEffect(() => {
    const update = () => setS(status());
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  if (!s) return null;
  return (
    <span className={`open-now ${s.open ? "is-open" : "is-closed"}`} role="status">
      <span className="dot" aria-hidden="true" />
      {s.label}
    </span>
  );
}
