import type { Metadata } from "next";
import { RoadmapClient } from "@/components/RoadmapClient";

export const metadata: Metadata = {
  title: "Master Roadmap",
  description:
    "An 8-stage prerequisite DAG from bytes and memory through operating systems, networking, databases, distributed systems, and AI-era security.",
};

export default function RoadmapPage() {
  return <RoadmapClient />;
}
