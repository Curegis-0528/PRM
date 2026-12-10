import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AvailabilityNotice } from "@/components/AvailabilityNotice";

export const metadata: Metadata = { title: "Foundation School", description: "Discover Foundation School at Pillars of Righteousness Ministries." };

export default function FoundationSchoolPage() {
  return <><SiteHeader theme="solid" /><main id="main" className="foundation-page">
    <section className="foundation-opening"><div className="page-shell foundation-opening-grid"><div><p className="section-kicker">Foundation School / The beginning</p><h1>Build on the<br /><em>right foundation.</em></h1><p>Foundation School is an opportunity to establish sound Biblical foundations for a life of spiritual growth, understanding and maturity.</p><Link className="editorial-link" href="/messages">Explore Our Teachings <span aria-hidden="true">↗</span></Link></div><div className="foundation-symbol" aria-hidden="true"><span /><span /><span /><span /></div></div></section>
    <section className="foundation-content section-space"><div className="page-shell foundation-content-grid"><div><p className="section-kicker">A place to begin</p><h2>Grow in the<br /><em>knowledge of God.</em></h2><p>Our vision of Biblical, holistic discipleship includes spiritual and moral, personal, relationship, career and business, and financial development.</p></div><div className="foundation-steps"><p>Foundation School details</p><ol><li>Purpose: Biblical foundations for growth</li><li>Duration and curriculum: to be confirmed</li><li>Next intake and schedule: to be announced</li></ol></div></div></section>
    <section className="foundation-register section-space"><div className="page-shell"><p className="section-kicker">Registration</p><h2>Your journey<br /><em>can begin here.</em></h2><AvailabilityNotice title="Registration is not open yet" detail="PRM has not supplied an approved intake schedule, registration rules or secure submission destination. This preview does not collect personal data." /></div></section>
  </main><SiteFooter /></>;
}
