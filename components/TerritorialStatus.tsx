import { AvailabilityNotice } from "@/components/AvailabilityNotice";
import { getCurrentTerritorialSeason } from "@/content/service";
import { resolveTerritorialSeason } from "@/lib/event-lifecycle";

export function TerritorialStatus() {
  const season = getCurrentTerritorialSeason();
  if (!season) return <AvailabilityNotice title="No active engagement has been confirmed" detail="An active day count and participation instructions will appear only after PRM provides approved start and end dates." />;
  const status = resolveTerritorialSeason(season);
  if (status.phase === "completed") return <AvailabilityNotice title="No active engagement has been confirmed" detail="The most recent confirmed season has ended. A new season will appear when PRM announces it." />;
  if (status.phase === "invalid-dates") return <AvailabilityNotice title="Season dates need confirmation" detail="The supplied date range does not match a 40-day season. No day count or participation action is shown." />;
  if (status.phase === "cancelled") return <AvailabilityNotice title="This season is cancelled" detail="Updated participation information will appear if PRM confirms a new season." />;
  return <article className="territorial-active">
    <span className="overline">{status.phase === "active" ? `Day ${status.dayNumber} of 40` : "Confirmed upcoming season"}</span>
    <h3>{season.label}</h3>
    <p>{season.startDate} — {season.endDate} · WAT calendar dates</p>
    {season.instructions ? <p>{season.instructions}</p> : <p>Participation instructions have not yet been supplied.</p>}
  </article>;
}
