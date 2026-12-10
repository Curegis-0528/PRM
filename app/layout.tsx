import type { Metadata } from "next";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource-variable/newsreader/wght.css";
import "@fontsource-variable/newsreader/wght-italic.css";
import "./globals.css";
import "./sections.css";
import "./refinement.css";
import "./proportions.css";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { announcements } from "@/content/fixtures";

export const metadata: Metadata = {
  title: { default: "Pillars of Righteousness Ministries", template: "%s | PRM" },
  description: "Discipleship Unto Dominion. Building men into spiritual maturity through Biblical, holistic discipleship.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <AnnouncementBar announcements={announcements} />
        {children}
      </body>
    </html>
  );
}
