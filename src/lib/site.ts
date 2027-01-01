export const SITE_NAME = "KarmoLabs";
export const SITE_TITLE = "KarmoLabs — Engineering Academy, Software Studio & Mentorship";
export const SITE_DESCRIPTION =
  "KarmoLabs (karmolabs.com) combines structured bilingual CS & Systems education (Academy), custom software engineering solutions (Studio), and 1:1 verified mentorship.";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://karmolabs.com")
  .trim()
  .replace(/\/+$/, "");
