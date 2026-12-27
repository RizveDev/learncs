"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Database,
  FileCode2,
  ArrowRight,
  Sparkles,
  Layers,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { RichText } from "@/components/RichText";

type TableKind = "MOT" | "POT";
type RelocationFlag = "R" | "A";

interface MotEntry {
  mnemonic: string;
  opcode: string;
  length: number;
  format: string;
}

interface PotEntry {
  mnemonic: string;
  action: { bn: string; en: string };
  lengthRule: string;
}

interface SourceLine {
  label?: string;
  mnemonic: string;
  reg?: string;
  operand?: string;
  constantVal?: number;
  storageUnits?: number;
  equVal?: number;
  startAddr?: number;
}

interface PresetProgram {
  id: "forward-ref" | "loop-labels";
  label: { bn: string; en: string };
  subtitle: { bn: string; en: string };
  lines: SourceLine[];
}

interface SymbolEntry {
  symbol: string;
  address: number | null;
  length: number;
  relocation: RelocationFlag | "?";
  status: "defined" | "unresolved" | "resolved";
  justUpdated?: boolean;
}

interface ObjectCodeRow {
  lineIndex: number;
  lc: number;
  mnemonic: string;
  opcodeHex: string;
  operandHex: string;
  machineCode: string;
  relocBit: RelocationFlag | "-";
  resolvedSymbol?: string;
}

interface SimStep {
  stepIndex: number;
  pass: 1 | 2;
  lineIndex: number;
  lcBefore: number;
  lcAfter: number;
  matchedTable: TableKind;
  matchedMnemonic: string;
  symbolTable: SymbolEntry[];
  objectRows: ObjectCodeRow[];
  activeRefSymbol: string | null;
  activeRefStatus: "none" | "unresolved-forward" | "known-backward" | "resolved-pass2";
  tone: "blue" | "amber" | "emerald";
  explanation: { bn: string; en: string };
}

const MOT: MotEntry[] = [
  { mnemonic: "LOAD", opcode: "10", length: 4, format: "RX" },
  { mnemonic: "ADD", opcode: "1A", length: 4, format: "RX" },
  { mnemonic: "SUB", opcode: "1B", length: 4, format: "RX" },
  { mnemonic: "STORE", opcode: "50", length: 4, format: "RX" },
  { mnemonic: "JMP", opcode: "47", length: 4, format: "B" },
  { mnemonic: "JNZ", opcode: "46", length: 4, format: "B" },
  { mnemonic: "HALT", opcode: "00", length: 2, format: "RR" },
];

const POT: PotEntry[] = [
  {
    mnemonic: "START",
    action: { bn: "LC শুরু সেট", en: "Init LC" },
    lengthRule: "0B",
  },
  {
    mnemonic: "DC",
    action: { bn: "ধ্রুবক সংরক্ষণ", en: "Define Const" },
    lengthRule: "4B",
  },
  {
    mnemonic: "DS",
    action: { bn: "মেমোরি রিজার্ভ", en: "Reserve Space" },
    lengthRule: "4B×N",
  },
  {
    mnemonic: "EQU",
    action: { bn: "ধ্রুব সিম্বল", en: "Equate Abs" },
    lengthRule: "0B",
  },
];

const MOT_MAP = new Map<string, MotEntry>(MOT.map((m) => [m.mnemonic, m]));

const PRESETS: PresetProgram[] = [
  {
    id: "forward-ref",
    label: { bn: "Forward Reference", en: "Forward Reference" },
    subtitle: {
      bn: "RESULT, STEP, DONE আগে ব্যবহৃত হয়ে পরে ডিফাইন হয়েছে — Pass 1 ছাড়া এদের অ্যাড্রেস জানা অসম্ভব!",
      en: "RESULT, STEP, and DONE are referenced before definition — impossible to resolve in a single pass without backpatching.",
    },
    lines: [
      { label: "PROG", mnemonic: "START", operand: "0", startAddr: 0 },
      { mnemonic: "LOAD", reg: "R1", operand: "RESULT" },
      { mnemonic: "ADD", reg: "R1", operand: "STEP" },
      { mnemonic: "STORE", reg: "R1", operand: "RESULT" },
      { mnemonic: "JMP", operand: "DONE" },
      { label: "STEP", mnemonic: "DC", operand: "4", constantVal: 4 },
      { label: "RESULT", mnemonic: "DS", operand: "1", storageUnits: 1 },
      { label: "DONE", mnemonic: "HALT" },
    ],
  },
  {
    id: "loop-labels",
    label: { bn: "Loop with Labels", en: "Loop with Labels" },
    subtitle: {
      bn: "Backward reference (LOOP), Forward reference (INC, TOTAL), এবং Absolute EQU (COUNT) একসাথে!",
      en: "Combines backward reference (LOOP), forward references (INC, TOTAL), and an absolute EQU symbol (COUNT).",
    },
    lines: [
      { label: "COUNT", mnemonic: "EQU", operand: "3", equVal: 3 },
      { mnemonic: "LOAD", reg: "R1", operand: "TOTAL" },
      { label: "LOOP", mnemonic: "ADD", reg: "R1", operand: "INC" },
      { mnemonic: "SUB", reg: "R2", operand: "INC" },
      { mnemonic: "JNZ", operand: "LOOP" },
      { mnemonic: "STORE", reg: "R1", operand: "TOTAL" },
      { label: "INC", mnemonic: "DC", operand: "1", constantVal: 1 },
      { label: "TOTAL", mnemonic: "DS", operand: "1", storageUnits: 1 },
    ],
  },
];

function hex4(val: number): string {
  return `0x${val.toString(16).toUpperCase().padStart(4, "0")}`;
}

function hexRaw(val: number, digits = 4): string {
  return val.toString(16).toUpperCase().padStart(digits, "0");
}

function regCode(reg?: string): string {
  if (!reg) return "0";
  const match = reg.match(/\d+/);
  return match ? match[0] : "0";
}

function getLineLength(line: SourceLine): number {
  const mot = MOT_MAP.get(line.mnemonic);
  if (mot) return mot.length;
  if (line.mnemonic === "DC") return 4;
  if (line.mnemonic === "DS") return 4 * (line.storageUnits ?? 1);
  return 0;
}

function formatOperandDisplay(line: SourceLine): string {
  if (line.reg && line.operand) return `${line.reg}, ${line.operand}`;
  if (line.operand) return line.operand;
  return "";
}

function buildSimulation(program: PresetProgram): {
  steps: SimStep[];
  lineLCs: number[];
} {
  const lines = program.lines;
  const steps: SimStep[] = [];
  const lineLCs: number[] = [];

  // Map preserves insertion order for stable Symbol Table rendering
  const stMap = new Map<string, SymbolEntry>();
  let lc = 0;

  // ---------------- PASS 1 ----------------
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const mot = MOT_MAP.get(line.mnemonic);
    const matchedTable: TableKind = mot ? "MOT" : "POT";

    // Reset justUpdated flags
    for (const [k, v] of stMap.entries()) {
      stMap.set(k, { ...v, justUpdated: false });
    }

    if (line.mnemonic === "START") {
      lc = line.startAddr ?? 0;
    }

    const lcBefore = lc;
    lineLCs.push(lcBefore);
    const len = getLineLength(line);
    const lcAfter = lcBefore + len;

    // 1. If line defines a label, insert/update in Symbol Table
    let definedNow = false;
    let resolvedPendingForward = false;
    if (line.label && line.mnemonic !== "START") {
      const existing = stMap.get(line.label);
      if (existing && existing.status === "unresolved") {
        resolvedPendingForward = true;
      }
      const isEqu = line.mnemonic === "EQU";
      stMap.set(line.label, {
        symbol: line.label,
        address: isEqu ? (line.equVal ?? 0) : lcBefore,
        length: isEqu ? 1 : len,
        relocation: isEqu ? "A" : "R",
        status: "defined",
        justUpdated: true,
      });
      definedNow = true;
    }

    // 2. Check if operand references a symbol (MOT instruction with symbolic operand)
    let activeRefSymbol: string | null = null;
    let activeRefStatus: SimStep["activeRefStatus"] = "none";

    if (mot && line.operand) {
      activeRefSymbol = line.operand;
      const sym = stMap.get(line.operand);
      if (sym && sym.status === "defined") {
        activeRefStatus = "known-backward";
      } else {
        activeRefStatus = "unresolved-forward";
        if (!sym) {
          stMap.set(line.operand, {
            symbol: line.operand,
            address: null,
            length: 4,
            relocation: "?",
            status: "unresolved",
            justUpdated: true,
          });
        }
      }
    }

    // 3. Build rich bilingual explanation for Pass 1
    let tone: SimStep["tone"] = "blue";
    let bn = "";
    let en = "";

    if (line.mnemonic === "START") {
      bn = `**Pass 1 — লাইন ${i + 1} (\`START\`)**: POT-এ \`START\` ম্যাচ করেছে। Location Counter **\`LC = ${hex4(lcBefore)}\`** সেট করা হলো। কোনো মেশিন কোড এখনো তৈরি হবে না।`;
      en = `**Pass 1 — Line ${i + 1} (\`START\`)**: Matched \`START\` in POT. Initialized Location Counter **\`LC = ${hex4(lcBefore)}\`**. No object code is emitted yet.`;
    } else if (line.mnemonic === "EQU" && line.label) {
      bn = `**Pass 1 — লাইন ${i + 1} (\`EQU\`)**: POT-এ \`EQU\` ম্যাচ করেছে। সিম্বল **\`${line.label}\`** = \`${hex4(line.equVal ?? 0)}\` (Relocation **\`A\`** = Absolute) হিসেবে ST-তে যোগ হলো। \`LC\` অপরিবর্তিত (\`${hex4(lcAfter)}\`)।`;
      en = `**Pass 1 — Line ${i + 1} (\`EQU\`)**: Matched \`EQU\` in POT. Entered **\`${line.label}\`** = \`${hex4(line.equVal ?? 0)}\` with Relocation **\`A\`** (Absolute) into ST. \`LC\` stays at \`${hex4(lcAfter)}\`.`;
    } else if (activeRefStatus === "unresolved-forward" && activeRefSymbol) {
      tone = "amber";
      const labelNoteBn = definedNow && line.label ? ` লেবেল **\`${line.label}\`** = \`${hex4(lcBefore)}\` ST-তে যোগ হয়েছে।` : "";
      const labelNoteEn = definedNow && line.label ? ` Label **\`${line.label}\`** = \`${hex4(lcBefore)}\` added to ST.` : "";
      bn = `**Pass 1 — লাইন ${i + 1} (Forward Reference!)**:${labelNoteBn} MOT থেকে \`${line.mnemonic}\`-এর দৈর্ঘ্য \`${len}B\` পাওয়া গেছে, তাই \`LC: ${hex4(lcBefore)} → ${hex4(lcAfter)}\`। কিন্তু অপারেন্ড **\`${activeRefSymbol}\`** এখনো ডিফাইন হয়নি — **এক পাসে (single pass) তাই এর মেশিন কোড তৈরি করা সম্ভব নয়** (backpatching বা Pass 2 লাগবে)!`;
      en = `**Pass 1 — Line ${i + 1} (Forward Reference!)**:${labelNoteEn} MOT gives \`${line.mnemonic}\` length \`${len}B\`, advancing \`LC: ${hex4(lcBefore)} → ${hex4(lcAfter)}\`. Operand **\`${activeRefSymbol}\`** is not defined yet — **a single pass cannot emit its address** without backpatching or Pass 2!`;
    } else if (activeRefStatus === "known-backward" && activeRefSymbol) {
      const sym = stMap.get(activeRefSymbol);
      bn = `**Pass 1 — লাইন ${i + 1} (Backward Reference)**: \`${line.mnemonic}\` (MOT, \`${len}B\`) এর অপারেন্ড **\`${activeRefSymbol}\`** আগেই ST-তে পাওয়া গেছে (\`${hex4(sym?.address ?? 0)}\`)। তবুও Pass 1 শুধু \`LC\` আপডেট (\`${hex4(lcBefore)} → ${hex4(lcAfter)}\`) করে; কোড তৈরি হবে Pass 2-তে।`;
      en = `**Pass 1 — Line ${i + 1} (Backward Reference)**: Operand **\`${activeRefSymbol}\`** of \`${line.mnemonic}\` (MOT, \`${len}B\`) is already in ST (\`${hex4(sym?.address ?? 0)}\`). Pass 1 still only advances \`LC: ${hex4(lcBefore)} → ${hex4(lcAfter)}\`; emission waits for Pass 2.`;
    } else if (definedNow && line.label) {
      tone = resolvedPendingForward ? "emerald" : "blue";
      const pendingBn = resolvedPendingForward
        ? ` আগে পাওয়া Forward Reference **\`${line.label}\`**-এর আসল ঠিকানা অবশেষে জানা গেল!`
        : "";
      const pendingEn = resolvedPendingForward
        ? ` The previously unresolved forward reference **\`${line.label}\`** now has its true address!`
        : "";
      bn = `**Pass 1 — লাইন ${i + 1} (\`${line.label}: ${line.mnemonic}\`)**: ${matchedTable}-এ \`${line.mnemonic}\` (\`${len}B\`) ম্যাচ করেছে। ST-তে **\`${line.label} → ${hex4(lcBefore)}\`** (\`Reloc: R\`) সংরক্ষণ হলো।${pendingBn} \`LC: ${hex4(lcBefore)} → ${hex4(lcAfter)}\`।`;
      en = `**Pass 1 — Line ${i + 1} (\`${line.label}: ${line.mnemonic}\`)**: Matched \`${line.mnemonic}\` (\`${len}B\`) in ${matchedTable}. Recorded **\`${line.label} → ${hex4(lcBefore)}\`** (\`Reloc: R\`) in ST.${pendingEn} \`LC: ${hex4(lcBefore)} → ${hex4(lcAfter)}\`.`;
    } else {
      bn = `**Pass 1 — লাইন ${i + 1} (\`${line.mnemonic}\`)**: ${matchedTable} দেখে দৈর্ঘ্য \`${len}B\` নির্ণয় করে \`LC: ${hex4(lcBefore)} → ${hex4(lcAfter)}\` আপডেট করা হলো।`;
      en = `**Pass 1 — Line ${i + 1} (\`${line.mnemonic}\`)**: Looked up \`${line.mnemonic}\` (\`${len}B\`) in ${matchedTable} and advanced \`LC: ${hex4(lcBefore)} → ${hex4(lcAfter)}\`.`;
    }

    steps.push({
      stepIndex: steps.length,
      pass: 1,
      lineIndex: i,
      lcBefore,
      lcAfter,
      matchedTable,
      matchedMnemonic: line.mnemonic,
      symbolTable: Array.from(stMap.values()).map((e) => ({ ...e })),
      objectRows: [],
      activeRefSymbol,
      activeRefStatus,
      tone,
      explanation: { bn, en },
    });

    lc = lcAfter;
  }

  // ---------------- PASS 2 ----------------
  const emittedRows: ObjectCodeRow[] = [];
  const resolvedSymbols = new Set<string>();

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const mot = MOT_MAP.get(line.mnemonic);
    const matchedTable: TableKind = mot ? "MOT" : "POT";
    const lcBefore = lineLCs[i];
    const len = getLineLength(line);
    const lcAfter = lcBefore + len;

    let activeRefSymbol: string | null = null;
    let activeRefStatus: SimStep["activeRefStatus"] = "none";
    let tone: SimStep["tone"] = "blue";
    let bn = "";
    let en = "";

    if (line.mnemonic === "START" || line.mnemonic === "EQU") {
      bn = `**Pass 2 — লাইন ${i + 1} (\`${line.mnemonic}\`)**: এটি Pseudo-Op (POT) — কোনো মেশিন কোড বা বাইট ইমিট হয় না। \`LC\` পুনরায় \`${hex4(lcBefore)}\` থেকে শুরু করে পাস ২ এগোচ্ছে।`;
      en = `**Pass 2 — Line ${i + 1} (\`${line.mnemonic}\`)**: Pseudo-Op in POT — emits no object bytes. Pass 2 tracks \`LC\` at \`${hex4(lcBefore)}\`.`;
    } else if (mot) {
      if (line.operand) {
        activeRefSymbol = line.operand;
        const sym = stMap.get(line.operand);
        const symAddr = sym?.address ?? 0;
        const relocBit: RelocationFlag = sym?.relocation === "A" ? "A" : "R";
        const rHex = regCode(line.reg);
        const addrHex = hexRaw(symAddr, 4);
        const machineCode = `${mot.opcode} ${rHex} ${addrHex}`;

        activeRefStatus = "resolved-pass2";
        resolvedSymbols.add(line.operand);
        tone = "emerald";

        emittedRows.push({
          lineIndex: i,
          lc: lcBefore,
          mnemonic: line.mnemonic,
          opcodeHex: mot.opcode,
          operandHex: addrHex,
          machineCode,
          relocBit,
          resolvedSymbol: line.operand,
        });

        bn = `**Pass 2 — লাইন ${i + 1} (Resolved!)**: MOT থেকে অপকোড \`${mot.opcode}\` এবং সম্পূর্ণ ST থেকে **\`${line.operand} = ${hex4(symAddr)}\`** পাওয়া গেছে! অবজেক্ট কোড **\`${machineCode}\`** তৈরি হলো এবং লোডারের জন্য Relocation Bit = **\`${relocBit}\`** যুক্ত হলো।`;
        en = `**Pass 2 — Line ${i + 1} (Resolved!)**: Fetched opcode \`${mot.opcode}\` from MOT and resolved **\`${line.operand} = ${hex4(symAddr)}\`** from the complete ST! Emitted **\`${machineCode}\`** with Relocation Bit **\`${relocBit}\`** for the loader.`;
      } else {
        // e.g. HALT
        const machineCode = `${mot.opcode} 00`;
        emittedRows.push({
          lineIndex: i,
          lc: lcBefore,
          mnemonic: line.mnemonic,
          opcodeHex: mot.opcode,
          operandHex: "00",
          machineCode,
          relocBit: "A",
        });

        bn = `**Pass 2 — লাইন ${i + 1} (\`${line.mnemonic}\`)**: MOT থেকে অপকোড \`${mot.opcode}\` নিয়ে ২-বাইট অবজেক্ট কোড **\`${machineCode}\`** ইমিট হলো। কোনো অ্যাড্রেস রেফারেন্স না থাকায় Relocation Bit = **\`A\`** (Absolute)।`;
        en = `**Pass 2 — Line ${i + 1} (\`${line.mnemonic}\`)**: Fetched opcode \`${mot.opcode}\` from MOT and emitted 2-byte object code **\`${machineCode}\`**. No address operand, so Relocation Bit = **\`A\`** (Absolute).`;
      }
    } else if (line.mnemonic === "DC") {
      const val = line.constantVal ?? 0;
      const valHex = hexRaw(val, 8);
      emittedRows.push({
        lineIndex: i,
        lc: lcBefore,
        mnemonic: "DC",
        opcodeHex: "--",
        operandHex: valHex,
        machineCode: `${valHex.slice(0, 4)} ${valHex.slice(4)}`,
        relocBit: "A",
      });

      bn = `**Pass 2 — লাইন ${i + 1} (\`DC ${val}\`)**: POT-এর \`DC\` ডিরেক্টিভ ধ্রুবক মান \`${val}\`-কে ৪-বাইট হেক্স **\`${valHex.slice(0, 4)} ${valHex.slice(4)}\`** হিসেবে অবজেক্ট ফাইলে লিখল (Relocation \`A\`)।`;
      en = `**Pass 2 — Line ${i + 1} (\`DC ${val}\`)**: POT \`DC\` directive emits constant \`${val}\` as 4-byte hex **\`${valHex.slice(0, 4)} ${valHex.slice(4)}\`** into the object deck (Relocation \`A\`).`;
    } else if (line.mnemonic === "DS") {
      const bytes = len;
      emittedRows.push({
        lineIndex: i,
        lc: lcBefore,
        mnemonic: "DS",
        opcodeHex: "--",
        operandHex: "----",
        machineCode: `[reserve ${bytes}B]`,
        relocBit: "-",
      });

      bn = `**Pass 2 — লাইন ${i + 1} (\`DS\`)**: POT-এর \`DS\` ডিরেক্টিভ \`${hex4(lcBefore)}\` ঠিকানায় \`${bytes}\` বাইট খালি জায়গা রিজার্ভ করল (কোনো প্রাথমিক ডেটা বাইট নেই)।`;
      en = `**Pass 2 — Line ${i + 1} (\`DS\`)**: POT \`DS\` directive reserves \`${bytes}\` uninitialized bytes at \`${hex4(lcBefore)}\` without emitting data bytes.`;
    }

    const pass2ST: SymbolEntry[] = Array.from(stMap.values()).map((entry) => ({
      ...entry,
      status: resolvedSymbols.has(entry.symbol) ? "resolved" : "defined",
      justUpdated: activeRefSymbol === entry.symbol,
    }));

    steps.push({
      stepIndex: steps.length,
      pass: 2,
      lineIndex: i,
      lcBefore,
      lcAfter,
      matchedTable,
      matchedMnemonic: line.mnemonic,
      symbolTable: pass2ST,
      objectRows: emittedRows.map((r) => ({ ...r })),
      activeRefSymbol,
      activeRefStatus,
      tone,
      explanation: { bn, en },
    });
  }

  return { steps, lineLCs };
}

export function TwoPassAssemblerViz() {
  const { lang } = useApp();
  const [presetId, setPresetId] = useState<PresetProgram["id"]>("forward-ref");
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const preset = useMemo(
    () => PRESETS.find((p) => p.id === presetId) ?? PRESETS[0],
    [presetId]
  );

  const { steps, lineLCs } = useMemo(() => buildSimulation(preset), [preset]);
  const maxStep = Math.max(0, steps.length - 1);
  const clampedStep = Math.min(stepIdx, maxStep);
  const current = steps[clampedStep];
  const pass2StartIdx = preset.lines.length;

  useEffect(() => {
    if (!isPlaying) return;
    if (clampedStep >= maxStep) {
      const stopId = window.setTimeout(() => setIsPlaying(false), 0);
      return () => window.clearTimeout(stopId);
    }
    const tickId = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(maxStep, prev + 1));
    }, 1150);
    return () => window.clearTimeout(tickId);
  }, [isPlaying, clampedStep, maxStep]);

  const handlePresetChange = (id: PresetProgram["id"]) => {
    setPresetId(id);
    setIsPlaying(false);
    setStepIdx(0);
  };

  const handlePlayToggle = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (clampedStep >= maxStep) {
      setStepIdx(0);
    }
    setIsPlaying(true);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIdx(0);
  };

  const handleJumpPass = (targetPass: 1 | 2) => {
    setIsPlaying(false);
    setStepIdx(targetPass === 1 ? 0 : pass2StartIdx);
  };

  const explanationBorderClass =
    current.tone === "amber"
      ? "border-amber-500/50 bg-amber-500/10"
      : current.tone === "emerald"
        ? "border-emerald-500/50 bg-emerald-500/10"
        : "border-blue-500/40 bg-blue-500/10";

  return (
    <div className="space-y-4">
      {/* Top Row: Preset Switcher + Pass 1 / Pass 2 Phase Indicator */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handlePresetChange(p.id)}
              className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                presetId === p.id
                  ? "border-emerald-600 bg-emerald-600 text-white shadow-sm"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              {p.label[lang]}
            </button>
          ))}
        </div>

        {/* Pass 1 / Pass 2 Phase Pill */}
        <div className="flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1">
          <button
            type="button"
            onClick={() => handleJumpPass(1)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
              current.pass === 1
                ? "bg-amber-500 text-white shadow-sm"
                : "text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "Pass 1: ST তৈরি" : "Pass 1: Build ST"}</span>
          </button>
          <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
          <button
            type="button"
            onClick={() => handleJumpPass(2)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
              current.pass === 2
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            <Cpu className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "Pass 2: কোড তৈরি" : "Pass 2: Emit Code"}</span>
          </button>
        </div>
      </div>

      {/* Subtitle note */}
      <p className="text-xs text-[var(--text-muted)]">{preset.subtitle[lang]}</p>

      {/* Playback Controls + Live LC Badge */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handlePlayToggle}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-emerald-500/50 bg-emerald-500/15 px-2.5 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-500/25 dark:text-emerald-300"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isPlaying ? (lang === "bn" ? "বিরতি" : "Pause") : lang === "bn" ? "চালাও" : "Play"}
          </button>
          <button
            type="button"
            aria-label="Step back"
            disabled={clampedStep <= 0}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((s) => Math.max(0, s - 1));
            }}
            className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-1.5 text-[var(--text)] disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="min-w-[52px] text-center font-mono-code text-xs font-bold text-[var(--text)]">
            {clampedStep + 1}/{steps.length}
          </span>
          <button
            type="button"
            aria-label="Step forward"
            disabled={clampedStep >= maxStep}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((s) => Math.min(maxStep, s + 1));
            }}
            className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-1.5 text-[var(--text)] disabled:opacity-35"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Reset"
            onClick={handleReset}
            className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-1.5 text-[var(--text-muted)] hover:text-[var(--text)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Location Counter (LC) Live Hex Badge */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/10 px-2.5 py-1 font-mono-code text-xs">
            <span className="font-bold text-blue-700 dark:text-blue-300">LC</span>
            <span className="font-bold text-[var(--text)]">{hex4(current.lcBefore)}</span>
            {current.lcAfter !== current.lcBefore && (
              <>
                <ArrowRight className="h-3 w-3 text-blue-500" />
                <span className="font-bold text-blue-700 dark:text-blue-300">
                  {hex4(current.lcAfter)}
                </span>
              </>
            )}
          </div>
          <span
            className={`rounded-md px-2 py-1 font-mono-code text-[11px] font-bold ${
              current.matchedTable === "MOT"
                ? "bg-purple-500/15 text-purple-700 dark:text-purple-300"
                : "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300"
            }`}
          >
            {current.matchedTable}: {current.matchedMnemonic}
          </span>
        </div>
      </div>

      {/* Bilingual Step Explanation Box */}
      <motion.div
        key={`${presetId}-${clampedStep}`}
        initial={{ opacity: 0.5, y: 3 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        className={`flex items-start gap-2.5 rounded-xl border p-3 text-xs leading-relaxed text-[var(--text)] ${explanationBorderClass}`}
      >
        <div className="mt-0.5 shrink-0">
          {current.tone === "amber" ? (
            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          ) : current.tone === "emerald" ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <RichText text={current.explanation[lang]} />
        </div>
      </motion.div>

      {/* Compact MOT & POT Reference Strip */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5 lg:col-span-7">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-wide text-[var(--text-muted)] uppercase">
              {lang === "bn" ? "MOT (Machine-Op Table)" : "MOT (Machine-Op Table)"}
            </span>
            <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
              op / len
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {MOT.map((entry) => {
              const isMatched =
                current.matchedTable === "MOT" && current.matchedMnemonic === entry.mnemonic;
              return (
                <div
                  key={entry.mnemonic}
                  className={`flex items-center gap-1.5 rounded-lg border px-2 py-1 font-mono-code text-[11px] transition ${
                    isMatched
                      ? "border-purple-500 bg-purple-600 text-white shadow-sm"
                      : "border-[var(--border)] bg-[var(--surface-alt)]/60 text-[var(--text)]"
                  }`}
                >
                  <span className="font-bold">{entry.mnemonic}</span>
                  <span className={isMatched ? "opacity-90" : "text-[var(--text-muted)]"}>
                    {entry.opcode}
                  </span>
                  <span
                    className={`rounded px-1 text-[10px] ${
                      isMatched
                        ? "bg-white/20 text-white"
                        : "bg-[var(--surface)] text-[var(--text-muted)]"
                    }`}
                  >
                    {entry.length}B
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5 lg:col-span-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-wide text-[var(--text-muted)] uppercase">
              {lang === "bn" ? "POT (Pseudo-Op Table)" : "POT (Pseudo-Op Table)"}
            </span>
            <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
              directive
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {POT.map((entry) => {
              const isMatched =
                current.matchedTable === "POT" && current.matchedMnemonic === entry.mnemonic;
              return (
                <div
                  key={entry.mnemonic}
                  className={`flex items-center gap-1.5 rounded-lg border px-2 py-1 font-mono-code text-[11px] transition ${
                    isMatched
                      ? "border-cyan-500 bg-cyan-600 text-white shadow-sm"
                      : "border-[var(--border)] bg-[var(--surface-alt)]/60 text-[var(--text)]"
                  }`}
                >
                  <span className="font-bold">{entry.mnemonic}</span>
                  <span
                    className={`font-sans text-[10px] ${
                      isMatched ? "opacity-90" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {entry.action[lang]}
                  </span>
                  <span
                    className={`rounded px-1 text-[10px] ${
                      isMatched
                        ? "bg-white/20 text-white"
                        : "bg-[var(--surface)] text-[var(--text-muted)]"
                    }`}
                  >
                    {entry.lengthRule}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Grid: Source Listing (Left) + Symbol Table & Object Code (Right) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Panel 1: Source Assembly Listing */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 lg:col-span-6">
          <div className="mb-2.5 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text)]">
              <FileCode2 className="h-4 w-4 text-blue-500" />
              <span>
                {lang === "bn" ? "সোর্স অ্যাসেম্বলি প্রোগ্রাম" : "Source Assembly Listing"}
              </span>
            </div>
            <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
              Pass {current.pass} • Line {current.lineIndex + 1}/{preset.lines.length}
            </span>
          </div>

          <div className="space-y-1">
            {preset.lines.map((line, idx) => {
              const isActive = idx === current.lineIndex;
              const lineVisited =
                current.pass === 2 || idx <= current.lineIndex;
              const operandText = formatOperandDisplay(line);

              const activeBg =
                current.tone === "amber"
                  ? "border-amber-500/70 bg-amber-500/15"
                  : current.tone === "emerald"
                    ? "border-emerald-500/70 bg-emerald-500/15"
                    : "border-blue-500/70 bg-blue-500/15";

              return (
                <button
                  key={`${preset.id}-line-${idx}`}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setStepIdx(current.pass === 1 ? idx : pass2StartIdx + idx);
                  }}
                  className={`flex w-full cursor-pointer items-center gap-2 rounded-lg border px-2 py-1.5 text-left font-mono-code text-xs transition ${
                    isActive
                      ? `${activeBg} shadow-sm`
                      : "border-transparent bg-[var(--surface-alt)]/40 hover:border-[var(--border)]"
                  }`}
                >
                  <span className="w-4 shrink-0 text-[10px] text-[var(--text-muted)]">
                    {idx + 1}
                  </span>
                  <span
                    className={`w-[58px] shrink-0 rounded px-1.5 py-0.5 text-center text-[10px] font-bold ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : lineVisited
                          ? "bg-[var(--surface)] text-[var(--text)]"
                          : "bg-[var(--surface)] text-[var(--text-muted)] opacity-50"
                    }`}
                  >
                    {lineVisited ? hex4(lineLCs[idx]) : "----"}
                  </span>
                  <span className="w-[62px] shrink-0 truncate font-bold text-emerald-700 dark:text-emerald-300">
                    {line.label ? `${line.label}:` : ""}
                  </span>
                  <span className="w-[52px] shrink-0 font-bold text-purple-700 dark:text-purple-300">
                    {line.mnemonic}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[var(--text)]">
                    {operandText}
                  </span>

                  {isActive && current.activeRefStatus === "unresolved-forward" && (
                    <span className="shrink-0 rounded bg-amber-500/20 px-1.5 py-0.5 font-sans text-[10px] font-bold text-amber-700 dark:text-amber-300">
                      {lang === "bn" ? "Forward?" : "Fwd?"}
                    </span>
                  )}
                  {isActive && current.activeRefStatus === "resolved-pass2" && (
                    <span className="shrink-0 rounded bg-emerald-500/20 px-1.5 py-0.5 font-sans text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                      {lang === "bn" ? "রিজলভড" : "Resolved"}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Symbol Table + Object Code */}
        <div className="space-y-4 lg:col-span-6">
          {/* Panel 2: Symbol Table (ST) */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text)]">
                <Database className="h-4 w-4 text-amber-500" />
                <span>{lang === "bn" ? "সিম্বল টেবিল (ST)" : "Symbol Table (ST)"}</span>
              </div>
              <span className="text-[10px] text-[var(--text-muted)]">
                {lang === "bn" ? "R = Relocatable, A = Absolute" : "R = Relocatable, A = Absolute"}
              </span>
            </div>

            {current.symbolTable.length === 0 ? (
              <div className="rounded-lg border border-dashed border-[var(--border)] bg-[var(--surface-alt)]/40 px-3 py-4 text-center text-xs text-[var(--text-muted)]">
                {lang === "bn"
                  ? "এখনো কোনো সিম্বল পাওয়া যায়নি। Pass 1 এগোলে লেবেল ও ফরওয়ার্ড রেফারেন্স এখানে যোগ হবে।"
                  : "No symbols recorded yet. Step forward in Pass 1 to populate labels and forward references."}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left font-mono-code text-xs">
                  <thead>
                    <tr className="border-b border-[var(--border)] text-[10px] text-[var(--text-muted)] uppercase">
                      <th className="py-1.5 pr-2">Symbol</th>
                      <th className="py-1.5 pr-2">Address</th>
                      <th className="py-1.5 pr-2">Len</th>
                      <th className="py-1.5 pr-2">Reloc</th>
                      <th className="py-1.5 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]/60">
                    {current.symbolTable.map((entry) => {
                      const isUnresolved = entry.status === "unresolved";
                      const isResolved = entry.status === "resolved";
                      return (
                        <tr
                          key={entry.symbol}
                          className={`transition ${
                            entry.justUpdated
                              ? isUnresolved
                                ? "bg-amber-500/15"
                                : "bg-emerald-500/15"
                              : ""
                          }`}
                        >
                          <td className="py-1.5 pr-2 font-bold text-[var(--text)]">
                            {entry.symbol}
                          </td>
                          <td className="py-1.5 pr-2">
                            {entry.address === null ? (
                              <span className="font-bold text-amber-600 dark:text-amber-400">
                                ????
                              </span>
                            ) : (
                              <span className="text-[var(--text)]">{hex4(entry.address)}</span>
                            )}
                          </td>
                          <td className="py-1.5 pr-2 text-[var(--text-muted)]">
                            {entry.length}B
                          </td>
                          <td className="py-1.5 pr-2">
                            <span
                              className={`inline-block rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                entry.relocation === "R"
                                  ? "bg-blue-500/15 text-blue-700 dark:text-blue-300"
                                  : entry.relocation === "A"
                                    ? "bg-slate-500/15 text-slate-700 dark:text-slate-300"
                                    : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                              }`}
                            >
                              {entry.relocation}
                            </span>
                          </td>
                          <td className="py-1.5 text-right font-sans">
                            {isUnresolved ? (
                              <span className="inline-flex items-center gap-1 rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
                                <AlertTriangle className="h-3 w-3" />
                                {lang === "bn" ? "অজানা (Fwd)" : "Pending"}
                              </span>
                            ) : isResolved ? (
                              <span className="inline-flex items-center gap-1 rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                                <CheckCircle2 className="h-3 w-3" />
                                {lang === "bn" ? "ব্যবহৃত (P2)" : "Resolved"}
                              </span>
                            ) : (
                              <span className="rounded bg-blue-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700 dark:text-blue-300">
                                {lang === "bn" ? "ডিফাইনড" : "Defined"}
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Panel 3: Object Code & Relocation Bits (Pass 2) */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text)]">
                <Cpu className="h-4 w-4 text-emerald-500" />
                <span>
                  {lang === "bn"
                    ? "অবজেক্ট কোড ও রিলোকেশন বিট (Pass 2)"
                    : "Object Code & Relocation Bits (Pass 2)"}
                </span>
              </div>
              <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                {current.objectRows.length} {lang === "bn" ? "এন্ট্রি" : "emitted"}
              </span>
            </div>

            {current.objectRows.length === 0 ? (
              <div className="rounded-lg border border-dashed border-[var(--border)] bg-[var(--surface-alt)]/40 px-3 py-4 text-center text-xs text-[var(--text-muted)]">
                {current.pass === 1
                  ? lang === "bn"
                    ? "Pass 1 চলছে — সব সিম্বলের ঠিকানা ST-তে জমা হলে Pass 2-তে মেশিন কোড ইমিট হবে।"
                    : "Pass 1 in progress — object code emission begins in Pass 2 once the Symbol Table is complete."
                  : lang === "bn"
                    ? "Pass 2 শুরু হয়েছে — পরবর্তী ইনস্ট্রাকশন থেকে অবজেক্ট কোড তৈরি হবে।"
                    : "Pass 2 started — object code will emit on the next machine/data instruction."}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left font-mono-code text-xs">
                  <thead>
                    <tr className="border-b border-[var(--border)] text-[10px] text-[var(--text-muted)] uppercase">
                      <th className="py-1.5 pr-2">LC</th>
                      <th className="py-1.5 pr-2">Op</th>
                      <th className="py-1.5 pr-2">Object Code</th>
                      <th className="py-1.5 text-right">Reloc</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]/60">
                    {current.objectRows.map((row, idx) => {
                      const isLatest =
                        current.pass === 2 && row.lineIndex === current.lineIndex;
                      return (
                        <tr
                          key={`${row.lineIndex}-${idx}`}
                          className={isLatest ? "bg-emerald-500/15" : ""}
                        >
                          <td className="py-1.5 pr-2 text-[var(--text-muted)]">
                            {hex4(row.lc)}
                          </td>
                          <td className="py-1.5 pr-2 font-bold text-purple-700 dark:text-purple-300">
                            {row.opcodeHex}
                          </td>
                          <td className="py-1.5 pr-2">
                            <span className="font-bold text-[var(--text)]">
                              {row.machineCode}
                            </span>
                            {row.resolvedSymbol && (
                              <span className="ml-1.5 rounded bg-emerald-500/15 px-1 py-0.5 font-sans text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                                {row.resolvedSymbol}
                              </span>
                            )}
                          </td>
                          <td className="py-1.5 text-right">
                            <span
                              className={`inline-block rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                row.relocBit === "R"
                                  ? "bg-blue-500/15 text-blue-700 dark:text-blue-300"
                                  : row.relocBit === "A"
                                    ? "bg-slate-500/15 text-slate-700 dark:text-slate-300"
                                    : "bg-[var(--surface-alt)] text-[var(--text-muted)]"
                              }`}
                            >
                              {row.relocBit}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
