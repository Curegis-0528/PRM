"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { heroScenes, site } from "@/content/site";
import { MeetingStrip } from "@/components/MeetingStrip";

export function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((current) => (current + 1) % heroScenes.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion]);

  const changeSlide = (direction: number) => setActive((current) =>
    (current + direction + heroScenes.length) % heroScenes.length);

  return (
    <section className="hero" aria-label="Welcome to Pillars of Righteousness Ministries">
      <div className="hero-stage">
        <div className="hero-scenes" aria-hidden="true">
          {heroScenes.map((scene, index) => (
            <div key={scene.id} className={`hero-scene ${scene.visualClass} ${index === active ? "is-active" : ""}`}>
              {scene.media || scene.studySrc ? <Image src={scene.media?.src ?? scene.studySrc!} alt="" fill priority={index === 0} sizes="100vw" style={{ objectPosition: scene.media?.focalPoint ?? scene.studyPosition ?? "center" }} /> : <>
                <div className="visual-horizon" />
                <div className="visual-pillar pillar-one" />
                <div className="visual-pillar pillar-two" />
                <div className="visual-pillar pillar-three" />
                <div className="visual-glow" />
              </>}
            </div>
          ))}
        </div>
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-frame">
          <div className="hero-copy">
            <p className="hero-eyebrow"><span /> A people. A process. A mandate.</p>
            <h1>Discipleship<br /><em>Unto Dominion.</em></h1>
            <p className="hero-lead">{site.heroSupport}</p>
            <div className="hero-actions">
              <Link className="button button-gold" href="#visit">Worship With Us</Link>
              <Link className="button button-outline" href="/about">Explore PRM</Link>
            </div>
          </div>
          <div className="hero-rail">
            <p className="scene-caption"><span className="scene-caption-label">{heroScenes[active].media ? "PRM photography" : "Visual study"}</span><br />{heroScenes[active].media ? heroScenes[active].label : "PRM photography pending"}</p>
            <div className="hero-controls" aria-label="Hero scene controls">
              <div className="scene-counter"><span>{String(active + 1).padStart(2, "0")}</span> / {String(heroScenes.length).padStart(2, "0")}</div>
              <div className="scene-buttons">
                <button type="button" onClick={() => changeSlide(-1)} aria-label="Previous scene">←</button>
                <button type="button" onClick={() => changeSlide(1)} aria-label="Next scene">→</button>
                <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Play slideshow" : "Pause slideshow"} aria-pressed={paused}>{paused ? "▶" : "Ⅱ"}</button>
              </div>
            </div>
            <p className="scene-name" aria-live="polite">{heroScenes[active].label}</p>
          </div>
        </div>
        <div className="hero-side-note" aria-hidden="true">Pillars of Righteousness Ministries · Abakaliki, Nigeria</div>
      </div>
      <MeetingStrip />
    </section>
  );
}
