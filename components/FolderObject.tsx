import Image from "next/image";
import type { MessageSeries } from "@/content/types";

export function FolderObject({ series, featured = false }: { series: MessageSeries; featured?: boolean }) {
  const artwork = series.artwork ?? series.workingArtwork;

  return (
    <span className={`folder-object${artwork ? " folder-object-has-artwork" : ""}${featured ? " folder-object-featured" : ""}`} aria-hidden="true">
      <span className="folder-back" />
      <span className="folder-sheet sheet-two" />
      <span className="folder-sheet sheet-one">
        {artwork && <Image src={artwork.src} alt="" fill sizes={featured ? "(max-width: 800px) 85vw, 460px" : "(max-width: 800px) 65vw, 300px"} />}
      </span>
      <span className="folder-front"><span className="folder-inscription">PRM<br />Message Vault</span></span>
    </span>
  );
}
