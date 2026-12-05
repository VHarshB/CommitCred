import type { Metadata } from "next";
import { Footer, Header } from "../components/layout/chrome";
import { siteDescription, siteTitle } from "../lib/seo/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: siteTitle, template: "%s | CommitCred" },
  description: siteDescription,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-MLTK8M86" />
        <script>{`
          window.dataLayer = window.dataLayer || [];
          function gtag() { dataLayer.push(arguments); }
          gtag('js', new Date());
        `}</script>
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
