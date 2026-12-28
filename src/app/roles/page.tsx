import type { Metadata } from "next";
import { RolesClient } from "@/components/RolesClient";

export const metadata: Metadata = {
  title: "Career Role Roadmaps",
  description:
    "Role-by-role roadmaps with core, recommended, and optional lessons and portfolio projects for systems, backend, security, and AI-era engineering careers.",
};

export default function RolesPage() {
  return <RolesClient />;
}
