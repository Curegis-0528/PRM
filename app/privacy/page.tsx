import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = { title: "Privacy in this Preview", description: "Current data-handling status of the PRM website development preview." };

export default function PrivacyPage() {
  return <><SiteHeader theme="solid" /><main id="main" className="privacy-page section-space"><div className="page-shell privacy-content"><p className="section-kicker">Development preview</p><h1>Privacy in this<br /><em>preview.</em></h1><p>This website is under development. The partnership, Foundation School and event registration forms are not active, and the PRM website does not currently accept personal submissions through this preview.</p><p>No analytics or embedded third-party media have been configured in the application. The hosting provider may process routine technical request data to serve the site; its own privacy terms apply to that processing.</p><p>Before live submissions or analytics are enabled, PRM will review and publish a complete privacy notice covering collection, use, retention, access and contact details.</p><Link className="editorial-link" href="/">Return Home <span aria-hidden="true">↗</span></Link></div></main><SiteFooter /></>;
}
