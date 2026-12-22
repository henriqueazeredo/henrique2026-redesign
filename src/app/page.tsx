import { HomeClient } from "@/components/HomeClient";
import { PROJECTS, SHOTS } from "@/data/portfolio";

export default function HomePage() {
  return <HomeClient projects={PROJECTS} shots={SHOTS} />;
}
