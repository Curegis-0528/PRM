import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ShareLink } from "@/components/ShareLink";
import { getPublishedSeries, getPublishedTeachings, getSeriesBySlug } from "@/content/service";
import { TELEGRAM_CHANNEL_URL } from "@/content/teaching-catalog";
import { displayTeachingTitle } from "@/lib/teaching-title";

type Props = { params: Promise<{ "series-slug": string }> };

function displayDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${date}T00:00:00Z`));
}

export function generateStaticParams() {
  return getPublishedSeries().map((series) => ({ "series-slug": series.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params)["series-slug"];
  const series = getSeriesBySlug(slug);
  return { title: series?.title ?? "Collection not found", description: series ? `Explore ${series.title} in the PRM Message Vault.` : undefined };
}

export default async function SeriesPage({ params }: Props) {
  const slug = (await params)["series-slug"];
  const series = getSeriesBySlug(slug);
  if (!series) notFound();
  const teachings = getPublishedTeachings(series);
  const artwork = series.artwork ?? series.workingArtwork;

  return (
    <>
      <SiteHeader theme="solid" />
      <main id="main" className={`series-page folder-${series.theme}`}>
        <section className="series-opening section-space"><div className="page-shell"><Link className="back-to-vault" href="/messages#vault">Back to Vault</Link><div className="series-opening-grid"><div><p className="section-kicker">The Message Vault / Collection</p><h1>{series.title}</h1><p>{series.description ?? "A teaching collection from Pillars of Righteousness Ministries. Approved series notes will be added when supplied."}</p>{series.minister && <p className="series-minister">{series.minister}</p>}<ShareLink /></div>{artwork ? <figure className="series-hero-artwork"><Image src={artwork.src} alt={artwork.alt} width={artwork.width} height={artwork.height} sizes="(max-width: 800px) 100vw, 520px" /><figcaption>{series.workingArtwork && !series.artwork ? "Working image for design review · Event details in the flyer are not collection information" : "Series artwork"}</figcaption></figure> : <div className="series-hero-folder" aria-label="Official collection artwork pending"><span className="folder-object" aria-hidden="true"><span className="folder-back" /><span className="folder-sheet sheet-one" /><span className="folder-sheet sheet-two" /><span className="folder-front"><span className="folder-inscription">PRM<br />Message Vault</span></span></span><small>Official series artwork pending</small></div>}</div></div></section>
        <section className="series-teachings section-space" aria-labelledby="teachings-title"><div className="page-shell"><div className="teachings-heading"><p className="section-kicker">Inside the collection</p><h2 id="teachings-title">Individual teachings.</h2>{teachings.length > 0 && <span>{teachings.length} {teachings.length === 1 ? "teaching" : "teachings"}</span>}</div>{teachings.length ? <ol className="teaching-list">{teachings.map((teaching) => <li key={teaching.id} id={teaching.id}><span className="teaching-sequence">{String(teaching.sequence).padStart(2, "0")}</span><div className="teaching-copy"><strong>{displayTeachingTitle(teaching)}</strong>{teaching.datedAt && <time dateTime={teaching.datedAt}>{displayDate(teaching.datedAt)}</time>}{teaching.minister && <span>{teaching.minister}</span>}</div>{teaching.telegramUrl || teaching.audioUrl ? <a href={teaching.telegramUrl ?? teaching.audioUrl} target="_blank" rel="noopener noreferrer">{teaching.telegramUrl ? "Listen on Telegram" : "Listen to teaching"} <span aria-hidden="true">↗</span></a> : <span className="teaching-pending">Listening link pending</span>}</li>)}</ol> : <div className="teaching-empty"><p>Explore more teachings from the ministry on Telegram.</p><a className="editorial-link" href={TELEGRAM_CHANNEL_URL} target="_blank" rel="noopener noreferrer">Visit the Telegram archive <span aria-hidden="true">↗</span></a></div>}</div></section>
      </main>
      <SiteFooter />
    </>
  );
}
