import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ShareLink } from "@/components/ShareLink";
import { getPublishedPublications } from "@/content/service";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return getPublishedPublications().map((item) => ({ slug: item.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const book = getPublishedPublications().find((item) => item.slug === slug);
  return { title: book?.title ?? "Publication not found", description: book?.description };
}

export default async function PublicationPage({ params }: Props) {
  const { slug } = await params;
  const book = getPublishedPublications().find((item) => item.slug === slug);
  if (!book) notFound();
  return <><SiteHeader theme="solid" /><main id="main" className="publication-detail section-space"><div className="page-shell"><Link className="back-to-vault" href="/publications">Back to Publications</Link><p className="section-kicker">Written publication</p><h1>{book.title}</h1>{book.author && <p>By {book.author}</p>}{book.description && <p>{book.description}</p>}{book.permittedUrl ? <a className="button button-gold" href={book.permittedUrl} target="_blank" rel="noopener noreferrer">Read Publication</a> : <p>Reading access has not yet been approved for this publication.</p>}<ShareLink label="Share this publication" /></div></main><SiteFooter /></>;
}
