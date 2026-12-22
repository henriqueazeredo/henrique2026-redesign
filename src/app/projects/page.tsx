import type { Metadata } from "next";
import { ProjectsClient } from "@/components/ProjectsClient";
import { PROJECTS, SHOTS, SITE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Projects — ${SITE.name}`,
  description: `A curated selection of branding, product design projects, and visual shots by ${SITE.name}.`,
};

export default function ProjectsPage() {
  return <ProjectsClient projects={PROJECTS} shots={SHOTS} />;
}
