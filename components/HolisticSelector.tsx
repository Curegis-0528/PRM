"use client";

import { useRef, useState } from "react";
import { site } from "@/content/site";

const descriptions = [
  "Growing in the knowledge of God, developing godly character and learning to live out the principles of righteousness in everyday life.",
  "Developing discipline, character, understanding and personal capacity for a purposeful and responsible life.",
  "Building healthy, responsible and Christ-centred relationships through Biblical understanding and practical wisdom.",
  "Cultivating integrity, competence and excellence in professional pursuits, businesses and contributions to society.",
  "Developing Biblical perspectives on financial responsibility, stewardship, diligence and growth.",
];

export function HolisticSelector() {
  const [active, setActive] = useState(0);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const select = (index: number) => {
    const next = (index + site.developmentAreas.length) % site.developmentAreas.length;
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div className="development-selector">
      <div className="development-tabs" role="tablist" aria-label="Five areas of development">
        {site.developmentAreas.map((area, index) => (
          <button
            key={area}
            ref={(element) => { refs.current[index] = element; }}
            type="button"
            id={`area-tab-${index}`}
            role="tab"
            aria-controls="area-panel"
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown" || event.key === "ArrowRight") { event.preventDefault(); select(index + 1); }
              if (event.key === "ArrowUp" || event.key === "ArrowLeft") { event.preventDefault(); select(index - 1); }
              if (event.key === "Home") { event.preventDefault(); select(0); }
              if (event.key === "End") { event.preventDefault(); select(site.developmentAreas.length - 1); }
            }}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>{area}
          </button>
        ))}
      </div>
      <div id="area-panel" className="development-panel" role="tabpanel" aria-labelledby={`area-tab-${active}`} tabIndex={0}>
        <span className="development-index">0{active + 1} / 05</span>
        <h3>{site.developmentAreas[active]}</h3>
        <p>{descriptions[active]}</p>
        <span className="development-form" aria-hidden="true"><i /><i /><i /></span>
      </div>
    </div>
  );
}
