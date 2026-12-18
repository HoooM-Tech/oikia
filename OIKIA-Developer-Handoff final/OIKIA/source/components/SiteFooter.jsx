"use client";

import Link from "next/link";
import * as navigation from "next/navigation";
import * as modals from "./ModalProvider";
function SiteFooter() {
  const pathname = navigation.usePathname(),
    { openInfo, openContact } = modals.useModal();
  return (
    <footer className="footer section-shell">
      <div className="footer-top">
        <p>
          Growing podcasts,
          <br />
          and the industry behind them.
        </p>
        <nav className="footer-pages" aria-label="Footer pages">
          <span className="footer-label">EXPLORE</span>
          {[
            {
              label: "Home",
              href: "/",
            },
            {
              label: "About",
              href: "/about",
            },
            {
              label: "Services",
              href: "/services-work",
            },
            {
              label: "PodCreators Africa",
              href: "/pod-creators-africa",
            },
            {
              label: "Newsletters",
              href: "/blog",
            },
          ].map((a) => {
            var s;
            return (
              <Link
                href={a.href}
                aria-current={
                  (
                    "/" === (s = a.href)
                      ? "/" === pathname
                      : pathname.startsWith(s)
                  )
                    ? "page"
                    : undefined
                }
                key={a.href}
              >
                {a.label}
              </Link>
            );
          })}
        </nav>
        <nav
          className="footer-contact"
          aria-label="Contact and social channels"
        >
          <span className="footer-label">STAY IN THE LOOP</span>
          <button type="button" onClick={() => openContact()}>Send an Enquiry</button>
          <a href="https://www.instagram.com/oikiaproduction/">Instagram</a>
          <a href="https://podcastscwt.substack.com/">Substack</a>
        </nav>
        <nav className="footer-legal" aria-label="Legal">
          <span className="footer-label">THE SMALL PRINT</span>
          <button type="button" onClick={() => openInfo("privacy", true)}>
            Privacy policy
          </button>
          <button type="button" onClick={() => openInfo("terms", true)}>
            Terms
          </button>
          <button type="button" onClick={() => openInfo("cookies", true)}>
            Cookie notice
          </button>
          <span className="footer-sample-note">Sample legal copy</span>
        </nav>
        <a href="#main" className="back-top">
          {"Back to top "}
          <span>↑</span>
        </a>
      </div>
      <div className="footer-wordmark">
        <img src="/assets/wordmark.svg" alt="OIKIA" width="1000" height="274" />
      </div>
      <div className="footer-bottom">
        <span>© 2026 OIKIA</span>
        <span>PODCASTS. PEOPLE. COMMUNITY.</span>
        <span>Website by HoooM</span>
      </div>
    </footer>
  );
}
export default SiteFooter;
