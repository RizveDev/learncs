import type { Metadata } from "next";
import { PlaybookClient } from "@/components/PlaybookClient";

export const metadata: Metadata = {
  title: "Engineering Playbook",
  description:
    "KarmoLabs Open Engineering Playbook — Architecture standards, PR review checklists, security baselines, and operational discipline.",
};

export default function PlaybookPage() {
  return <PlaybookClient />;
}
