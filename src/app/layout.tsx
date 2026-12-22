import { analyticsEnabled } from "@/lib/ga";
import { Analytics } from "@/components/analytics";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { readSite } from "@/config/site";
import { Header, Footer } from "@/components/layout/shell";
import "./globals.css";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "400 600",
  variable: "--inter",
});
const space = localFont({
  src: "../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  weight: "500 600",
  variable: "--space",
});
const plex = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2",
      weight: "400",
    },
    {
      path: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2",
      weight: "500",
    },
  ],
  variable: "--plex",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Jasa Pembuatan Website & Aplikasi Profesional | vourdev",
  description:
    "vourdev membuat website dan aplikasi untuk usaha kamu. Konsultasi awal gratis.",
  robots: readSite(process.env).indexable
    ? undefined
    : { index: false, follow: false },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const analytics = analyticsEnabled();
  return (
    <html
      lang="id"
      className={`${inter.variable} ${space.variable} ${plex.variable}`}
    >
      <body
        id="atas"
        data-analytics={analytics || undefined}
        className="flex min-h-dvh flex-col has-[dialog:modal]:overflow-hidden"
      >
        {analytics && <Analytics />}
        <Header />
        <main
          id="utama"
          tabIndex={-1}
          className="flex-1 focus-visible:-outline-offset-4"
        >
          {children}
        </main>
        <Footer email={readSite(process.env).email} />
      </body>
    </html>
  );
}
