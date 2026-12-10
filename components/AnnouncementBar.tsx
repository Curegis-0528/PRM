"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Announcement } from "@/content/types";
import { safePublicHref } from "@/lib/links";
import { activeAnnouncement } from "@/lib/announcements";

export function AnnouncementBar({ announcements }: { announcements: Announcement[] }) {
  const [now, setNow] = useState<number | null>(null);
  const [dismissed, setDismissed] = useState<string[]>([]);

  useEffect(() => {
    const refresh = () => setNow(Date.now());
    refresh();
    const timer = window.setInterval(refresh, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const current = now === null ? null : activeAnnouncement(announcements, new Date(now), dismissed);

  if (!current) return null;
  const href = safePublicHref(current.href);
  return <aside className="announcement-bar" aria-label="Ministry announcement">
    <div className="page-shell announcement-inner"><strong>{current.title}</strong><span>{current.message}</span>
      {href && <Link href={href}>Learn more</Link>}
      <button type="button" aria-label="Dismiss announcement" onClick={() => setDismissed((items) => [...items, current.id])}>×</button>
    </div>
  </aside>;
}
