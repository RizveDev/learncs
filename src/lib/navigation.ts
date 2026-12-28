import type { BiText } from "@/types/content";

export interface CourseMenuCourse {
  slug: string;
  shortTitle: string;
  title: BiText;
  accent: string;
  lessonCount: number;
}

export interface CourseMenuGroup {
  id: string;
  label: BiText;
  courses: CourseMenuCourse[];
}
