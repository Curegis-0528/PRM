"use client";

import { useState } from "react";

export function ShareLink({ label = "Share this collection" }: { label?: string }) {
  const [status, setStatus] = useState("");
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: document.title, url: location.href });
      else { await navigator.clipboard.writeText(location.href); setStatus("Link copied to clipboard."); }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus("Sharing is unavailable on this device.");
    }
  };
  return <span className="share-link"><button type="button" onClick={share}>{label}</button><span role="status">{status}</span></span>;
}
