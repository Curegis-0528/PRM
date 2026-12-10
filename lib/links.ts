/** Destination must be verified by PRM before it is added to public settings. */
export function directionsUrl(destination: string | null): string | null {
  if (!destination?.trim()) return null;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination.trim())}`;
}

export function safePublicHref(value: string | null | undefined): string | null {
  if (!value) return null;
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  try { return new URL(value).protocol === "https:" ? value : null; }
  catch { return null; }
}
