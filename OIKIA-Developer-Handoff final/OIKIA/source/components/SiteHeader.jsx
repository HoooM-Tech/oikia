"use client";

import * as React from "react";
import Link from "next/link";
import * as navigation from "next/navigation";
import * as modals from "./ModalProvider";
function SiteHeader() {
  const pathname = navigation.usePathname(),
    { openContact } = modals.useModal(),
    [scrolled, setScrolled] = React.useState(false),
    [menuOpen, setMenuOpen] = React.useState(false);
  React.useEffect(() => {
    const e = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", e, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", e);
  }, []);
  const pages = [
      {
        label: "Home",
        href: "/",
        id: "home",
      },
      {
        label: "About",
        href: "/about",
        id: "about",
      },
      {
        label: "Services",
        href: "/services-work",
        id: "services-work",
      },
      {
        label: "PodCreators Africa",
        href: "/pod-creators-africa",
        id: "pod-creators-africa",
      },
      {
        label: "Newsletters",
        href: "/blog",
        id: "blog",
      },
    ],
    isCurrentPage = (a) =>
      "/" === a ? "/" === pathname : pathname.startsWith(a);
  return (
    <header className={"site-header ".concat(scrolled ? "scrolled" : "")}>
      <Link href="/" className="brand" aria-label="OIKIA home">
        <img src="/assets/wordmark.svg" alt="OIKIA" width="110" height="31" />
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {pages.map((e) => (
          <Link
            href={e.href}
            aria-current={isCurrentPage(e.href) ? "page" : undefined}
            key={e.id}
          >
            {e.label}
          </Link>
        ))}
      </nav>
      <button
        className="button header-cta"
        onClick={() => openContact("", true)}
        type="button"
      >
        <span>Book a Discovery Call</span>
        <span className="arrow">↗</span>
      </button>
      <button
        className="menu-toggle"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="mobile-nav"
        onClick={() => setMenuOpen(!menuOpen)}
        type="button"
      >
        <span />
        <span />
      </button>
      {menuOpen && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Open menu">
          {pages.map((e, a) => (
            <Link
              href={e.href}
              aria-current={isCurrentPage(e.href) ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
              key={e.id}
            >
              {e.label} <span>{String(a + 1).padStart(2, "0")}</span>
            </Link>
          ))}
          <button
            className="menu-booking"
            onClick={() => {
              setMenuOpen(false);
              openContact("", true);
            }}
            type="button"
          >
            {"Book a Discovery Call "}
            <span>↗</span>
          </button>
        </nav>
      )}
    </header>
  );
}
export default SiteHeader;
