"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type Props = { theme: "overlay" | "solid" };

const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/messages", label: "Messages" },
];

export function SiteHeader({ theme }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!menuOpen) return;
    firstLinkRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className={`site-header site-header-${theme} ${menuOpen ? "menu-is-open" : ""}`}>
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Pillars of Righteousness Ministries, home" onClick={() => setMenuOpen(false)}>
          <span className="brand-initials" aria-hidden="true">PRM</span>
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-name">Pillars of<br />Righteousness Ministries</span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>
          ))}
        </nav>
        <Link className="visit-action" href="/#visit">Visit Us <span aria-hidden="true" className="visit-action-mark">↗</span></Link>
        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span /><span />
        </button>
      </div>
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile primary navigation" hidden={!menuOpen}>
        {navigation.map((item, index) => (
          <Link
            key={item.href}
            ref={index === 0 ? firstLinkRef : undefined}
            href={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >{item.label}</Link>
        ))}
        <Link className="mobile-visit" href="/#visit" onClick={() => setMenuOpen(false)}>Visit Us</Link>
        <p>Discipleship Unto Dominion.</p>
      </nav>
    </header>
  );
}
