"use client";

import React from "react";
import {
  BarChart3,
  Binary,
  Blocks,
  BrainCircuit,
  Code2,
  Compass,
  Cpu,
  Database,
  FlaskConical,
  Gamepad2,
  Gauge,
  Globe,
  Network,
  PenTool,
  Radio,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sigma,
  Smartphone,
  Sparkles,
  Terminal,
  Users,
  Workflow,
} from "lucide-react";

/**
 * Iconic 44x44px brand-colored emblems matching W3Schools' minimalist
 * centered icon-card aesthetic (zero background box clutter).
 */
export function CourseBrandIcon({ slug }: { slug: string }) {
  switch (slug) {
    case "csharp-dotnet":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <path
            d="M24 3 42 13.5v21L24 45 6 34.5v-21L24 3z"
            fill="#7C3AED"
          />
          <text
            x="24"
            y="29.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            C#
          </text>
        </svg>
      );

    case "c":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <path
            d="M24 3 42 13.5v21L24 45 6 34.5v-21L24 3z"
            fill="#4F7CAC"
          />
          <text
            x="24"
            y="30"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="20"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            C
          </text>
        </svg>
      );

    case "cpp":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <path
            d="M24 3 42 13.5v21L24 45 6 34.5v-21L24 3z"
            fill="#00599C"
          />
          <text
            x="24"
            y="29.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="14.5"
            fontWeight="900"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            C++
          </text>
        </svg>
      );

    case "rust":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <circle cx="24" cy="24" r="19" fill="#EA580C" />
          <circle cx="24" cy="24" r="14.5" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="3 2.5" />
          <text
            x="24"
            y="29.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="18"
            fontWeight="900"
            fontFamily="ui-monospace, monospace"
          >
            R
          </text>
        </svg>
      );

    case "react-nextjs-fullstack":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <circle cx="24" cy="24" r="3.6" fill="#06B6D4" />
          <g fill="none" stroke="#06B6D4" strokeWidth="2.4">
            <ellipse cx="24" cy="24" rx="18" ry="7.2" />
            <ellipse cx="24" cy="24" rx="18" ry="7.2" transform="rotate(60 24 24)" />
            <ellipse cx="24" cy="24" rx="18" ry="7.2" transform="rotate(120 24 24)" />
          </g>
        </svg>
      );

    case "angular-enterprise-fullstack":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <path d="M24 4 42 10.5 39 34 24 44 9 34 6 10.5 24 4z" fill="#DD0031" />
          <path d="M24 4 42 10.5 39 34 24 44V4z" fill="#C3002F" />
          <path
            d="M24 11.5 13.5 34.5h3.9l2.1-5.2h9l2.1 5.2h3.9L24 11.5zm0 8 3 7.1h-6l3-7.1z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "russian-language":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <rect x="4" y="6" width="40" height="36" rx="9" fill="#0F172A" />
          <rect x="6" y="8" width="36" height="10.6" rx="5" fill="#F8FAFC" />
          <rect x="6" y="18.6" width="36" height="10.8" fill="#1D4ED8" />
          <rect x="6" y="29.4" width="36" height="10.6" rx="5" fill="#DC2626" />
          <rect x="6" y="15" width="36" height="4" fill="#F8FAFC" />
          <rect x="6" y="29" width="36" height="4" fill="#DC2626" />
          <text
            x="24"
            y="28.2"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12.5"
            fontWeight="900"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            РУ
          </text>
        </svg>
      );

    case "devops-cloud-kubernetes":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <path
            d="M24 3 41.5 11.5 45 30 33 44H15L3 30l3.5-18.5L24 3z"
            fill="#326CE5"
          />
          <circle cx="24" cy="24" r="7.5" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
          <circle cx="24" cy="24" r="2.2" fill="#FFFFFF" />
          <path
            d="M24 11v5.5M24 31.5V37M12.5 17.5l4.8 2.8M30.7 27.7l4.8 2.8M12.5 30.5l4.8-2.8M30.7 20.3l4.8-2.8"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );

    case "postgresql-internals-dba":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <rect x="6" y="6" width="36" height="36" rx="10" fill="#336791" />
          <ellipse cx="24" cy="17.5" rx="10.5" ry="4" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
          <path
            d="M13.5 17.5v13c0 2.2 4.7 4 10.5 4s10.5-1.8 10.5-4v-13"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
          />
          <path
            d="M13.5 24c0 2.2 4.7 4 10.5 4s10.5-1.8 10.5-4"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
          />
        </svg>
      );

    case "web-foundations-frontend":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <path d="M8 6h32l-3 31-13 5-13-5L8 6z" fill="#E44D26" />
          <path d="M24 10v28l9.8-3.7L36 10H24z" fill="#F16529" />
          <path
            d="M15.5 16h17l-.6 5h-11l.4 4.5h10.1l-.9 8.8L24 36.2l-6.5-1.9-.4-4.8h4l.2 2.2 2.7.8 2.7-.8.4-3.2H16.6L15.5 16z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "backend-engineering-polyglot":
      return <Server className="h-10 w-10 text-emerald-500" strokeWidth={1.85} aria-hidden="true" />;
    case "os-memory":
      return <Cpu className="h-10 w-10 text-sky-500" strokeWidth={1.85} aria-hidden="true" />;
    case "systems-internals":
      return <Terminal className="h-10 w-10 text-amber-500" strokeWidth={1.85} aria-hidden="true" />;
    case "networking":
      return <Globe className="h-10 w-10 text-cyan-500" strokeWidth={1.85} aria-hidden="true" />;
    case "dsa-problem-solving":
      return <Binary className="h-10 w-10 text-emerald-500" strokeWidth={1.85} aria-hidden="true" />;
    case "databases-sql":
      return <Database className="h-10 w-10 text-blue-500" strokeWidth={1.85} aria-hidden="true" />;
    case "system-design":
      return <Network className="h-10 w-10 text-indigo-400" strokeWidth={1.85} aria-hidden="true" />;
    case "system-architecture":
      return <Compass className="h-10 w-10 text-violet-400" strokeWidth={1.85} aria-hidden="true" />;
    case "system-thinking":
      return <BrainCircuit className="h-10 w-10 text-teal-500" strokeWidth={1.85} aria-hidden="true" />;
    case "cybersecurity-ai":
      return <ShieldAlert className="h-10 w-10 text-rose-500" strokeWidth={1.85} aria-hidden="true" />;
    case "devsecops-cloud-security":
      return <ShieldCheck className="h-10 w-10 text-fuchsia-500" strokeWidth={1.85} aria-hidden="true" />;
    case "mobile-android-ios":
      return <Smartphone className="h-10 w-10 text-emerald-400" strokeWidth={1.85} aria-hidden="true" />;
    case "qa-sdet-automation":
      return <FlaskConical className="h-10 w-10 text-teal-400" strokeWidth={1.85} aria-hidden="true" />;
    case "ai-llm-engineering":
      return <Sparkles className="h-10 w-10 text-fuchsia-400" strokeWidth={1.85} aria-hidden="true" />;
    case "inference-mlops":
      return <Gauge className="h-10 w-10 text-violet-400" strokeWidth={1.85} aria-hidden="true" />;
    case "machine-learning-math":
      return <Sigma className="h-10 w-10 text-rose-400" strokeWidth={1.85} aria-hidden="true" />;
    case "data-engineering-analytics":
      return <Workflow className="h-10 w-10 text-cyan-400" strokeWidth={1.85} aria-hidden="true" />;
    case "bi-data-science":
      return <BarChart3 className="h-10 w-10 text-amber-400" strokeWidth={1.85} aria-hidden="true" />;
    case "game-dev-graphics":
      return <Gamepad2 className="h-10 w-10 text-orange-400" strokeWidth={1.85} aria-hidden="true" />;
    case "server-side-game-dev":
      return <Radio className="h-10 w-10 text-indigo-400" strokeWidth={1.85} aria-hidden="true" />;
    case "blockchain-web3":
      return <Blocks className="h-10 w-10 text-amber-500" strokeWidth={1.85} aria-hidden="true" />;
    case "engineering-management-staff":
      return <Users className="h-10 w-10 text-teal-400" strokeWidth={1.85} aria-hidden="true" />;
    case "product-design-growth":
      return <PenTool className="h-10 w-10 text-pink-400" strokeWidth={1.85} aria-hidden="true" />;
    default:
      return <Code2 className="h-10 w-10 text-emerald-500" strokeWidth={1.85} aria-hidden="true" />;
  }
}
