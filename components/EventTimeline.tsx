"use client";

import { useRef, useState } from "react";
import type { EventEdition } from "@/content/types";

export function EventTimeline({ editions }: { editions: EventEdition[] }) {
  const [active, setActive] = useState(editions.length - 1);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const edition = editions[active];
  const select = (index: number) => {
    const next = (index + editions.length) % editions.length;
    setActive(next);
    tabs.current[next]?.focus();
  };
  return (
    <div className="event-timeline">
      <div className="timeline-years" role="tablist" aria-label="Revival Summit editions">
        {editions.map((item, index) => <button key={item.id} ref={(element) => { tabs.current[index] = element; }} id={`edition-tab-${item.year}`} type="button" role="tab" aria-selected={active === index} aria-controls="edition-panel" tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={(event) => { if (event.key === "ArrowRight") { event.preventDefault(); select(index + 1); } if (event.key === "ArrowLeft") { event.preventDefault(); select(index - 1); } if (event.key === "Home") { event.preventDefault(); select(0); } if (event.key === "End") { event.preventDefault(); select(editions.length - 1); } }}>{item.year}</button>)}
      </div>
      <div className="timeline-panel" id="edition-panel" role="tabpanel" aria-labelledby={`edition-tab-${edition.year}`} tabIndex={0}>
        <span>Revival Summit {edition.year}</span>
        <h3>{edition.theme}</h3>
        <p>Historical theme supplied by PRM. Edition artwork, photographs and teaching links are pending.</p>
      </div>
    </div>
  );
}
