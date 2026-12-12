"use client";

import { useMemo, useState } from "react";
import type { MessageSeries } from "@/content/types";
import { SeriesFolder } from "@/components/SeriesFolder";
import { displayTeachingTitle } from "@/lib/teaching-title";

export function VaultSearch({ series }: { series: MessageSeries[] }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    if (!needle) return series;
    return series.filter((item) =>
      item.title.toLocaleLowerCase().includes(needle) ||
      item.description?.toLocaleLowerCase().includes(needle) ||
      item.teachings.some((teaching) => teaching.state === "published" &&
        (teaching.title.toLocaleLowerCase().includes(needle) || displayTeachingTitle(teaching).toLocaleLowerCase().includes(needle) || teaching.summary?.toLocaleLowerCase().includes(needle)))
    );
  }, [query, series]);

  return (
    <div className="vault-search">
      <label htmlFor="vault-query">Search the Message Vault</label>
      <div className="vault-search-field"><span aria-hidden="true">⌕</span><input id="vault-query" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search collections and teachings" autoComplete="off" /></div>
      <p className="vault-count" role="status">{query.trim() ? `${results.length} ${results.length === 1 ? "collection" : "collections"} found` : `${results.length} collections`}</p>
      {results.length ? <div className="vault-grid">{results.map((item) => <SeriesFolder key={item.id} series={item} />)}</div> : <div className="vault-empty"><h3>No matching collections.</h3><p>Try another title or topic. Individual teaching titles will become searchable as approved metadata is added.</p><button type="button" onClick={() => setQuery("")}>Clear search</button></div>}
    </div>
  );
}
