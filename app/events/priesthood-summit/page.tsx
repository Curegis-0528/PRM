import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { UpcomingEdition } from "@/components/UpcomingEdition";
import { getEventFamily } from "@/content/service";

export const metadata: Metadata = { title: "Priesthood Summit", description: "Explore the purpose and past themes of PRM's Priesthood Summit." };
export const dynamic = "force-dynamic";

export default function PriesthoodSummitPage() {
  const event = getEventFamily("priesthood-summit");
  return <><SiteHeader theme="solid" /><main id="main" className="priesthood-page">
    <section className="priesthood-opening section-space"><div className="page-shell priesthood-opening-grid"><div><p className="section-kicker">Annual gathering / Typically {event.typicalMonth}</p><h1>Priesthood<br /><em>Summit.</em></h1><p>A gathering centred on priesthood, spiritual maturity and the responsibilities of the believer.</p></div><div className="priesthood-symbol" aria-hidden="true"><span /><span /><span /></div></div></section>
    <section className="event-about section-space"><div className="page-shell event-about-grid"><MediaPlaceholder label="Priesthood and prayer" tone="dark" studySrc="/visual-studies/archive-folios.webp" /><div><p className="section-kicker">About the summit</p><h2>Understanding our<br /><em>responsibilities as priests.</em></h2><p>Priesthood is a central focus of the ministry’s life and teaching. The summit is a focused gathering around spiritual maturity and practicing Christianity.</p></div></div></section>
    <section className="event-upcoming section-space"><div className="page-shell"><p className="section-kicker">Upcoming edition</p><h2>Gathering around<br /><em>priesthood.</em></h2><UpcomingEdition id="priesthood-summit" emptyDetail="Confirmed dates, theme, schedule and registration details will appear here when PRM publishes them." /></div></section>
    <section className="priesthood-archive section-space"><div className="page-shell"><p className="section-kicker">Previous editions</p><h2>A continuing<br /><em>journey.</em></h2><div className="priesthood-editions">{event.editions.map((edition) => <article key={edition.id}><span>{edition.year}</span><h3>{edition.theme}</h3><p>Historical theme supplied by PRM. Edition artwork and archive materials pending.</p></article>)}</div></div></section>
    <section className="event-moments section-space"><div className="page-shell event-moments-grid"><div><p className="section-kicker">Summit moments</p><h2>Lives gathered<br /><em>around the Word.</em></h2><p>Approved highlights and photographs from past gatherings will be added when available.</p><Link className="editorial-link" href="/messages">Explore Messages <span aria-hidden="true">↗</span></Link></div><MediaPlaceholder label="Priesthood Summit moments" tone="warm" studySrc="/visual-studies/paper-study.webp" /></div></section>
  </main><SiteFooter /></>;
}
