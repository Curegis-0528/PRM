"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { getNextScheduledGathering, type NextGathering } from "@/lib/gatherings";

export function MeetingStrip() {
  const [next, setNext] = useState<NextGathering | null>(null);

  useEffect(() => {
    const update = () => setNext(getNextScheduledGathering());
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="meeting-strip" id="visit" aria-label="Visit a gathering">
      <div className="meeting-strip-inner">
        <div className="meeting-intro">
          <span className="meeting-sun" aria-hidden="true" />
          <div>
            <p className="meeting-kicker">Come gather with us</p>
            <p className="meeting-title">A place to grow together.</p>
          </div>
        </div>
        <div className="meeting-detail">
          <span className="meeting-label">{next?.isOverride ? "Confirmed schedule change" : "Next regular gathering"}</span>
          <strong>{next ? `${next.dayLabel}, ${next.dateLabel}` : "Fridays & Saturdays"}</strong>
          <span>{next?.timeLabel ?? "4:00 PM WAT"}</span>
        </div>
        <div className="meeting-detail meeting-address">
          <span className="meeting-label">Where we meet</span>
          <strong>{next?.venue ? "Confirmed venue" : "Abakaliki, Ebonyi State"}</strong>
          <span>{next?.venue ?? site.address}</span>
        </div>
      </div>
    </section>
  );
}
