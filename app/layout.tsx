import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, Inter } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";
import WhatsAppFab from "@/components/layout/WhatsAppFab";
import Motion from "@/components/providers/Motion";
import CursorLabel from "@/components/products/CursorLabel";
import ScrollReveal from "@/components/providers/ScrollReveal";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { JsonLd } from "@/lib/jsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { siteUrl } from "@/content/company";
import { seo } from "@/content/site";
import "./globals.css";

/* Three faces, three jobs: a grotesque for display, a neutral sans for
   reading, a monospace for specs and labels. All self-hosted by next/font,
   so there is no request to Google at runtime and no layout shift. */

const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  // Variable font: one file covers the whole 100-900 display range.
  variable: "--font-archivo",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// One weight only. The monospace is used for small labels and spec values,
// never for emphasis, so a second weight would be a second file for nothing.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seo.defaultTitle,
    template: seo.titleTemplate,
  },
  description: seo.description,
  keywords: seo.keywords,
  applicationName: seo.siteName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: seo.siteName,
    locale: seo.locale,
    url: "/",
    title: seo.defaultTitle,
    description: seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: seo.defaultTitle,
    description: seo.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  // Stops iOS Safari from auto-linking stray digit strings in spec text.
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#171a1d",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    /* suppressHydrationWarning: the inline script below adds .js to this
       element while the browser is still parsing the HTML, so the server's
       <html lang="en"> and the hydrating client's <html lang="en" class="js">
       necessarily disagree. React only needs to be told to accept that, and
       the flag applies one level deep — to this element's own attributes, not
       to anything inside it. This is the pattern Next documents for a theme
       script in "Preventing flash before hydration". */
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Marks the document as scripted, synchronously, before the first
            paint. Every animation that starts from a hidden state is gated on
            this class, so without JavaScript nothing is ever hidden and the
            page simply renders finished — no <noscript> override, and no
            flash of hidden content either way.

            It lives in <head> so it runs before the browser paints any of
            <body>; from inside <body> it would still beat first paint in
            practice, but this is the documented placement and strictly
            earlier. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js")`,
          }}
        />
      </head>
      <body
        className={`${archivo.variable} ${inter.variable} ${plexMono.variable} bg-base text-ink antialiased`}
      >
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />

        <a
          href="#main"
          className="label sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-accent focus:px-4 focus:py-3 focus:text-accent-ink"
        >
          Skip to content
        </a>

        <Motion>
          <SmoothScroll>
            <ScrollReveal />
            <CursorLabel />
            <Header />
            <main id="main">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <WhatsAppFab />
          </SmoothScroll>
        </Motion>
      </body>
    </html>
  );
}
