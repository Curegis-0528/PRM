import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { UpcomingEdition } from "@/components/UpcomingEdition";
import { EventTimeline } from "@/components/EventTimeline";
import { getEventFamily } from "@/content/service";

export const metadata: Metadata = { title: "Revival Summit", description: "Explore the purpose and past themes of PRM's Revival Summit." };
export const dynamic = "force-dynamic";

export default function RevivalSummitPage() {
  const event = getEventFamily("revival-summit");
  return <><SiteHeader theme="solid" /><main id="main" className="revival-page">
    <section className="revival-opening"><div className="revival-opening-art" aria-hidden="true"><span /><span /><span /></div><div className="page-shell"><p className="section-kicker">Annual gathering / Typically {event.typicalMonth}</p><h1>Revival<br /><em>Summit.</em></h1><p>A gathering of believers for spiritual strengthening and renewed commitment to the mandate of righteousness.</p><small>Official edition art and photography pending</small></div></section>
    <section className="revival-about section-space"><div className="page-shell revival-about-grid"><div><p className="section-kicker">About the summit</p><h2>A people strengthened<br /><em>for the mandate.</em></h2></div><p>Revival Summit gathers believers around the Word and the ministry’s mandate of righteousness. Each edition will take its visual direction from its approved theme and artwork.</p></div></section>
    <section className="event-upcoming section-space"><div className="page-shell"><p className="section-kicker">Upcoming edition</p><h2>The next chapter<br /><em>of the journey.</em></h2><UpcomingEdition id="revival-summit" emptyDetail="Registration is unavailable until PRM confirms dates, theme, venue and intake status." /></div></section>
    <section className="revival-journey section-space"><div className="page-shell"><p className="section-kicker">The journey so far</p><h2>Four seasons.<br /><em>One continuing mandate.</em></h2><EventTimeline editions={event.editions} /></div></section>
    <section className="event-moments section-space"><div className="page-shell event-moments-grid"><MediaPlaceholder label="Revival Summit moments" tone="gold" studySrc="/visual-studies/connected-panels.webp" /><div><p className="section-kicker">Summit moments</p><h2>Gathered for<br /><em>the life of righteousness.</em></h2><p>Highlights, teaching links and approved photographs will be added when supplied.</p><Link className="editorial-link" href="/messages">Explore Messages <span aria-hidden="true">↗</span></Link></div></div></section>
  </main><SiteFooter /></>;
}
