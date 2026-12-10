import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { AvailabilityNotice } from "@/components/AvailabilityNotice";

export const metadata: Metadata = { title: "Partnership", description: "Learn about partnership with Pillars of Righteousness Ministries and its mandate for the land." };

export default function PartnershipPage() {
  return <><SiteHeader theme="solid" /><main id="main" className="partnership-page">
    <section className="partner-opening"><div className="page-shell"><p className="section-kicker">Partnership / The mandate</p><h1>Labour with us for the<br /><em>redemption of the land.</em></h1><p>Become part of a mandate committed to building men, advancing righteousness and labouring for the liberation of the land.</p></div><span className="partner-opening-line" aria-hidden="true" /></section>
    <section className="partner-vision section-space"><div className="page-shell partner-vision-grid"><div><p className="section-kicker">The vision we are advancing</p><h2>A work greater<br /><em>than ourselves.</em></h2><p>The ministry’s vision is to build men into spiritual maturity through Biblical, holistic discipleship. Its mission reaches toward the redemption and liberation of the land.</p><Link className="editorial-link" href="/about">Read Our Vision <span aria-hidden="true">↗</span></Link></div><MediaPlaceholder label="Corporate gathering" tone="warm" studySrc="/visual-studies/connected-panels.webp" /></div></section>
    <section className="partner-significance section-space"><div className="page-shell"><p className="section-kicker">Together in the work</p><h2>Sharing in a<br /><em>lasting mandate.</em></h2><p>Partnership is an invitation to participate in the ministry’s work. Specific ways to partner will be described when PRM confirms its categories, responsibilities and process.</p></div></section>
    <section className="partner-interest section-space" id="interest"><div className="page-shell partner-interest-grid"><div><p className="section-kicker">Become a ministry partner</p><h2>Take the next step<br /><em>with us.</em></h2><p>The partnership interest process is being prepared with the ministry. No personal information is being collected on this preview.</p></div><AvailabilityNotice title="Partnership interest is not open yet" detail="The secure form, intake rules and privacy notice will be enabled after they are confirmed by PRM." /></div></section>
  </main><SiteFooter /></>;
}
