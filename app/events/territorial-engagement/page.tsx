import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TerritorialStatus } from "@/components/TerritorialStatus";

export const metadata: Metadata = { title: "40 Days Territorial Engagement", description: "Learn about PRM's seasons of territorial engagement." };
export const dynamic = "force-dynamic";

export default function TerritorialEngagementPage() {
  return <><SiteHeader theme="solid" /><main id="main" className="territory-page">
    <section className="territory-opening section-space"><div className="page-shell"><p className="section-kicker">40 Days Territorial Engagement</p><h1>Labouring for the<br /><em>redemption of the land.</em></h1><p>Twice a year, we enter seasons of focused territorial engagement as we labour for the redemption and liberation of the land, leading up to the Priesthood and Revival Summits.</p></div></section>
    <section className="territory-rhythm section-space"><div className="page-shell territory-rhythm-grid"><div><p className="section-kicker">A rhythm of prayer</p><h2>Focused seasons.<br /><em>Shared purpose.</em></h2></div><div><article><span>First season</span><strong>Typically begins in April</strong><p>Leads toward Priesthood Summit. Exact dates and participation guidance will be published only when confirmed.</p></article><article><span>Second season</span><strong>Typically begins in October</strong><p>Leads toward Revival Summit. Exact dates and participation guidance will be published only when confirmed.</p></article></div></div></section>
    <section className="territory-status section-space"><div className="page-shell"><p className="section-kicker">Current engagement</p><h2>Praying with<br /><em>shared purpose.</em></h2><TerritorialStatus /><Link className="editorial-link" href="/about#gatherings">Explore Our Gatherings <span aria-hidden="true">↗</span></Link></div></section>
  </main><SiteFooter /></>;
}
