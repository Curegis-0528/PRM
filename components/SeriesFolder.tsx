import Link from "next/link";
import Image from "next/image";
import type { MessageSeries } from "@/content/types";
import { getPublishedTeachings } from "@/content/service";

export function SeriesFolder({ series, compact = false }: { series: MessageSeries; compact?: boolean }) {
  const count = getPublishedTeachings(series).length;
  const artwork = series.artwork ?? series.workingArtwork;
  return (
    <Link className={`series-folder folder-${series.theme} ${compact ? "series-folder-compact" : ""}`} href={`/messages/${series.slug}`} aria-label={`Open ${series.title} collection`}>
      <span className="folder-object" aria-hidden="true">
        <span className="folder-back" />
        <span className="folder-sheet sheet-one">{artwork && <Image src={artwork.src} alt="" fill sizes="(max-width: 800px) 40vw, 220px" />}</span>
        <span className="folder-sheet sheet-two" />
        <span className="folder-front"><span className="folder-inscription">PRM<br />Message Vault</span></span>
      </span>
      <span className="folder-info">
        <strong>{series.title}</strong>
        <span>{count ? `${count} ${count === 1 ? "teaching" : "teachings"}` : "Explore the collection"}</span>
      </span>
    </Link>
  );
}
