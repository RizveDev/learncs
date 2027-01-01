import type { Metadata, Viewport } from "next";
import {
  Inter,
  Hind_Siliguri,
  Noto_Sans_Bengali,
  Noto_Serif_Bengali,
  Anek_Bangla,
  JetBrains_Mono,
  Fira_Code,
} from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { AppShell } from "@/components/AppShell";
import { ToastProvider } from "@/components/ToastProvider";
import { COURSES, COURSE_GROUPS, getCourseLessonSlugs } from "@/data/courses";
import type { CourseMenuGroup } from "@/lib/navigation";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
});
const notoBn = Noto_Sans_Bengali({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-bn",
});
const notoSerifBn = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["500", "600", "700"],
  variable: "--font-noto-serif-bn",
});
const anekBn = Anek_Bangla({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-anek-bn",
});
const firaCode = Fira_Code({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fira-code",
});
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | KarmoLabs",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "KarmoLabs" }],
  creator: "KarmoLabs",
  publisher: "KarmoLabs",
  keywords: [
    "Computer Science",
    "Systems Engineering",
    "C",
    "Rust",
    "C#",
    "Operating Systems",
    "Databases",
    "System Design",
    "DSA",
    "Cybersecurity",
    "OWASP",
    "AI Security",
    "Bangla",
    "বাংলা",
    "interactive visualizer",
    "KarmoLabs",
    "LearnCS",
  ],
  openGraph: {
    type: "website",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7faf4" },
    { media: "(prefers-color-scheme: dark)", color: "#101411" },
  ],
};

const COURSE_MENU_GROUPS: CourseMenuGroup[] = COURSE_GROUPS.map((group) => ({
  id: group.id,
  label: group.label,
  courses: COURSES.filter((course) => course.group === group.id).map((course) => ({
    slug: course.slug,
    shortTitle: course.shortTitle,
    title: course.title,
    accent: course.accent,
    lessonCount: getCourseLessonSlugs(course).length,
  })),
}));

const THEME_INIT_SCRIPT = `(function(){var r=document.documentElement;try{var s=localStorage.getItem("syslearn_theme");var t=s==="light"||s==="dark"?s:"light";r.classList.toggle("dark",t==="dark");r.style.colorScheme=t;var l=localStorage.getItem("syslearn_lang");if(l==="bn"||l==="en")r.lang=l;var f=localStorage.getItem("syslearn_bn_font");r.dataset.bnFont=f==="anek"||f==="hind"||f==="noto"?f:"noto";var sc=localStorage.getItem("syslearn_reader_scale");if(sc==="0.95"||sc==="1"||sc==="1.1"||sc==="1.2")r.style.setProperty("--reader-scale",sc);else r.style.setProperty("--reader-scale","1");}catch(e){r.classList.remove("dark");r.style.colorScheme="light";r.dataset.bnFont="noto";r.style.setProperty("--reader-scale","1");}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="bn"
      data-bn-font="noto"
      suppressHydrationWarning
      className={`${inter.variable} ${hind.variable} ${notoBn.variable} ${notoSerifBn.variable} ${anekBn.variable} ${firaCode.variable} ${jetbrains.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="antialiased">
        <AppProvider>
          <ToastProvider>
            <AppShell courseMenuGroups={COURSE_MENU_GROUPS}>{children}</AppShell>
          </ToastProvider>
        </AppProvider>
      </body>
    </html>
  );
}
