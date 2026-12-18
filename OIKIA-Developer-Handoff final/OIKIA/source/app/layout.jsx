import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { ModalProvider } from "../components/ModalProvider";
import "./globals.css";

export const viewport = { themeColor: "#f4f0e8" };
export const metadata = {
  title: "OIKIA — Growing podcasts, and the industry behind them.",
  description:
    "OIKIA helps brands and creators market and manage podcasts and connects podcasters across Africa and the diaspora.",
  icons: {
    shortcut: "/favicon.svg",
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/assets/favicon.svg", type: "image/svg+xml" },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" />
        <link
          rel="preload"
          href="/assets/font-0.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href="/assets/fonts.css" />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <ModalProvider>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </ModalProvider>
      </body>
    </html>
  );
}
