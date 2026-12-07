import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import { seo } from "@/lib/content";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  openGraph: {
    title: seo.title,
    description: seo.description,
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f7f6f2",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${archivo.variable} ${inter.variable} bg-page text-ink antialiased`}
      >
        {/* Entrance animations start from a hidden state. Without JS they
            never run, so reveal everything they would have animated in. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;stroke-dasharray:none!important}`}</style>
        </noscript>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
