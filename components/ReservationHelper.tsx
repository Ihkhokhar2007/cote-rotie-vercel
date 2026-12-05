"use client";

import { useMemo, useState } from "react";
import { site } from "@/lib/site";
import CtaButton from "@/components/CtaButton";

const TIMES = [
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
  "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM",
  "9:00 PM", "9:30 PM", "10:00 PM", "10:30 PM",
];

function todayISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function prettyDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString("en-PK", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

export default function ReservationHelper({ compact = false }: { compact?: boolean }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("7:00 PM");
  const [guests, setGuests] = useState("2");
  const [seating, setSeating] = useState("Terrace");
  const [name, setName] = useState("");

  const href = useMemo(() => {
    const parts = [
      "Hello Côte Rôtie, I would like to book a table.",
      date ? `Date: ${prettyDate(date)}` : "Date: (please confirm availability)",
      `Time: ${time}`,
      `Guests: ${guests}`,
      `Seating: ${seating}`,
    ];
    if (name.trim()) parts.push(`Name: ${name.trim()}`);
    parts.push("Please confirm my reservation. Thank you!");
    return `https://wa.me/923162882880?text=${encodeURIComponent(parts.join("\n"))}`;
  }, [date, time, guests, seating, name]);

  return (
    <div className={`reserve-box${compact ? " reserve-compact" : ""}`}>
      <div className="reserve-grid">
        <label>
          <span>Date</span>
          <input type="date" min={todayISO()} value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label>
          <span>Time</span>
          <select value={time} onChange={(e) => setTime(e.target.value)}>
            {TIMES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Guests</span>
          <select value={guests} onChange={(e) => setGuests(e.target.value)}>
            {["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"].map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Seating</span>
          <select value={seating} onChange={(e) => setSeating(e.target.value)}>
            <option>Terrace</option>
            <option>Indoor</option>
            <option>No preference</option>
          </select>
        </label>
        {!compact && (
          <label className="reserve-name">
            <span>Your name (optional)</span>
            <input type="text" placeholder="e.g. Ahmed" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </label>
        )}
      </div>
      <div className="reserve-actions">
        <CtaButton href={site.phoneHref} icon="call">
          Call to Reserve — {site.phoneDisplay}
        </CtaButton>
        <CtaButton href={href} icon="whatsapp" external>
          Send Details on WhatsApp
        </CtaButton>
      </div>
      <p className="reserve-note">
        Reservations are taken by phone. Prefer messaging? The WhatsApp button prepares your
        details to send — the restaurant confirms directly.
      </p>
    </div>
  );
}
