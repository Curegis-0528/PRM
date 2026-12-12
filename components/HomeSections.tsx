import Link from "next/link";
import { site } from "@/content/site";
import { integrations } from "@/content/fixtures";
import { getCurrentSeries, getLatestCurrentTeaching, getPublishedSeries, getPublishedTestimonies } from "@/content/service";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { SeriesFolder } from "@/components/SeriesFolder";
import { displayTeachingTitle } from "@/lib/teaching-title";
import { directionsUrl } from "@/lib/links";

export function HomeSections() {
  const current = getCurrentSeries();
  const latest = getLatestCurrentTeaching();
  const stories = getPublishedTestimonies();
  const collections = getPublishedSeries().slice(0, 4);
  const mapUrl = directionsUrl(integrations.mapDestination);

  return (
    <>
      <section className="home-about section-space" id="who-we-are" aria-labelledby="home-about-title">
        <div className="page-shell">
          <div className="home-about-grid">
            <p className="section-kicker">01 / Who we are</p>
            <h2 id="home-about-title">Righteousness is<br /><em>a life to be lived.</em></h2>
            <div className="home-about-copy">
              <p className="section-lead">We are a community of believers committed to spiritual maturity, practical Christianity and the complete message of righteousness.</p>
              <p>Through Biblical, holistic discipleship, we labour to build men whose faith finds expression in every aspect of their lives and whose lives contribute to the redemption and transformation of the land.</p>
              <Link className="editorial-link" href="/about">Discover Who We Are <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <div className="home-about-images">
            <MediaPlaceholder label="Discipleship and the Word" className="about-image-large" tone="warm" studySrc="/visual-studies/paper-study.webp" />
            <MediaPlaceholder label="The Word" className="about-image-small" tone="blue" studySrc="/visual-studies/archive-folios.webp" />
          </div>
        </div>
      </section>

      <section className="home-messages section-space" aria-labelledby="home-messages-title">
        <div className="page-shell">
          <div className="home-messages-head">
            <div><p className="section-kicker">02 / Featured messages</p><h2 id="home-messages-title">Grow in the<br /><em>knowledge of God.</em></h2></div>
            <p>Explore teachings that deepen your understanding of God&apos;s Word, strengthen your spiritual foundations and equip you to live the life of righteousness.</p>
          </div>
          <div className="current-teaching-panel">
            <div className="current-panel-media" aria-hidden="true"><MediaPlaceholder label="Message archive" studySrc="/visual-studies/archive-folios.webp" tone="dark" /></div>
            <div className="current-panel-copy">
              <p className="overline">Currently teaching</p>
              {current ? (
                <><h3>{current.title}</h3><p>{latest ? `Latest teaching: ${displayTeachingTitle(latest)}` : "Teaching details will be added when approved."}</p><Link className="light-link" href={`/messages/${current.slug}`}>Explore the Series</Link></>
              ) : (
                <><h3>Explore the Message Vault.</h3><p>No current series has been designated. Browse the collections supplied by the ministry while PRM confirms its current teaching series.</p><Link className="light-link" href="/messages#vault">Browse collections</Link></>
              )}
            </div>
          </div>
          <div className="collection-row-head"><h3>From the vault</h3><Link className="editorial-link" href="/messages">Explore All Messages <span aria-hidden="true">↗</span></Link></div>
          <div className="home-collection-row" aria-label="Selected message collections">
            {collections.map((series) => <SeriesFolder key={series.id} series={series} compact />)}
          </div>
        </div>
      </section>

      <section className="home-place section-space" aria-labelledby="home-place-title">
        <div className="page-shell">
          <div className="place-intro"><p className="section-kicker">03 / Find your place</p><h2 id="home-place-title">There is a place<br /><em>for you to grow.</em></h2><p>Wherever you are in your walk with God, there is always room for deeper understanding, greater maturity and meaningful fellowship. Discover opportunities to grow, serve and participate in the life of the ministry.</p></div>
          <div className="pathway-grid">
            <article className="pathway pathway-featured"><MediaPlaceholder label="Discipleship and growth" tone="gold" studySrc="/visual-studies/connected-panels.webp" /><div><span>Foundation School</span><h3>Build on the right foundation.</h3><p>Establish strong Biblical foundations for a life of spiritual growth and maturity.</p><Link href="/foundation-school">Explore Foundation School</Link></div></article>
            <article className="pathway pathway-gathering"><span>Ministry Gatherings</span><h3>Gather in the Word and prayer.</h3><p>Join us in the Word, prayer and fellowship as we grow together in Christ.</p><Link href="/#visit">Worship With Us</Link></article>
            <article className="pathway pathway-events"><span>Special Gatherings</span><h3>Moments that bring us together.</h3><p>Be part of our annual summits and special ministry engagements.</p><Link href="/about#gatherings">Explore Our Events</Link></article>
            <article className="pathway pathway-territory"><span>40 Days Territorial Engagement</span><h3>Prayer for the land.</h3><p>Join us as we labour in prayer for the redemption and liberation of the land.</p><Link href="/events/territorial-engagement">Discover More</Link></article>
          </div>
        </div>
      </section>

      <section className="home-stories section-space" aria-labelledby="home-stories-title">
        <div className="page-shell">
          <div className="stories-grid">
            <div><p className="section-kicker">04 / Shared stories</p><h2 id="home-stories-title">What God is doing<br /><em>in our lives.</em></h2></div>
            <div className="stories-context"><p>Behind every gathering, every teaching and every moment of discipleship are real people with real stories of God&apos;s faithfulness, growth and transformation. Discover some of the things God is doing among us.</p><Link className="editorial-link" href="/about#testimonies">Explore More Testimonies <span aria-hidden="true">↗</span></Link></div>
          </div>
          <div className="story-stage">
            <MediaPlaceholder label="The People" tone="blue" studySrc="/visual-studies/connected-panels.webp" />
            {stories.length ? <div className="story-approved"><blockquote>“{stories[0].excerpt}”</blockquote><p>{stories[0].name}</p></div> : <div className="story-pending"><p>Real stories will appear here when they are shared and approved for publication.</p><small>Portraits and testimony permissions pending</small></div>}
          </div>
        </div>
      </section>

      <section className="home-partnership" aria-labelledby="home-partnership-title">
        <div className="partnership-texture" aria-hidden="true" />
        <div className="page-shell partnership-content"><p className="section-kicker">05 / Partnership</p><h2 id="home-partnership-title">Labour with us for the<br /><em>redemption of the land.</em></h2><p>We believe in a mandate that extends beyond the transformation of individual lives to the redemption and liberation of the land. Through partnership, you can become part of advancing this vision and the work entrusted to this ministry.</p><Link className="button button-gold" href="/partnership">Become a Ministry Partner</Link><span className="partnership-media-note">Corporate gathering photography pending</span></div>
      </section>

      <section className="home-contact section-space" id="contact" aria-labelledby="home-contact-title">
        <div className="page-shell contact-grid">
          <div><p className="section-kicker">06 / Contact us</p><h2 id="home-contact-title">Come fellowship<br /><em>with us.</em></h2><p>There is something precious about growing together in the knowledge of God. We look forward to welcoming you to our gatherings.</p><div className="contact-details"><div><span>Weekly gatherings</span><strong>Fridays & Saturdays<br />4:00 PM WAT</strong></div><div><span>Location</span><strong>{site.address}</strong></div></div><div className="contact-actions">{mapUrl && <a className="editorial-link" href={mapUrl} target="_blank" rel="noopener noreferrer">Get Directions <span aria-hidden="true">↗</span></a>}{integrations.contactEmail && <a className="editorial-link" href={`mailto:${integrations.contactEmail}`}>Contact Us <span aria-hidden="true">↗</span></a>}</div>{!mapUrl && !integrations.contactEmail && <p className="verification-note">Directions and contact links will be added after the ministry verifies its official destinations.</p>}</div>
          <MediaPlaceholder label="Venue and community" tone="warm" studySrc="/visual-studies/hero-passage.webp" />
        </div>
      </section>
    </>
  );
}
