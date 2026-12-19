import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import ContactTracking from "@/components/ContactTracking";
import Navbar from "@/components/Navbar";
import WebMCP from "@/components/WebMCP";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: "%s | Hormaz Daruwala",
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: "Hormaz Daruwala", url: `${SITE_URL}/about` }],
  creator: "Hormaz Daruwala",
  publisher: "Hormaz Daruwala",
  metadataBase: new URL(SITE_URL),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/logo.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0a0a0c",
};

/* Vendored in src/app/fonts: zero Google Fonts requests at build, dev,
   or runtime — crawlers and visitors never depend on the Fonts CDN. */
const grotesk = localFont({
  src: [
    { path: "./fonts/space-grotesk-400.woff2", weight: "400" },
    { path: "./fonts/space-grotesk-500.woff2", weight: "500" },
    { path: "./fonts/space-grotesk-600.woff2", weight: "600" },
    { path: "./fonts/space-grotesk-700.woff2", weight: "700" },
  ],
  variable: "--font-grotesk",
  display: "swap",
});
const instrument = localFont({
  src: [
    { path: "./fonts/instrument-serif-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument",
  display: "swap",
});
const inter = localFont({
  src: [
    { path: "./fonts/inter-400.woff2", weight: "400" },
    { path: "./fonts/inter-500.woff2", weight: "500" },
    { path: "./fonts/inter-600.woff2", weight: "600" },
  ],
  variable: "--font-inter",
  display: "swap",
});
const spacemono = localFont({
  src: [
    { path: "./fonts/space-mono-400.woff2", weight: "400" },
    { path: "./fonts/space-mono-700.woff2", weight: "700" },
  ],
  variable: "--font-spacemono",
  display: "swap",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`dark ${grotesk.variable} ${instrument.variable} ${inter.variable} ${spacemono.variable}`}
    >
      <head>
        {/* Microsoft Clarity — root layout covers every page on the site. */}
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "zvgn37o01j");`,
          }}
        />
      </head>
      <body id="top" className="grain min-h-screen overflow-x-clip bg-[#0a0a0c] text-[#ece8de] antialiased">
        <SmoothScroll />
        <CustomCursor />
        <ContactTracking />
        <WebMCP />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-[#ece8de] focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-black"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="min-w-0 overflow-x-clip">{children}</main>
      </body>
      {/* Queue early interactions while the analytics library waits for idle. */}
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID || "G-7L1Q3C3FYC"}`}
        strategy="lazyOnload"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${process.env.NEXT_PUBLIC_GA_ID || "G-7L1Q3C3FYC"}');`}
      </Script>
    </html>
  );
}
