import type { Metadata } from "next";
import { ProjectsClient } from "@/components/ProjectsClient";

export const metadata: Metadata = {
  title: "Portfolio Projects",
  description:
    "13 job-ready portfolio blueprints with deliverable checklists, GitHub links, and interview pitches — ships without work experience.",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
