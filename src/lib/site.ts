export const SITE_NAME = "LearnCS";
export const SITE_TITLE = "LearnCS — Interactive Computer Science, Systems & AI-Era Security";
export const SITE_DESCRIPTION =
  "Bilingual (বাংলা + English) visual learning platform from fundamentals to mastery — Computer Science, Systems Engineering (C · Rust · C#), DSA, Security, and beyond.";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://learncs.vercel.app")
  .trim()
  .replace(/\/+$/, "");
