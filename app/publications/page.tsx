import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getPublishedPublications } from "@/content/service";

export const metadata: Metadata = { title: "Publications", description: "Written resources from Pillars of Righteousness Ministries." };

export default function PublicationsPage() {
  const books = getPublishedPublications();
  return <><SiteHeader theme="solid" /><main id="main" className="publications-page">
    <section className="publications-opening section-space"><div className="page-shell"><p className="section-kicker">Written resources</p><h1>Truths to study.<br /><em>Truths to live by.</em></h1><p>Explore written resources from the ministry to deepen your understanding of Biblical truths and support your journey towards spiritual maturity.</p></div></section>
    <section className="publications-list section-space"><div className="page-shell"><div className="publications-list-head"><p className="section-kicker">The collection</p><span>{books.length} published resources</span></div>{books.length ? <div className="publication-grid">{books.map((book) => <Link key={book.id} href={`/publications/${book.slug}`}><div className="publication-cover">{book.cover ? <Image src={book.cover.src} alt={book.cover.alt} width={book.cover.width} height={book.cover.height} /> : <span>Cover pending</span>}</div><strong>{book.title}</strong><span>{book.author}</span></Link>)}</div> : <div className="publications-empty"><div className="shelf-forms" aria-hidden="true"><i /><i /><i /><i /></div><h2>A collection in preparation.</h2><p>Publication titles, covers, files and distribution permissions have not yet been supplied. Approved written resources will appear here when available.</p><Link className="editorial-link" href="/messages">Explore the Message Vault <span aria-hidden="true">↗</span></Link></div>}</div></section>
  </main><SiteFooter /></>;
}
