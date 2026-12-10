import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function NotFound() {
  return <><SiteHeader theme="solid" /><main id="main" className="not-found-page section-space"><div className="page-shell"><p className="section-kicker">Page not found</p><h1>Find your way<br /><em>back to the story.</em></h1><p>This page may have moved or may not yet be part of the PRM website.</p><div className="hero-actions"><Link className="button button-gold" href="/">Go Home</Link><Link className="button button-outline" href="/messages">Explore Messages</Link></div></div></main><SiteFooter /></>;
}
