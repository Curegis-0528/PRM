import Link from "next/link";
import { site } from "@/content/site";
import { integrations } from "@/content/fixtures";
import { directionsUrl } from "@/lib/links";

export function SiteFooter() {
  const mapUrl = directionsUrl(integrations.mapDestination);
  return (
    <footer className="site-footer">
      <div className="footer-top page-shell">
        <div className="footer-identity">
          <p className="footer-mark">PRM</p>
          <p>{site.name}</p>
          <strong>Discipleship Unto Dominion.</strong>
        </div>
        <nav aria-label="Footer navigation" className="footer-links">
          <div>
            <p>Discover</p>
            <Link href="/">Home</Link>
            <Link href="/about">About Us</Link>
            <Link href="/messages">Messages</Link>
            <Link href="/publications">Publications</Link>
          </div>
          <div>
            <p>Participate</p>
            <Link href="/foundation-school">Foundation School</Link>
            <Link href="/partnership">Partnership</Link>
            <Link href="/events/priesthood-summit">Priesthood Summit</Link>
            <Link href="/events/revival-summit">Revival Summit</Link>
            <Link href="/events/territorial-engagement">40 Days Territorial Engagement</Link>
          </div>
        </nav>
        <div className="footer-gathering">
          <p>Gather with us</p>
          <strong>Fridays & Saturdays<br />4:00 PM WAT</strong>
          <span>{site.address}</span>
          {mapUrl && <a href={mapUrl} target="_blank" rel="noopener noreferrer">Get directions</a>}
          {integrations.contactEmail && <a href={`mailto:${integrations.contactEmail}`}>Email PRM</a>}
          {integrations.contactPhone && <a href={`tel:${integrations.contactPhone}`}>Call PRM</a>}
          {integrations.telegramUrl && <a className="footer-telegram" href={integrations.telegramUrl} target="_blank" rel="noopener noreferrer" aria-label="PRM message archive on Telegram"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m21 3-3.7 18-5.8-4.2-2.9 2.4.6-4.8L20.8 3.3 7.1 13.1 3 11.8 21 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg><span>Telegram archive</span></a>}
        </div>
      </div>
      <div className="footer-bottom page-shell">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>Development preview · Content and imagery under review</span>
        <Link href="/privacy">Privacy</Link>
      </div>
    </footer>
  );
}
