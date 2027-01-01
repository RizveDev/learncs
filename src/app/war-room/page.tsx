import type { Metadata } from "next";
import { WarRoomHubClient } from "@/components/WarRoomHubClient";

export const metadata: Metadata = {
  title: "War-Room Outage Simulator",
  description:
    "KarmoLabs War-Room — Practice debugging real production outages with telemetry, logs, and a 4-step Socratic Coach.",
};

export default function WarRoomHubPage() {
  return <WarRoomHubClient />;
}
