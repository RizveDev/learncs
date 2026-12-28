import type { MetadataRoute } from "next";
import { ALL_LESSONS } from "@/data/lessons";
import { ALL_PROBLEMS } from "@/data/problems";
import { COURSES } from "@/data/courses";
import { ROLES } from "@/data/roles";
import { WAR_ROOM_SCENARIOS } from "@/data/warRoom";
import { ADR_LABS } from "@/data/adrLabs";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" }[] = [
    { path: "/", priority: 1, changeFrequency: "daily" },
    { path: "/courses", priority: 0.9, changeFrequency: "weekly" },
    { path: "/roles", priority: 0.8, changeFrequency: "weekly" },
    { path: "/roadmap", priority: 0.8, changeFrequency: "weekly" },
    { path: "/practice", priority: 0.9, changeFrequency: "weekly" },
    { path: "/projects", priority: 0.8, changeFrequency: "weekly" },
    { path: "/dashboard", priority: 0.4, changeFrequency: "monthly" },
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  for (const course of COURSES) {
    entries.push({
      url: `${SITE_URL}/courses/${course.slug}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }
  for (const lesson of ALL_LESSONS) {
    entries.push({
      url: `${SITE_URL}/lessons/${lesson.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }
  for (const problem of ALL_PROBLEMS) {
    entries.push({
      url: `${SITE_URL}/practice/${problem.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }
  for (const role of ROLES.filter((item) => item.status === "live")) {
    entries.push({
      url: `${SITE_URL}/roles/${role.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }
  for (const project of PORTFOLIO_PROJECTS) {
    entries.push({
      url: `${SITE_URL}/projects#${project.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    });
  }
  for (const scenario of WAR_ROOM_SCENARIOS) {
    entries.push({
      url: `${SITE_URL}/war-room/${scenario.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }
  for (const lab of ADR_LABS) {
    entries.push({
      url: `${SITE_URL}/adr/${lab.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  return entries;
}
