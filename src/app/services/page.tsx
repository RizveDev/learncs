import type { Metadata } from "next";
import { ServicesClient } from "@/components/ServicesClient";

export const metadata: Metadata = {
  title: "Studio & Services",
  description:
    "KarmoLabs Studio — Custom SaaS & full-stack software development, architecture audits, legacy modernization, and dedicated engineering consulting.",
};

export default function ServicesPage() {
  return <ServicesClient />;
}
