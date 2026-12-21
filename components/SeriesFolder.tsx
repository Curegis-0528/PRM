import Link from "next/link";
import type { MessageSeries } from "@/content/types";
import { getPublishedTeachings } from "@/content/service";
import { FolderObject } from "@/components/FolderObject";

export function SeriesFolder({ series, compact = false }: { series: MessageSeries; compact?: boolean }) {
  const count = getPublishedTeachings(series).length;
  return (
    <Link className={`series-folder folder-${series.theme} ${compact ? "series-folder-compact" : ""}`} href={`/messages/${series.slug}`} aria-label={`Open ${series.title} collection`}>
      <FolderObject series={series} />
      <span className="folder-info">
        <strong>{series.title}</strong>
        <span>{count ? `${count} ${count === 1 ? "teaching" : "teachings"}` : "Explore the collection"}</span>
      </span>
    </Link>
  );
}
