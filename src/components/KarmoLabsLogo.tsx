import React from "react";

export function KarmoLabsMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#0f3d28" />
      <rect x="17" y="15" width="8" height="34" rx="1.5" fill="#ffffff" />
      <path d="M27.5 32 L40.5 15 H50 L36.5 32 L50 49 H40.5 Z" fill="#ffffff" />
      <circle cx="25" cy="32" r="5.5" fill="#0f3d28" />
      <circle cx="25" cy="32" r="3.4" fill="#16a34a" />
    </svg>
  );
}
