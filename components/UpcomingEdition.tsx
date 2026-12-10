import { AvailabilityNotice } from "@/components/AvailabilityNotice";
import { getUpcomingEdition } from "@/content/service";
import { resolveEventEdition } from "@/lib/event-lifecycle";

type EventId = "priesthood-summit" | "revival-summit";

export function UpcomingEdition({ id, emptyDetail }: { id: EventId; emptyDetail: string }) {
  const edition = getUpcomingEdition(id);
  if (!edition) return <AvailabilityNotice title="No upcoming edition has been announced" detail={emptyDetail} />;

  const status = resolveEventEdition(edition);
  const label = status.phase === "during" ? "In progress" : status.phase === "upcoming" ? "Announced" : status.phase === "completed" ? "Completed" : status.phase === "cancelled" ? "Cancelled" : status.phase === "postponed" ? "Postponed" : "Dates pending";
  const date = (value: string) => new Intl.DateTimeFormat("en-NG", { timeZone: "Africa/Lagos", day: "numeric", month: "long", year: "numeric" }).format(new Date(`${value}T12:00:00Z`));
  return <article className="upcoming-edition">
    <span className="overline">{label} · {edition.year}</span>
    <h3>{edition.theme}</h3>
    {status.confirmedDates && <p>{date(edition.startDate!)}{edition.endDate !== edition.startDate ? ` — ${date(edition.endDate!)}` : ""}</p>}
    {edition.venue && <p>{edition.venue}</p>}
    {edition.schedule && <p>{edition.schedule}</p>}
    {status.phase === "cancelled" || status.phase === "postponed" ? <p>Registration is unavailable. Updated information will be published when confirmed.</p> :
      status.registrationOpen ? <a className="button button-gold" href={edition.registrationUrl} target="_blank" rel="noopener noreferrer">Register for this edition</a> :
      <p>Registration is not currently available.</p>}
  </article>;
}
