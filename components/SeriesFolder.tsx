import Link from "next/link";
import Image from "next/image";
import type { MessageSeries } from "@/content/types";

export function SeriesFolder({ series, compact = false }: { series: MessageSeries; compact?: boolean }) {
  const count = series.teachings.length;
  return (
    <Link className={`series-folder folder-${series.theme} ${compact ? "series-folder-compact" : ""}`} href={`/messages/${series.slug}`} aria-label={`Open ${series.title} collection`}>
      <span className="folder-object" aria-hidden="true">
        <span className="folder-back" />
        <span className="folder-sheet sheet-one">{series.artwork && <Image src={series.artwork.src} alt="" fill sizes="(max-width: 800px) 40vw, 220px" />}</span>
        <span className="folder-sheet sheet-two" />
        <span className="folder-front"><span className="folder-inscription">PRM<br />Message Vault</span></span>
      </span>
      <span className="folder-info">
        <strong>{series.title}</strong>
        <span>{count ? `${count} ${count === 1 ? "teaching" : "teachings"}` : "Teachings to be added"}</span>
      </span>
    </Link>
  );
}
