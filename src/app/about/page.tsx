import type { Metadata } from "next";
import { AboutClient } from "@/components/AboutClient";
import { SITE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `About — ${SITE.name}`,
  description: `About ${SITE.name} — Digital Designer based in Porto, Portugal.`,
};

export default function AboutPage() {
  return <AboutClient />;
}
