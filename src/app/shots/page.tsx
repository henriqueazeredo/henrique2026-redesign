import type { Metadata } from "next";
import { ShotsClient } from "@/components/ShotsClient";
import { SHOTS, SITE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Shots — ${SITE.name}`,
  description: `Visual explorations, interface details, and design studies by ${SITE.name}.`,
};

export default function ShotsPage() {
  return <ShotsClient shots={SHOTS} />;
}
