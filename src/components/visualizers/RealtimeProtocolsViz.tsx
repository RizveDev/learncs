"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play, Radio, RotateCcw, ArrowRightLeft } from "lucide-react";
import { useApp } from "@/context/AppContext";

type ProtoId = "short" | "long" | "sse" | "ws" | "webhook" | "webrtc";

interface ProtoMeta {
  id: ProtoId;
  label: string;
  direction: string;
  wastedPct: string;
  latency: string;
  transport: string;
  bestForBn: string;
  bestForEn: string;
  steps: { who: "client" | "server" | "peer"; msgBn: string; msgEn: string; wasted?: boolean }[];
}

const PROTOCOLS: ProtoMeta[] = [
  {
    id: "short",
    label: "Short Polling",
    direction: "Client → Server",
    wastedPct: "~90% empty",
    latency: "0–5s delay",
    transport: "HTTP/1.1",
    bestForBn: "কম ফ্রিকোয়েন্সির ড্যাশবোর্ড বা সহজ প্রোটোটাইপ।",
    bestForEn: "Low-frequency dashboards or simple prototypes.",
    steps: [
      { who: "client", msgBn: "GET /messages (কোনো নতুন মেসেজ আছে?)", msgEn: "GET /messages (any update?)" },
      { who: "server", msgBn: "200 OK [] — খালি! (বাজে খরচ)", msgEn: "200 OK [] — empty response!", wasted: true },
      { who: "client", msgBn: "৩ সেকেন্ড পর আবার GET /messages", msgEn: "3s later: GET /messages again" },
      { who: "server", msgBn: "200 OK [] — আবার খালি!", msgEn: "200 OK [] — still empty!", wasted: true },
      { who: "client", msgBn: "GET /messages → এবার ১টা নতুন মেসেজ!", msgEn: "GET /messages → finally 1 message!" },
    ],
  },
  {
    id: "long",
    label: "Long Polling",
    direction: "Client ↔ Held HTTP",
    wastedPct: "~15% overhead",
    latency: "Near instant",
    transport: "HTTP/1.1",
    bestForBn: "পুরোনো ফায়ারওয়াল পরিবেশে কম-ট্রাফিক নোটিফিকেশন।",
    bestForEn: "Low-volume updates where WebSockets are blocked.",
    steps: [
      { who: "client", msgBn: "GET /updates (সার্ভার কানেকশন ধরে রাখো)", msgEn: "GET /updates (hold connection open)" },
      { who: "server", msgBn: "অপেক্ষা করছে... (timeout 30s পর্যন্ত)", msgEn: "Waiting for new event (up to 30s)..." },
      { who: "server", msgBn: "ইভেন্ট এসেছে! সাথে সাথে 200 OK [msg]", msgEn: "Event arrived! Respond 200 OK [msg]" },
      { who: "client", msgBn: "তাৎক্ষণিক নতুন GET /updates খুলে রাখে", msgEn: "Immediately opens next GET /updates" },
    ],
  },
  {
    id: "sse",
    label: "SSE",
    direction: "Server → Client",
    wastedPct: "0% polling",
    latency: "Real-time",
    transport: "HTTP/2 Stream",
    bestForBn: "লাইভ স্কোর, স্টক টিকার, AI টোকেন স্ট্রিমিং (ChatGPT-স্টাইল)।",
    bestForEn: "Live scores, stock tickers, and LLM token streaming.",
    steps: [
      { who: "client", msgBn: "GET /stream (Accept: text/event-stream)", msgEn: "GET /stream (Accept: text/event-stream)" },
      { who: "server", msgBn: "200 OK — একমুখী HTTP স্ট্রিম খোলা!", msgEn: "200 OK — persistent 1-way stream open!" },
      { who: "server", msgBn: "data: {\"token\":\"হ্যালো\"}\\n\\n", msgEn: "data: {\"token\":\"Hello\"}\\n\\n" },
      { who: "server", msgBn: "data: {\"token\":\"ইঞ্জিনিয়ার!\"}\\n\\n", msgEn: "data: {\"token\":\"engineer!\"}\\n\\n" },
    ],
  },
  {
    id: "ws",
    label: "WebSocket",
    direction: "Bi-directional",
    wastedPct: "0% polling",
    latency: "< 20ms",
    transport: "WS over TCP",
    bestForBn: "WhatsApp চ্যাট, গেমিং, কোলাবরেটিভ এডিটর (Google Docs)।",
    bestForEn: "WhatsApp chat, multiplayer games, collaborative docs.",
    steps: [
      { who: "client", msgBn: "GET /ws (Upgrade: websocket)", msgEn: "GET /ws (Upgrade: websocket)" },
      { who: "server", msgBn: "101 Switching Protocols — ফুল-ডুপ্লেক্স!", msgEn: "101 Switching Protocols — full duplex!" },
      { who: "client", msgBn: "WS Frame → \"Typing...\"", msgEn: "WS Frame → \"Typing...\"" },
      { who: "server", msgBn: "WS Frame ← \"New message from Rahim\"", msgEn: "WS Frame ← \"New message from Rahim\"" },
    ],
  },
  {
    id: "webhook",
    label: "Webhook",
    direction: "Server → Server",
    wastedPct: "0% idle",
    latency: "Event-driven",
    transport: "HTTPS POST",
    bestForBn: "Stripe/bKash পেমেন্ট কনফার্মেশন, GitHub CI ট্রিগার।",
    bestForEn: "Payment callbacks (Stripe/bKash), GitHub CI events.",
    steps: [
      { who: "server", msgBn: "পেমেন্ট সফল → HMAC-SHA256 সিগনেচার তৈরি", msgEn: "Payment succeeded → sign with HMAC-SHA256" },
      { who: "server", msgBn: "POST https://merchant.app/webhook", msgEn: "POST https://merchant.app/webhook" },
      { who: "client", msgBn: "সিগনেচার ও Idempotency-Key যাচাই করে 200 OK", msgEn: "Verify HMAC & Idempotency-Key → 200 OK" },
      { who: "server", msgBn: "5xx হলে Exponential Backoff + DLQ রিট্রাই", msgEn: "On 5xx: exponential backoff + DLQ retry" },
    ],
  },
  {
    id: "webrtc",
    label: "WebRTC",
    direction: "Peer ↔ Peer",
    wastedPct: "0% relay*",
    latency: "Ultra-low",
    transport: "UDP / SRTP",
    bestForBn: "ভিডিও কল (Zoom/Meet), লাইভ অডিও ও লো-ল্যাটেন্সি P2P ডেটা।",
    bestForEn: "Video/voice calls (Meet/Zoom) & ultra-low-latency P2P.",
    steps: [
      { who: "client", msgBn: "Signaling Server-এর মাধ্যমে SDP Offer/Answer", msgEn: "Exchange SDP offer/answer via signaling server" },
      { who: "server", msgBn: "STUN/TURN দিয়ে NAT পার হয়ে IP ঠিকানা খোঁজা", msgEn: "ICE + STUN/TURN resolves NAT traversal" },
      { who: "peer", msgBn: "সরাসরি P2P এনক্রিপ্টেড UDP মিডিয়া স্ট্রিম!", msgEn: "Direct P2P encrypted SRTP media stream!" },
    ],
  },
];

export function RealtimeProtocolsViz() {
  const { lang } = useApp();
  const [protoId, setProtoId] = useState<ProtoId>("sse");
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const proto = PROTOCOLS.find((p) => p.id === protoId) ?? PROTOCOLS[0];

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev + 1 >= proto.steps.length) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1100);
    return () => window.clearInterval(id);
  }, [playing, proto.steps.length]);

  const switchProto = (id: ProtoId) => {
    setProtoId(id);
    setStepIdx(0);
    setPlaying(false);
  };

  return (
    <div className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
          <Radio className="h-4 w-4 text-[#40a944]" />
          <span>
            {lang === "bn"
              ? "রিয়েল-টাইম কমিউনিকেশন প্রোটোকল সিমুলেটর"
              : "Real-Time Communication Protocol Simulator"}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (stepIdx >= proto.steps.length - 1) setStepIdx(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-[#40a944] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#369b3d] cursor-pointer"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{playing ? (lang === "bn" ? "বিরতি" : "Pause") : lang === "bn" ? "চালাও" : "Play"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx((i) => Math.min(proto.steps.length - 1, i + 1));
            }}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text)] hover:border-[#40a944] cursor-pointer"
          >
            {lang === "bn" ? "ধাপ +" : "Step +"}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            aria-label="Reset"
            className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-1.5 text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {PROTOCOLS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => switchProto(p.id)}
            className={`rounded-full border px-3 py-1 text-xs font-bold transition cursor-pointer ${
              p.id === protoId
                ? "border-[#40a944] bg-[#40a944] text-white"
                : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] hover:border-[#40a944]"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5">
          <div className="text-[10px] font-bold uppercase text-[var(--text-muted)]">Direction</div>
          <div className="mt-0.5 text-xs font-bold text-[var(--text)]">{proto.direction}</div>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5">
          <div className="text-[10px] font-bold uppercase text-[var(--text-muted)]">Waste</div>
          <div className="mt-0.5 text-xs font-bold text-[var(--text)]">{proto.wastedPct}</div>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5">
          <div className="text-[10px] font-bold uppercase text-[var(--text-muted)]">Latency</div>
          <div className="mt-0.5 text-xs font-bold text-[#40a944]">{proto.latency}</div>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5">
          <div className="text-[10px] font-bold uppercase text-[var(--text-muted)]">Transport</div>
          <div className="mt-0.5 font-mono-code text-xs font-bold text-[var(--text)]">{proto.transport}</div>
        </div>
      </div>

      {/* Step Timeline */}
      <div className="space-y-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
        {proto.steps.map((st, idx) => {
          const active = idx <= stepIdx;
          const badgeCls =
            st.who === "client"
              ? "bg-sky-500/15 text-sky-700 dark:text-sky-300"
              : st.who === "peer"
                ? "bg-violet-500/15 text-violet-700 dark:text-violet-300"
                : st.wasted
                  ? "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                  : "bg-[#40a944]/15 text-[#2f8a33] dark:text-[#6fcf73]";

          return (
            <div
              key={idx}
              className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-xs transition ${
                active
                  ? "border-[#40a944]/40 bg-[var(--surface)] opacity-100"
                  : "border-transparent bg-transparent opacity-35"
              }`}
            >
              <span className={`shrink-0 rounded px-2 py-0.5 font-mono-code text-[10px] font-bold uppercase ${badgeCls}`}>
                {st.who}
              </span>
              <ArrowRightLeft className="h-3 w-3 shrink-0 text-[var(--text-muted)]" />
              <span className="font-medium text-[var(--text)]">
                {lang === "bn" ? st.msgBn : st.msgEn}
              </span>
            </div>
          );
        })}
      </div>

      <p className="rounded-lg bg-[#eef8ef] px-3.5 py-2.5 text-xs font-medium text-[#2f8a33] dark:bg-[#1d311f] dark:text-[#6fcf73]">
        <strong>{lang === "bn" ? "কখন ব্যবহার করবে:" : "Best For:"}</strong>{" "}
        {lang === "bn" ? proto.bestForBn : proto.bestForEn}
      </p>
    </div>
  );
}
