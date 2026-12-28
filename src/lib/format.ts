import type { Lang } from "@/types/content";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBnDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => BN_DIGITS[Number(digit)] ?? digit);
}

/** Formats a duration in minutes as compact Bangla or English text. */
export function formatCourseDuration(minutes: number, lang: Lang): string {
  const safeMinutes = Math.max(0, Math.round(minutes));
  const hrs = Math.floor(safeMinutes / 60);
  const mins = safeMinutes % 60;

  if (hrs === 0) {
    return lang === "bn" ? `${toBnDigits(mins)} মি.` : `${mins}m`;
  }
  if (mins === 0) {
    return lang === "bn" ? `${toBnDigits(hrs)} ঘ.` : `${hrs}h`;
  }
  return lang === "bn"
    ? `${toBnDigits(hrs)} ঘ. ${toBnDigits(mins)} মি.`
    : `${hrs}h ${mins}m`;
}
