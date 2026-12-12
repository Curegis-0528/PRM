import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { HolisticSelector } from "@/components/HolisticSelector";
import { getPublishedTestimonies } from "@/content/service";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Discover the vision, mission, values and holistic discipleship of Pillars of Righteousness Ministries.",
};

export default function AboutPage() {
  const stories = getPublishedTestimonies();
  return (
    <>
      <SiteHeader theme="solid" />
      <main id="main" className="about-page">
        <section className="about-opening page-shell" aria-labelledby="about-title">
          <div><p className="section-kicker">Pillars of Righteousness Ministries</p><h1 id="about-title">Building men.<br /><em>Advancing righteousness.</em></h1><p>A people committed to the life of righteousness, the maturity of believers and the redemption of the land.</p></div>
          <MediaPlaceholder label="PRM community" tone="warm" studySrc="/visual-studies/paper-study.webp" />
        </section>

        <section className="about-story section-space" aria-labelledby="story-title"><div className="page-shell story-layout"><div><p className="section-kicker">Our story</p><h2 id="story-title">A mandate beyond<br /><em>the gathering.</em></h2></div><div><p className="section-lead">The work of Pillars of Righteousness Ministries is centred on restoring Biblical discipleship, building men into spiritual maturity and promoting the complete message and accurate life of righteousness.</p><p>We labour for a Christianity that finds expression beyond the walls of our gatherings — in the character of men, their relationships, their pursuits and the territories in which they live.</p><small>Founding history and milestones will be added when supplied and approved.</small></div></div></section>

        <section className="about-vision section-space" aria-labelledby="vision-title"><div className="page-shell"><p className="section-kicker">Our vision</p><h2 id="vision-title">Discipleship<br /><em>Unto Dominion.</em></h2><blockquote>{site.vision}</blockquote></div></section>

        <section className="about-development section-space" aria-labelledby="development-title"><div className="page-shell"><div className="development-head"><p className="section-kicker">Holistic discipleship</p><h2 id="development-title">Building the<br /><em>whole man.</em></h2><p>Spiritual maturity finds expression across every part of life. The ministry identifies five areas of development.</p></div><HolisticSelector /></div></section>

        <section className="about-mission" aria-labelledby="mission-title"><div className="mission-media" aria-hidden="true"><span /><span /><span /></div><div className="page-shell mission-content"><p className="section-kicker">Our mission</p><h2 id="mission-title">For the redemption<br /><em>of the land.</em></h2><blockquote>{site.mission}</blockquote><span className="media-note">Corporate gathering photography pending</span></div></section>

        <section className="about-values section-space" aria-labelledby="values-title"><div className="page-shell values-layout"><div><p className="section-kicker">Core values</p><h2 id="values-title">The standards<br /><em>by which we live.</em></h2></div><ol>{site.coreValues.map((value) => <li key={value}>{value}</li>)}</ol></div></section>

        <section className="about-stories section-space" id="testimonies" aria-labelledby="testimonies-title"><div className="page-shell stories-grid"><div><p className="section-kicker">Shared stories</p><h2 id="testimonies-title">Lives being<br /><em>transformed.</em></h2><p>We look forward to sharing testimonies in the words of the people who lived them.</p></div>{stories.length ? <div className="approved-story-list">{stories.map((story) => <article key={story.id}><blockquote>“{story.excerpt}”</blockquote><strong>{story.name}</strong></article>)}</div> : <div className="story-pending"><span className="story-quote" aria-hidden="true">“</span><p>Approved stories will appear here when the ministry provides the words and permission to share them.</p><small>No testimonies have been published in this preview.</small></div>}</div></section>

        <section className="about-gatherings section-space" id="gatherings" aria-labelledby="gatherings-title"><div className="page-shell"><div className="gatherings-intro"><p className="section-kicker">Our gatherings</p><h2 id="gatherings-title">Gathering<br /><em>with purpose.</em></h2><p>Weekly fellowship and focused seasons of prayer, priesthood and revival are part of the life of the ministry.</p></div><div className="gathering-links"><Link href="/#visit"><span>Every week</span><strong>Ministry Gatherings</strong><small>Fridays & Saturdays · 4:00 PM WAT</small><b className="gathering-arrow" aria-hidden="true">↗</b></Link><Link href="/events/priesthood-summit"><span>Typically May</span><strong>Priesthood Summit</strong><small>Past editions and confirmed information</small><b className="gathering-arrow" aria-hidden="true">↗</b></Link><Link href="/events/revival-summit"><span>Typically November</span><strong>Revival Summit</strong><small>Past editions and confirmed information</small><b className="gathering-arrow" aria-hidden="true">↗</b></Link><Link href="/events/territorial-engagement"><span>Twice yearly</span><strong>40 Days Territorial Engagement</strong><small>Focused prayer for the land</small><b className="gathering-arrow" aria-hidden="true">↗</b></Link></div></div></section>

        <section className="about-closing"><div className="page-shell"><p className="section-kicker">Continue the journey</p><h2>Let us grow<br /><em>together.</em></h2><div className="hero-actions"><Link className="button button-gold" href="/#visit">Worship With Us</Link><Link className="button button-outline" href="/messages">Explore Our Teachings</Link></div></div></section>
      </main>
      <SiteFooter />
    </>
  );
}
