import Image from "next/image";
import type { ApprovedMedia } from "@/content/types";

type Props = {
  label: string;
  className?: string;
  tone?: "blue" | "gold" | "warm" | "dark";
  media?: ApprovedMedia;
  studySrc?: string;
  studyPosition?: string;
};

/** Visible, neutral development media slot. Replace with approved PRM media. */
export function MediaPlaceholder({ label, className = "", tone = "blue", media, studySrc, studyPosition }: Props) {
  if (media) return <figure className={`media-placeholder media-approved ${className}`}>
    <Image src={media.src} alt={media.alt} fill sizes="(max-width: 800px) 100vw, 50vw" style={{ objectPosition: media.focalPoint ?? "center" }} />
    {media.credit && <figcaption className="media-credit">{media.credit}</figcaption>}
  </figure>;
  return (
    <figure className={`media-placeholder media-${tone} ${studySrc ? "media-study" : ""} ${className}`} aria-label={`${label} photography pending`}>
      {studySrc ? <Image src={studySrc} alt="" fill sizes="(max-width: 800px) 100vw, 60vw" style={{ objectPosition: studyPosition ?? "center" }} /> : <span className="media-structure" aria-hidden="true"><i /><i /><i /></span>}
      <figcaption><span>PRM image study</span><strong>{label}</strong><small>Photography pending</small></figcaption>
    </figure>
  );
}
