import { Hero } from "@/components/Hero";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeSections } from "@/components/HomeSections";
import { SiteFooter } from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <>
      <SiteHeader theme="overlay" />
      <main id="main">
        <Hero />
        <HomeSections />
      </main>
      <SiteFooter />
    </>
  );
}
