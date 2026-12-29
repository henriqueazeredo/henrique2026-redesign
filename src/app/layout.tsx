import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CornerBar } from "@/components/CornerBar";
import { InteractionSounds } from "@/components/InteractionSounds";
import { SITE } from "@/data/portfolio";

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE.name} — ${SITE.role}`,
  description: `${SITE.name} — Digital Designer based in Porto, Portugal. Building websites, apps, and brand systems.`,
  openGraph: {
    title: `${SITE.name} — ${SITE.role}`,
    description: `${SITE.name} — Digital Designer based in Porto, Portugal.`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.role}`,
    description: `${SITE.name} — Digital Designer based in Porto, Portugal.`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable}>
      <body>
        <Navbar />
        {children}
        <Footer />
        <CornerBar />
        <InteractionSounds />
      </body>
    </html>
  );
}
