"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  ShieldCheck,
  AlertTriangle,
  Database,
  GitBranch,
  Lock,
  Eye,
  XCircle,
  CheckCircle2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

type IsolationLevel = "read_committed" | "snapshot" | "ssi";
type ScenarioId = "bank_transfer" | "on_call_doctors";
type TxActor = "T1" | "T2" | "SYSTEM";
type TxStatus = "IDLE" | "ACTIVE" | "COMMITTED" | "ABORTED";

interface RowVersion {
  id: string;
  value: string;
  createdBy: "T0" | "T1" | "T2";
  createdTxId: number;
  deletedBy: "T1" | "T2" | null;
  deletedTxId: number | null;
  isCommitted: boolean;
  isAborted: boolean;
}

interface RowState {
  key: string;
  label: { bn: string; en: string };
  versions: RowVersion[];
}

interface TimelineStep {
  step: number;
  actor: TxActor;
  sql: string;
  shortLabel: { bn: string; en: string };
}

interface ComputedStepState {
  step: number;
  t1Status: TxStatus;
  t2Status: TxStatus;
  t1TxId: number | null;
  t2TxId: number | null;
  t1ReadSummary: string | null;
  t2ReadSummary: string | null;
  rows: RowState[];
  explanation: { bn: string; en: string };
  verdict: null | {
    safe: boolean;
    title: { bn: string; en: string };
    detail: { bn: string; en: string };
  };
}

const ISOLATION_LEVELS: {
  id: IsolationLevel;
  label: string;
  short: { bn: string; en: string };
}[] = [
  {
    id: "read_committed",
    label: "Read Committed",
    short: { bn: "স্টেটমেন্ট-ভিত্তিক", en: "Per-statement" },
  },
  {
    id: "snapshot",
    label: "Snapshot Isolation (MVCC)",
    short: { bn: "ধারাবাহিক স্ন্যাপশট", en: "Consistent snapshot" },
  },
  {
    id: "ssi",
    label: "Serializable (SSI)",
    short: { bn: "সাইকেল ডিটেকশন", en: "Cycle detection" },
  },
];

const SCENARIOS: {
  id: ScenarioId;
  label: { bn: string; en: string };
  subtitle: { bn: string; en: string };
}[] = [
  {
    id: "bank_transfer",
    label: {
      bn: "Read Skew (ব্যাংক ট্রান্সফার)",
      en: "Dirty / Non-Repeatable Read (Bank Transfer)",
    },
    subtitle: {
      bn: "T1 অ্যাকাউন্ট A থেকে B-তে $100 ট্রান্সফার করার সময় T2 মোট ব্যালেন্স পড়ে (DDIA Fig 7-6)",
      en: "T1 transfers $100 from Account A to B while T2 reads total balance (DDIA Fig 7-6)",
    },
  },
  {
    id: "on_call_doctors",
    label: {
      bn: "Write Skew (অন-কল ডাক্তার)",
      en: "On-Call Doctors Write Skew",
    },
    subtitle: {
      bn: "Alice ও Bob দুজনেই দেখে on_call >= 2 এবং অফ-কল হয় — MVCC-তেও 0 ডাক্তার! (DDIA Fig 7-8)",
      en: "Alice & Bob both see on_call >= 2 and go off-call — Snapshot Isolation leaves 0 on call! (DDIA Fig 7-8)",
    },
  },
];

const BANK_TIMELINE: TimelineStep[] = [
  {
    step: 0,
    actor: "SYSTEM",
    sql: "INIT: A = $500, B = $500 (Total = $1000)",
    shortLabel: { bn: "প্রাথমিক অবস্থা", en: "Initial State" },
  },
  {
    step: 1,
    actor: "T2",
    sql: "BEGIN (tx=12); SELECT balance FROM acc WHERE id='A';",
    shortLabel: { bn: "Account A পড়ে", en: "Reads Account A" },
  },
  {
    step: 2,
    actor: "T1",
    sql: "BEGIN (tx=13); UPDATE acc SET balance=400 WHERE id='A';",
    shortLabel: { bn: "A = $400 (অকমিটেড)", en: "A = $400 (uncommitted)" },
  },
  {
    step: 3,
    actor: "T1",
    sql: "UPDATE acc SET balance=600 WHERE id='B';",
    shortLabel: { bn: "B = $600 (অকমিটেড)", en: "B = $600 (uncommitted)" },
  },
  {
    step: 4,
    actor: "T1",
    sql: "COMMIT;",
    shortLabel: { bn: "T1 কমিট করে", en: "T1 Commits" },
  },
  {
    step: 5,
    actor: "T2",
    sql: "SELECT balance FROM acc WHERE id='B';",
    shortLabel: { bn: "Account B পড়ে", en: "Reads Account B" },
  },
  {
    step: 6,
    actor: "T2",
    sql: "COMMIT; -- Sum(A + B)",
    shortLabel: { bn: "মোট ব্যালেন্স হিসাব", en: "Computes Total" },
  },
];

const DOCTORS_TIMELINE: TimelineStep[] = [
  {
    step: 0,
    actor: "SYSTEM",
    sql: "INIT: Alice = ON, Bob = ON (Invariant: on_call >= 1)",
    shortLabel: { bn: "প্রাথমিক অবস্থা", en: "Initial State" },
  },
  {
    step: 1,
    actor: "T1",
    sql: "BEGIN (tx=21); SELECT COUNT(*) FROM doctors WHERE on_call=true;",
    shortLabel: { bn: "Alice পড়ে: count = 2", en: "Alice reads: count = 2" },
  },
  {
    step: 2,
    actor: "T2",
    sql: "BEGIN (tx=22); SELECT COUNT(*) FROM doctors WHERE on_call=true;",
    shortLabel: { bn: "Bob পড়ে: count = 2", en: "Bob reads: count = 2" },
  },
  {
    step: 3,
    actor: "T1",
    sql: "UPDATE doctors SET on_call=false WHERE name='Alice';",
    shortLabel: { bn: "Alice = OFF (অকমিটেড)", en: "Alice = OFF (uncommitted)" },
  },
  {
    step: 4,
    actor: "T2",
    sql: "UPDATE doctors SET on_call=false WHERE name='Bob';",
    shortLabel: { bn: "Bob = OFF (অকমিটেড)", en: "Bob = OFF (uncommitted)" },
  },
  {
    step: 5,
    actor: "T1",
    sql: "COMMIT;",
    shortLabel: { bn: "Alice কমিট করে", en: "Alice Commits" },
  },
  {
    step: 6,
    actor: "T2",
    sql: "COMMIT;",
    shortLabel: { bn: "Bob কমিট চেষ্টা করে", en: "Bob Attempts Commit" },
  },
];

function computeBankState(
  step: number,
  isolation: IsolationLevel
): ComputedStepState {
  const t1Committed = step >= 4;
  const t1Started = step >= 2;
  const t2Started = step >= 1;
  const t2Committed = step >= 6;
  const t2SeesNewB = isolation === "read_committed" && step >= 5;

  const versionsA: RowVersion[] = [
    {
      id: "A-v1",
      value: "$500",
      createdBy: "T0",
      createdTxId: 1,
      deletedBy: step >= 2 ? "T1" : null,
      deletedTxId: step >= 2 ? 13 : null,
      isCommitted: true,
      isAborted: false,
    },
  ];
  if (step >= 2) {
    versionsA.push({
      id: "A-v2",
      value: "$400",
      createdBy: "T1",
      createdTxId: 13,
      deletedBy: null,
      deletedTxId: null,
      isCommitted: t1Committed,
      isAborted: false,
    });
  }

  const versionsB: RowVersion[] = [
    {
      id: "B-v1",
      value: "$500",
      createdBy: "T0",
      createdTxId: 1,
      deletedBy: step >= 3 ? "T1" : null,
      deletedTxId: step >= 3 ? 13 : null,
      isCommitted: true,
      isAborted: false,
    },
  ];
  if (step >= 3) {
    versionsB.push({
      id: "B-v2",
      value: "$600",
      createdBy: "T1",
      createdTxId: 13,
      deletedBy: null,
      deletedTxId: null,
      isCommitted: t1Committed,
      isAborted: false,
    });
  }

  const t1Status: TxStatus = t1Committed
    ? "COMMITTED"
    : t1Started
      ? "ACTIVE"
      : "IDLE";
  const t2Status: TxStatus = t2Committed
    ? "COMMITTED"
    : t2Started
      ? "ACTIVE"
      : "IDLE";

  let t2ReadSummary: string | null = null;
  if (step >= 1 && step < 5) {
    t2ReadSummary = "A = $500";
  } else if (step >= 5) {
    const bVal = t2SeesNewB ? 600 : 500;
    t2ReadSummary = `A = $500, B = $${bVal} → Total = $${500 + bVal}`;
  }

  const t1ReadSummary =
    step >= 3
      ? "A: $500 → $400, B: $500 → $600"
      : step >= 2
        ? "A: $500 → $400"
        : null;

  const explanations: Record<number, { bn: string; en: string }> = {
    0: {
      bn: "প্রাথমিক অবস্থায় T0 দুটি অ্যাকাউন্ট কমিট করেছে: Account A = $500 এবং Account B = $500 (মোট $1000)।",
      en: "Initially, T0 committed both rows: Account A = $500 and Account B = $500 (Total = $1000).",
    },
    1: {
      bn: "T2 (txid=12) শুরু হয়ে Account A পড়ে $500 পায়। MVCC/SSI-তে T2-এর জন্য tx=12 স্ন্যাপশট ফিক্স হয়ে যায়।",
      en: "T2 (txid=12) begins and reads Account A = $500. Under MVCC/SSI, T2 pins its consistent snapshot at tx=12.",
    },
    2: {
      bn: "T1 (txid=13) Account A-কে $400 আপডেট করে। MVCC পুরোনো ভার্সন মুছে না ফেলে নতুন ভার্সন A-v2 (created_by=T1) তৈরি করে। অকমিটেড বলে T2 এটি দেখতে পায় না (No Dirty Read)।",
      en: "T1 (txid=13) updates Account A to $400. MVCC keeps A-v1 and appends A-v2 (created_by=T1). Because T1 is uncommitted, T2 cannot see it (No Dirty Read).",
    },
    3: {
      bn: "T1 এখন Account B-কে $600 আপডেট করে নতুন ভার্সন B-v2 (created_by=T1) তৈরি করে। এখনো কমিট হয়নি।",
      en: "T1 updates Account B to $600, appending B-v2 (created_by=T1). Still uncommitted.",
    },
    4: {
      bn: "T1 COMMIT করে! এখন A-v2 ($400) এবং B-v2 ($600) উভয়ই কমিটেড ভার্সন হয়ে গেছে।",
      en: "T1 COMMITS! Both A-v2 ($400) and B-v2 ($600) are now committed versions in storage.",
    },
    5: {
      bn:
        isolation === "read_committed"
          ? "Read Committed প্রতিটি SELECT-এ সর্বশেষ কমিটেড ডেটা পড়ে! ফলে T2 এবার B-v2 ($600) দেখতে পায়, অথচ আগে A-v1 ($500) পড়েছিল!"
          : "Snapshot Isolation / SSI-তে T2-এর স্ন্যাপশট tx=12। যেহেতু B-v2 তৈরি হয়েছে tx=13 (> 12) দ্বারা, T2 সেটিকে উপেক্ষা করে B-v1 ($500) পড়ে!",
      en:
        isolation === "read_committed"
          ? "Read Committed reads the latest committed version per statement! So T2 now sees B-v2 ($600) even though it earlier read A-v1 ($500)!"
          : "Under Snapshot Isolation / SSI, T2's snapshot is tx=12. Since B-v2 was created by tx=13 (> 12), T2 ignores it and reads B-v1 ($500)!",
    },
    6: {
      bn:
        isolation === "read_committed"
          ? "T2 কমিট করে মোট ব্যালেন্স পায় $500 + $600 = $1100! শূন্য থেকে $100 তৈরি হয়ে গেছে — এটিই Non-Repeatable Read / Read Skew!"
          : "T2 কমিট করে মোট ব্যালেন্স পায় $500 + $500 = $1000! MVCC ভার্সন চেইনের কারণে T2 সম্পূর্ণ সামঞ্জস্যপূর্ণ ছবি দেখেছে।",
      en:
        isolation === "read_committed"
          ? "T2 commits with total $500 + $600 = $1100! $100 appeared out of thin air — classic Non-Repeatable Read / Read Skew!"
          : "T2 commits with total $500 + $500 = $1000! The MVCC version chain guaranteed a consistent point-in-time snapshot.",
    },
  };

  const verdict =
    step === 6
      ? isolation === "read_committed"
        ? {
            safe: false,
            title: {
              bn: "ANOMALY: Read Skew (Non-Repeatable Read) ঘটেছে!",
              en: "ANOMALY: Read Skew (Non-Repeatable Read) Allowed!",
            },
            detail: {
              bn: "Read Committed শুধু Dirty Read ঠেকায়, কিন্তু ট্রানজ্যাকশন জুড়ে একই স্ন্যাপশট ধরে রাখে না। তাই T2 ট্রান্সফারের আগে A ($500) এবং পরে B ($600) পড়ে ভুল যোগফল $1100 পেয়েছে।",
              en: "Read Committed prevents dirty reads, but takes a fresh read view on each query. T2 read A before T1 committed and B after, observing an impossible $1100 total.",
            },
          }
        : {
            safe: true,
            title: {
              bn: "SAFE: MVCC স্ন্যাপশট Read Skew প্রতিরোধ করেছে!",
              en: "SAFE: Consistent Snapshot Prevented Read Skew!",
            },
            detail: {
              bn: `${isolation === "ssi" ? "SSI" : "Snapshot Isolation"} প্রতিটি রো-এর একাধিক ভার্সন (created_by, deleted_by) রাখে। T2 (tx=12) এর চেয়ে নতুন tx=13 এর পরিবর্তন উপেক্ষা করায় সঠিক যোগফল $1000 পেয়েছে।`,
              en: `${isolation === "ssi" ? "SSI" : "Snapshot Isolation"} keeps multi-version tuples (created_by, deleted_by). T2 (tx=12) ignored versions from tx=13, preserving the $1000 invariant.`,
            },
          }
      : null;

  return {
    step,
    t1Status,
    t2Status,
    t1TxId: t1Started ? 13 : null,
    t2TxId: t2Started ? 12 : null,
    t1ReadSummary,
    t2ReadSummary,
    rows: [
      {
        key: "A",
        label: { bn: "Account A", en: "Account A" },
        versions: versionsA,
      },
      {
        key: "B",
        label: { bn: "Account B", en: "Account B" },
        versions: versionsB,
      },
    ],
    explanation: explanations[step],
    verdict,
  };
}

function computeDoctorsState(
  step: number,
  isolation: IsolationLevel
): ComputedStepState {
  const t1Started = step >= 1;
  const t2Started = step >= 2;
  const t1Committed = step >= 5;
  const t2AttemptedCommit = step >= 6;
  const t2Aborted = t2AttemptedCommit && isolation === "ssi";
  const t2Committed = t2AttemptedCommit && isolation !== "ssi";

  const aliceVersions: RowVersion[] = [
    {
      id: "alice-v1",
      value: "ON CALL",
      createdBy: "T0",
      createdTxId: 1,
      deletedBy: step >= 3 ? "T1" : null,
      deletedTxId: step >= 3 ? 21 : null,
      isCommitted: true,
      isAborted: false,
    },
  ];
  if (step >= 3) {
    aliceVersions.push({
      id: "alice-v2",
      value: "OFF CALL",
      createdBy: "T1",
      createdTxId: 21,
      deletedBy: null,
      deletedTxId: null,
      isCommitted: t1Committed,
      isAborted: false,
    });
  }

  const bobVersions: RowVersion[] = [
    {
      id: "bob-v1",
      value: "ON CALL",
      createdBy: "T0",
      createdTxId: 1,
      deletedBy: step >= 4 && !t2Aborted ? "T2" : null,
      deletedTxId: step >= 4 && !t2Aborted ? 22 : null,
      isCommitted: true,
      isAborted: false,
    },
  ];
  if (step >= 4) {
    bobVersions.push({
      id: "bob-v2",
      value: "OFF CALL",
      createdBy: "T2",
      createdTxId: 22,
      deletedBy: null,
      deletedTxId: null,
      isCommitted: t2Committed,
      isAborted: t2Aborted,
    });
  }

  const t1Status: TxStatus = t1Committed
    ? "COMMITTED"
    : t1Started
      ? "ACTIVE"
      : "IDLE";
  const t2Status: TxStatus = t2Aborted
    ? "ABORTED"
    : t2Committed
      ? "COMMITTED"
      : t2Started
        ? "ACTIVE"
        : "IDLE";

  const t1ReadSummary =
    step >= 3
      ? "count = 2 (>=2) → UPDATE Alice = OFF"
      : step >= 1
        ? "count = 2 (>=2, safe)"
        : null;
  const t2ReadSummary =
    step >= 6 && t2Aborted
      ? "ABORTED (40001 serialization_failure)"
      : step >= 4
        ? "count = 2 (>=2) → UPDATE Bob = OFF"
        : step >= 2
          ? "count = 2 (>=2, safe)"
          : null;

  const explanations: Record<number, { bn: string; en: string }> = {
    0: {
      bn: "হাসপাতালের নিয়ম: কমপক্ষে ১ জন ডাক্তার সবসময় অন-কল থাকতে হবে। বর্তমানে Alice = ON এবং Bob = ON (মোট ২ জন)।",
      en: "Hospital invariant: at least 1 doctor must remain on call. Currently Alice = ON and Bob = ON (2 on call).",
    },
    1: {
      bn: "T1 (Alice, tx=21) চেক করে কতজন অন-কল আছে → ২ জন পায়। তাই Alice ভাবে সে ছুটি নিতে পারবে।",
      en: "T1 (Alice, tx=21) queries on-call count → sees 2. Alice concludes it is safe to go off-call.",
    },
    2: {
      bn: "একই সময়ে T2 (Bob, tx=22) চেক করে কতজন অন-কল আছে → Bob-ও ২ জন পায়! SSI মোডে DB দুজনের SIREAD প্রেডিকেট ট্র্যাক করে রাখে।",
      en: "Concurrently, T2 (Bob, tx=22) queries on-call count → Bob also sees 2! Under SSI, the DB records SIREAD locks on the queried rows.",
    },
    3: {
      bn: "T1 নিজের রো আপডেট করে Alice = OFF (alice-v2) তৈরি করে। এখনো কমিট হয়নি।",
      en: "T1 updates its own row to Alice = OFF (alice-v2). Not committed yet.",
    },
    4: {
      bn: "T2 নিজের রো আপডেট করে Bob = OFF (bob-v2) তৈরি করে। লক্ষ করুন: T1 ও T2 দুটি ভিন্ন রো লিখেছে, তাই কোনো row-level write lock কনফ্লিক্ট হয়নি!",
      en: "T2 updates its own row to Bob = OFF (bob-v2). Notice: T1 and T2 modified DISJOINT rows, so no write-write lock conflict occurs!",
    },
    5: {
      bn: "T1 (Alice) সফলভাবে COMMIT করে! এখন Alice = OFF। SSI-তে DB নোট করে যে T2 আগে Alice-এর পুরোনো ভার্সন পড়েছিল (rw-dependency: T2 → T1)।",
      en: "T1 (Alice) COMMITS! Alice is now OFF. Under SSI, the DB flags that T2 previously read Alice's old version (rw-dependency: T2 → T1).",
    },
    6: {
      bn:
        isolation === "ssi"
          ? "T2 (Bob) COMMIT করতে গেলে SSI একটি বিপজ্জনক rw-চক্র (T1 ↔ T2) শনাক্ত করে এবং T2-কে ABORT করে! Bob = ON রয়ে যায় — ইনভ্যারিয়েন্ট সুরক্ষিত!"
          : `${isolation === "snapshot" ? "Snapshot Isolation (MVCC)" : "Read Committed"} শুধু একই রো-তে write-write কনফ্লিক্ট দেখে। ভিন্ন রো হওয়ায় T2 COMMIT হয়ে যায় → ০ জন ডাক্তার অন-কল!`,
      en:
        isolation === "ssi"
          ? "When T2 (Bob) attempts COMMIT, SSI detects the dangerous rw-antidependency cycle (T1 ↔ T2) and ABORTS T2! Bob stays ON CALL — invariant preserved!"
          : `${isolation === "snapshot" ? "Snapshot Isolation (MVCC)" : "Read Committed"} only blocks write-write conflicts on the SAME row. Because rows are disjoint, T2 commits → 0 doctors on call!`,
    },
  };

  const verdict =
    step === 6
      ? isolation === "ssi"
        ? {
            safe: true,
            title: {
              bn: "SAFE: SSI Write Skew শনাক্ত করে T2-কে Abort করেছে!",
              en: "SAFE: SSI Detected Write Skew & Aborted T2!",
            },
            detail: {
              bn: "SSI (Serializable Snapshot Isolation) দেখেছে T1-এর রিড সেটকে T2 বদলেছে এবং T2-এর রিড সেটকে T1 বদলেছে। তাই T2 রোলব্যাক করে Bob-কে ON CALL রেখেছে (১ জন ডাক্তার বাকি)।",
              en: "SSI tracked that T1 modified rows T2 read and T2 modified rows T1 read. Aborting T2 rolled back bob-v2, keeping Bob ON CALL (1 doctor remains).",
            },
          }
        : {
            safe: false,
            title: {
              bn: "ANOMALY: Write Skew! ০ জন ডাক্তার অন-কল!",
              en: "ANOMALY: Write Skew! 0 Doctors Left On Call!",
            },
            detail: {
              bn: `${isolation === "snapshot" ? "Snapshot Isolation (MVCC)" : "Read Committed"} Write Skew ঠেকাতে পারে না, কারণ দুটি ট্রানজ্যাকশন একই প্রেডিকেট পড়েছে কিন্তু দুটি ভিন্ন রো (Alice বনাম Bob) আপডেট করেছে।`,
              en: `${isolation === "snapshot" ? "Snapshot Isolation (MVCC)" : "Read Committed"} allows Write Skew because both transactions read the same premise (count=2) but updated disjoint rows (Alice vs Bob).`,
            },
          }
      : null;

  return {
    step,
    t1Status,
    t2Status,
    t1TxId: t1Started ? 21 : null,
    t2TxId: t2Started ? 22 : null,
    t1ReadSummary,
    t2ReadSummary,
    rows: [
      {
        key: "alice",
        label: { bn: "Doctor: Alice", en: "Doctor: Alice" },
        versions: aliceVersions,
      },
      {
        key: "bob",
        label: { bn: "Doctor: Bob", en: "Doctor: Bob" },
        versions: bobVersions,
      },
    ],
    explanation: explanations[step],
    verdict,
  };
}

function isVersionVisibleTo(
  version: RowVersion,
  viewer: "T1" | "T2",
  viewerTxId: number | null,
  isolation: IsolationLevel,
  t1Status: TxStatus,
  t2Status: TxStatus
): boolean {
  if (viewerTxId === null) return false;
  if (version.isAborted) return false;

  // Own uncommitted writes are always visible to the writing transaction itself
  if (version.createdBy === viewer) {
    return version.deletedBy !== viewer;
  }

  // Created by another transaction
  if (version.createdBy !== "T0") {
    const creatorCommitted =
      version.createdBy === "T1"
        ? t1Status === "COMMITTED"
        : t2Status === "COMMITTED";
    if (!creatorCommitted) return false;
    // Under Snapshot Isolation / SSI, cannot see txids newer than own snapshot
    if (isolation !== "read_committed" && version.createdTxId > viewerTxId) {
      return false;
    }
  }

  // Check if deleted by a visible transaction
  if (version.deletedBy !== null) {
    if (version.deletedBy === viewer) return false;
    const deleterCommitted =
      version.deletedBy === "T1"
        ? t1Status === "COMMITTED"
        : t2Status === "COMMITTED";
    if (deleterCommitted) {
      if (isolation === "read_committed") return false;
      if (version.deletedTxId !== null && version.deletedTxId <= viewerTxId) {
        return false;
      }
    }
  }

  return true;
}

export function MvccIsolationViz() {
  const { lang } = useApp();
  const [scenario, setScenario] = useState<ScenarioId>("on_call_doctors");
  const [isolation, setIsolation] = useState<IsolationLevel>("snapshot");
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const timeline = scenario === "bank_transfer" ? BANK_TIMELINE : DOCTORS_TIMELINE;
  const maxStep = timeline.length - 1;

  const state = useMemo(() => {
    return scenario === "bank_transfer"
      ? computeBankState(activeStep, isolation)
      : computeDoctorsState(activeStep, isolation);
  }, [activeStep, isolation, scenario]);

  useEffect(() => {
    if (!isPlaying) return;
    if (activeStep >= maxStep) {
      const stopId = window.setTimeout(() => setIsPlaying(false), 0);
      return () => window.clearTimeout(stopId);
    }
    const tickId = window.setTimeout(() => {
      setActiveStep((prev) => Math.min(maxStep, prev + 1));
    }, 1050);
    return () => window.clearTimeout(tickId);
  }, [isPlaying, activeStep, maxStep]);

  const handleScenarioChange = (next: ScenarioId) => {
    setScenario(next);
    setIsPlaying(false);
    setActiveStep(0);
  };

  const handleIsolationChange = (next: IsolationLevel) => {
    setIsolation(next);
    setIsPlaying(false);
  };

  const handlePlayToggle = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (activeStep >= maxStep) {
      setActiveStep(0);
    }
    setIsPlaying(true);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setActiveStep(0);
  };

  const statusBadgeClass = (status: TxStatus) => {
    if (status === "COMMITTED")
      return "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300";
    if (status === "ABORTED")
      return "border-rose-500/40 bg-rose-500/15 text-rose-700 dark:text-rose-300";
    if (status === "ACTIVE")
      return "border-blue-500/40 bg-blue-500/15 text-blue-700 dark:text-blue-300";
    return "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)]";
  };

  const activeScenarioMeta = SCENARIOS.find((s) => s.id === scenario) ?? SCENARIOS[0];

  return (
    <div className="space-y-4">
      {/* Scenario Presets */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {SCENARIOS.map((s) => {
          const active = scenario === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => handleScenarioChange(s.id)}
              className={`cursor-pointer rounded-xl border p-3 text-left transition ${
                active
                  ? "border-emerald-600 bg-emerald-600/10 shadow-sm"
                  : "border-[var(--border)] bg-[var(--surface)] hover:border-emerald-500/50"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-bold ${
                    active ? "text-emerald-700 dark:text-emerald-300" : "text-[var(--text)]"
                  }`}
                >
                  {s.label[lang]}
                </span>
                {active && (
                  <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                    {lang === "bn" ? "সক্রিয়" : "Active"}
                  </span>
                )}
              </div>
              <p className="mt-1 text-[11px] leading-snug text-[var(--text-muted)]">
                {s.subtitle[lang]}
              </p>
            </button>
          );
        })}
      </div>

      {/* Isolation Selector + Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-bold text-[var(--text-muted)]">
            <Lock className="h-3.5 w-3.5" />
            {lang === "bn" ? "আইসোলেশন:" : "Isolation:"}
          </span>
          {ISOLATION_LEVELS.map((lvl) => {
            const active = isolation === lvl.id;
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => handleIsolationChange(lvl.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? "border-blue-600 bg-blue-600 text-white shadow-sm ring-1 ring-blue-500/40"
                    : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] hover:border-blue-500/60 hover:bg-[var(--surface)]"
                }`}
              >
                <span>{lvl.label}</span>
                <span
                  className={`hidden text-[10px] font-medium md:inline ${
                    active ? "text-white/90" : "text-[var(--text-muted)]"
                  }`}
                >
                  {lvl.short[lang]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handlePlayToggle}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-emerald-500/50 bg-emerald-500/15 px-2.5 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-500/25 dark:text-emerald-300"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isPlaying
              ? lang === "bn"
                ? "বিরতি"
                : "Pause"
              : lang === "bn"
                ? "চালাও"
                : "Play"}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setActiveStep((p) => Math.max(0, p - 1));
            }}
            disabled={activeStep === 0}
            aria-label="Step Back"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] transition hover:border-emerald-500/60 hover:bg-[var(--surface)] disabled:cursor-not-allowed disabled:border-[var(--border)] disabled:bg-[var(--surface-alt)] disabled:text-[var(--text-muted)]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="min-w-[54px] text-center font-mono-code text-xs font-bold text-[var(--text)]">
            {activeStep}/{maxStep}
          </span>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setActiveStep((p) => Math.min(maxStep, p + 1));
            }}
            disabled={activeStep === maxStep}
            aria-label="Step Forward"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] transition hover:border-emerald-500/60 hover:bg-[var(--surface)] disabled:cursor-not-allowed disabled:border-[var(--border)] disabled:bg-[var(--surface-alt)] disabled:text-[var(--text-muted)]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] transition hover:border-emerald-500/60 hover:bg-[var(--surface)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Side-by-Side T1 vs T2 Execution Timeline */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <GitBranch className="h-4 w-4 text-blue-500" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text)]">
              {lang === "bn"
                ? "T1 বনাম T2 ইন্টারলিভিং টাইমলাইন"
                : "T1 vs T2 Interleaved Timeline"}
            </h4>
          </div>
          <span className="text-[11px] text-[var(--text-muted)]">
            {activeScenarioMeta.label[lang]}
          </span>
        </div>

        {/* Transaction Headers */}
        <div className="mb-2 grid grid-cols-2 gap-2 sm:gap-3">
          <div className="min-w-0 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-2.5">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="font-mono-code text-xs font-bold text-blue-700 dark:text-blue-300">
                T1 {state.t1TxId ? `(tx=${state.t1TxId})` : ""}
              </span>
              <span
                className={`rounded-md border px-1.5 py-0.5 font-mono-code text-[10px] font-bold ${statusBadgeClass(
                  state.t1Status
                )}`}
              >
                {state.t1Status}
              </span>
            </div>
            <div className="mt-1 min-h-[16px] break-words font-mono-code text-[11px] leading-relaxed text-[var(--text-muted)]">
              {state.t1ReadSummary ?? (lang === "bn" ? "অপেক্ষমান..." : "Waiting...")}
            </div>
          </div>

          <div className="min-w-0 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-2.5">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="font-mono-code text-xs font-bold text-violet-700 dark:text-violet-300">
                T2 {state.t2TxId ? `(tx=${state.t2TxId})` : ""}
              </span>
              <span
                className={`rounded-md border px-1.5 py-0.5 font-mono-code text-[10px] font-bold ${statusBadgeClass(
                  state.t2Status
                )}`}
              >
                {state.t2Status}
              </span>
            </div>
            <div className="mt-1 min-h-[16px] break-words font-mono-code text-[11px] leading-relaxed text-[var(--text-muted)]">
              {state.t2ReadSummary ?? (lang === "bn" ? "অপেক্ষমান..." : "Waiting...")}
            </div>
          </div>
        </div>

        {/* Step Rows */}
        <div className="space-y-1.5">
          {timeline.slice(1).map((item) => {
            const isPast = item.step < activeStep;
            const isCurrent = item.step === activeStep;
            const isT1 = item.actor === "T1";
            const isAbortedStep =
              isCurrent &&
              item.step === 6 &&
              scenario === "on_call_doctors" &&
              isolation === "ssi";

            return (
              <div
                key={item.step}
                onClick={() => {
                  setIsPlaying(false);
                  setActiveStep(item.step);
                }}
                className="grid cursor-pointer grid-cols-2 gap-2 sm:gap-3"
              >
                {/* T1 cell */}
                <div
                  className={`min-w-0 rounded-lg border px-2.5 py-2 transition ${
                    isT1
                      ? isCurrent
                        ? "border-blue-500 bg-blue-500/15 ring-2 ring-blue-500/40 shadow-sm"
                        : isPast
                          ? "border-blue-500/45 bg-[var(--surface-alt)]"
                          : "border-[var(--border)] bg-[var(--surface-alt)] hover:border-blue-500/50"
                      : "border-transparent bg-transparent"
                  }`}
                >
                  {isT1 && (
                    <div className="min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <span className="font-mono-code text-[10px] font-bold leading-snug text-blue-700 dark:text-blue-300">
                          #{item.step} · {item.shortLabel[lang]}
                        </span>
                        {isPast && <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />}
                      </div>
                      <p className="mt-1 whitespace-normal break-words font-mono-code text-[11px] leading-relaxed text-[var(--text)]">
                        {item.sql}
                      </p>
                    </div>
                  )}
                </div>

                {/* T2 cell */}
                <div
                  className={`min-w-0 rounded-lg border px-2.5 py-2 transition ${
                    !isT1
                      ? isAbortedStep
                        ? "border-rose-500 bg-rose-500/15 ring-2 ring-rose-500/40 shadow-sm"
                        : isCurrent
                          ? "border-violet-500 bg-violet-500/15 ring-2 ring-violet-500/40 shadow-sm"
                          : isPast
                            ? "border-violet-500/45 bg-[var(--surface-alt)]"
                            : "border-[var(--border)] bg-[var(--surface-alt)] hover:border-violet-500/50"
                      : "border-transparent bg-transparent"
                  }`}
                >
                  {!isT1 && (
                    <div className="min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <span
                          className={`font-mono-code text-[10px] font-bold leading-snug ${
                            isAbortedStep
                              ? "text-rose-700 dark:text-rose-300"
                              : "text-violet-700 dark:text-violet-300"
                          }`}
                        >
                          #{item.step} · {item.shortLabel[lang]}
                        </span>
                        {isAbortedStep ? (
                          <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
                        ) : isPast ? (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        ) : null}
                      </div>
                      <p className="mt-1 whitespace-normal break-words font-mono-code text-[11px] leading-relaxed text-[var(--text)]">
                        {item.sql}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* MVCC Row Version Chain Panel */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-emerald-500" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text)]">
              {lang === "bn"
                ? "MVCC রো ভার্সন চেইন (Multi-Version Tuples)"
                : "MVCC Row Version Chain (Multi-Version Tuples)"}
            </h4>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1 rounded bg-blue-500/15 px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-blue-700 dark:text-blue-300">
              <Eye className="h-3 w-3" /> T1 sees
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-violet-500/15 px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-violet-700 dark:text-violet-300">
              <Eye className="h-3 w-3" /> T2 sees
            </span>
          </div>
        </div>

        <div className="space-y-3">
          {state.rows.map((row) => (
            <div
              key={row.key}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)]/50 p-3"
            >
              <div className="mb-2 text-xs font-bold text-[var(--text)]">
                {row.label[lang]}
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {row.versions.map((ver, idx) => {
                  const t1Visible = isVersionVisibleTo(
                    ver,
                    "T1",
                    state.t1TxId,
                    isolation,
                    state.t1Status,
                    state.t2Status
                  );
                  const t2Visible = isVersionVisibleTo(
                    ver,
                    "T2",
                    state.t2TxId,
                    isolation,
                    state.t1Status,
                    state.t2Status
                  );

                  return (
                    <React.Fragment key={ver.id}>
                      {idx > 0 && (
                        <span className="font-mono-code text-sm font-bold text-[var(--text-muted)]">
                          →
                        </span>
                      )}
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`min-w-0 flex-1 rounded-lg border p-2.5 sm:min-w-[195px] sm:flex-none ${
                          ver.isAborted
                            ? "border-rose-500/50 bg-rose-500/10 line-through"
                            : ver.isCommitted
                              ? "border-[var(--border)] bg-[var(--surface)]"
                              : "border-amber-500/50 bg-amber-500/10"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-code text-xs font-extrabold text-[var(--text)]">
                            {ver.value}
                          </span>
                          <span
                            className={`rounded px-1.5 py-0.5 font-mono-code text-[10px] font-bold ${
                              ver.isAborted
                                ? "bg-rose-500/20 text-rose-700 dark:text-rose-300"
                                : ver.isCommitted
                                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                  : "bg-amber-500/20 text-amber-700 dark:text-amber-300"
                            }`}
                          >
                            {ver.isAborted
                              ? "ABORTED"
                              : ver.isCommitted
                                ? "COMMITTED"
                                : "UNCOMMITTED"}
                          </span>
                        </div>

                        <div className="mt-1.5 space-y-0.5 font-mono-code text-[10px] text-[var(--text-muted)]">
                          <div>
                            created_by:{" "}
                            <span className="font-bold text-[var(--text)]">
                              {ver.createdBy} (tx={ver.createdTxId})
                            </span>
                          </div>
                          <div>
                            deleted_by:{" "}
                            <span className="font-bold text-[var(--text)]">
                              {ver.deletedBy
                                ? `${ver.deletedBy} (tx=${ver.deletedTxId})`
                                : "null"}
                            </span>
                          </div>
                        </div>

                        {(t1Visible || t2Visible) && (
                          <div className="mt-2 flex flex-wrap gap-1">
                            {t1Visible && (
                              <span className="inline-flex items-center gap-1 rounded bg-blue-500/15 px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-blue-700 dark:text-blue-300">
                                <Eye className="h-2.5 w-2.5" /> T1 sees
                              </span>
                            )}
                            {t2Visible && (
                              <span className="inline-flex items-center gap-1 rounded bg-violet-500/15 px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-violet-700 dark:text-violet-300">
                                <Eye className="h-2.5 w-2.5" /> T2 sees
                              </span>
                            )}
                          </div>
                        )}
                      </motion.div>
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Current Step Narrative */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-3.5 text-xs leading-relaxed text-[var(--text)]">
        <span className="mr-1.5 font-mono-code font-bold text-blue-700 dark:text-blue-300">
          [{lang === "bn" ? `ধাপ ${activeStep}` : `Step ${activeStep}`}]
        </span>
        {state.explanation[lang]}
      </div>

      {/* Final Verdict Badge */}
      {state.verdict && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className={`flex items-start gap-3 rounded-xl border p-4 ${
            state.verdict.safe
              ? "border-emerald-500/50 bg-emerald-500/10"
              : "border-rose-500/50 bg-rose-500/10"
          }`}
        >
          {state.verdict.safe ? (
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
          )}
          <div>
            <div
              className={`text-sm font-extrabold ${
                state.verdict.safe
                  ? "text-emerald-700 dark:text-emerald-300"
                  : "text-rose-700 dark:text-rose-300"
              }`}
            >
              {state.verdict.title[lang]}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text)]">
              {state.verdict.detail[lang]}
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
