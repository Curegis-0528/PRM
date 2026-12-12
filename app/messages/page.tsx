import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SeriesFolder } from "@/components/SeriesFolder";
import { integrations } from "@/content/fixtures";
import { getCurrentSeries, getLatestCurrentTeaching, getPublishedPublications, getPublishedSeries } from "@/content/service";
import { displayTeachingTitle } from "@/lib/teaching-title";

export const metadata: Metadata = {
  title: "Messages",
  description: "Explore the Message Vault and written resources of Pillars of Righteousness Ministries.",
};

export default function MessagesPage() {
  const current = getCurrentSeries();
  const latest = getLatestCurrentTeaching();
  const series = getPublishedSeries();
  const books = getPublishedPublications();

  return (
    <>
      <SiteHeader theme="solid" />
      <main id="main" className="messages-page">
        <section className="messages-opening section-space" aria-labelledby="messages-title"><div className="page-shell messages-opening-grid"><div><p className="section-kicker">The Message Vault · Currently teaching</p><h1 id="messages-title">Grow in the<br /><em>knowledge of God.</em></h1><p>Explore teachings for spiritual maturity, Biblical understanding and the practical life of righteousness.</p></div><div className="current-vault"><div className="current-vault-art" aria-hidden="true"><span /><span /><span /></div><div><span className="overline">Currently teaching</span>{current ? <><h2>{current.title}</h2><p>{latest ? `Latest teaching: ${displayTeachingTitle(latest)}` : "The latest teaching will appear when approved."}</p><Link href={`/messages/${current.slug}`}>Explore the Series</Link></> : <><h2>A growing collection of the Word.</h2><p>No current series is designated yet. Explore the collections below while PRM confirms its current teaching series.</p><Link href="#vault">Explore the Vault</Link></>}</div></div></div></section>

        <section className="message-vault-section section-space" id="vault" aria-labelledby="vault-title"><div className="page-shell"><div className="vault-heading"><p className="section-kicker">All message series · The Message Vault</p><h2 id="vault-title">Explore the fullness<br /><em>of the Word.</em></h2><p>Discover our collection of teaching series, covering the foundations of the Christian faith, spiritual growth, priesthood, purpose, wisdom and practical Christian living.</p></div><div className="vault-index"><p className="vault-index-count">{series.length} collections</p><div className="vault-grid">{series.map((item) => <SeriesFolder key={item.id} series={item} />)}</div></div></div></section>

        <section className="written-section section-space" aria-labelledby="written-title"><div className="page-shell written-layout"><div><p className="section-kicker">Written publications</p><h2 id="written-title">Truths to study.<br /><em>Truths to live by.</em></h2><p>Explore written resources from the ministry to deepen your understanding of Biblical truths and support your journey towards spiritual maturity.</p><Link className="editorial-link" href="/publications">Browse Publications <span aria-hidden="true">↗</span></Link></div><div className="publication-shelf">{books.length ? books.map((book) => <Link key={book.id} href={`/publications/${book.slug}`}><strong>{book.title}</strong><span>{book.author}</span></Link>) : <div className="shelf-empty"><span className="shelf-forms" aria-hidden="true"><i /><i /><i /></span><p>Approved publication covers and files will be placed here when supplied.</p></div>}</div></div></section>

        <section className="telegram-section section-space" aria-labelledby="telegram-title"><div className="page-shell telegram-layout"><div><p className="section-kicker">Telegram archive</p><h2 id="telegram-title">Stay connected<br /><em>to the Word.</em></h2><p>Access the complete message archive and stay connected to the ministry&apos;s teachings through its Telegram channel.</p></div><div className="telegram-action">{integrations.telegramUrl ? <a className="button button-gold" href={integrations.telegramUrl} target="_blank" rel="noopener noreferrer">Join Our Telegram Channel</a> : <p>The official Telegram link is awaiting verification. It will be available here when supplied by the ministry.</p>}</div></div></section>
      </main>
      <SiteFooter />
    </>
  );
}
