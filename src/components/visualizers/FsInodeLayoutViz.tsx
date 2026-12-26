"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  FilePlus2,
  HardDrive,
  Link2,
  ExternalLink,
  Trash2,
  RotateCcw,
  FolderOpen,
  FileText,
  AlertTriangle,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { RichText } from "@/components/RichText";

type InodeType = "dir" | "reg" | "sym";

interface DirEntry {
  name: string;
  inum: number;
}

interface VsfsInode {
  inum: number;
  type: InodeType;
  sizeKb: number;
  nlink: number;
  ptrs: number[];
}

interface DataBlock {
  bnum: number;
  kind: "free" | "dir" | "file" | "sym";
  label: string;
  ownerInum: number | null;
  targetName?: string;
}

const INODE_COUNT = 8;
const BLOCK_COUNT = 12;
const MAX_DIRECT_PTRS = 3;
const FILE_NAMES = ["app.c", "notes.txt", "log.dat", "cfg.ini", "img.bin", "out.o"];

interface DiskState {
  inodes: (VsfsInode | null)[];
  blocks: DataBlock[];
  entries: DirEntry[];
  fileSeq: number;
  linkSeq: number;
  symSeq: number;
}

function createInitialDisk(): DiskState {
  const inodes: (VsfsInode | null)[] = Array.from({ length: INODE_COUNT }, () => null);
  inodes[0] = { inum: 0, type: "dir", sizeKb: 4, nlink: 2, ptrs: [0] };
  inodes[1] = { inum: 1, type: "reg", sizeKb: 4, nlink: 1, ptrs: [1] };

  const blocks: DataBlock[] = Array.from({ length: BLOCK_COUNT }, (_, bnum) => ({
    bnum,
    kind: "free",
    label: "free",
    ownerInum: null,
  }));
  blocks[0] = { bnum: 0, kind: "dir", label: "/ dir entries", ownerInum: 0 };
  blocks[1] = { bnum: 1, kind: "file", label: "hello.txt #1", ownerInum: 1 };

  const entries: DirEntry[] = [
    { name: ".", inum: 0 },
    { name: "hello.txt", inum: 1 },
  ];

  return { inodes, blocks, entries, fileSeq: 0, linkSeq: 1, symSeq: 1 };
}

export function FsInodeLayoutViz() {
  const { lang } = useApp();
  const [disk, setDisk] = useState<DiskState>(createInitialDisk);
  const [selectedInum, setSelectedInum] = useState<number>(1);
  const [selectedEntryName, setSelectedEntryName] = useState<string | null>("hello.txt");
  const [log, setLog] = useState<{ bn: string; en: string }>({
    bn: "Mini-VSFS রেডি! **`hello.txt`** (`inum 1`) সিলেক্ট করা আছে—**`Write +1 Block`**, **`Hard Link`**, **`Symlink`**, অথবা **`Unlink`** চেপে দেখো bitmap ও `nlink` কীভাবে সাথে সাথে বদলায়!",
    en: "Mini-VSFS ready! **`hello.txt`** (`inum 1`) is selected—try **`Write +1 Block`**, **`Hard Link`**, **`Symlink`**, or **`Unlink`** to watch bitmaps and `nlink` update live!",
  });

  const selectedInode = disk.inodes[selectedInum] ?? null;

  const entryNamesForSelectedInode = useMemo(
    () => disk.entries.filter((e) => e.inum === selectedInum && e.name !== "."),
    [disk.entries, selectedInum]
  );

  const activeEntry = useMemo(() => {
    if (selectedEntryName) {
      const exact = disk.entries.find(
        (e) => e.name === selectedEntryName && e.name !== "."
      );
      if (exact) return exact;
    }
    return entryNamesForSelectedInode[0] ?? null;
  }, [disk.entries, entryNamesForSelectedInode, selectedEntryName]);

  const linkedBlockSet = useMemo(
    () => new Set<number>(selectedInode?.ptrs ?? []),
    [selectedInode]
  );

  const isSymlinkDangling = (inode: VsfsInode | null): { dangling: boolean; target: string | null } => {
    if (!inode || inode.type !== "sym" || inode.ptrs.length === 0) {
      return { dangling: false, target: null };
    }
    const blk = disk.blocks[inode.ptrs[0]];
    const target = blk?.targetName ?? null;
    if (!target) return { dangling: false, target: null };
    return {
      dangling: !disk.entries.some((e) => e.name === target),
      target,
    };
  };

  const findFreeInode = () => disk.inodes.findIndex((i) => i === null);
  const findFreeBlock = () => disk.blocks.findIndex((b) => b.kind === "free");

  const handleCreateFile = () => {
    const freeInum = findFreeInode();
    const freeBlk = findFreeBlock();
    if (freeInum === -1 || freeBlk === -1) {
      setLog({
        bn: "ডিস্ক পূর্ণ! নতুন ফাইল তৈরি করতে কোনো ফ্রি inode বা data block নেই। আগে **`Unlink`** করে জায়গা খালি করো।",
        en: "Disk full! No free inode or data block left. Use **`Unlink`** to reclaim space first.",
      });
      return;
    }

    let name = FILE_NAMES[disk.fileSeq % FILE_NAMES.length];
    if (disk.entries.some((e) => e.name === name)) {
      name = `f${freeInum}_${disk.fileSeq}.txt`;
    }

    const newInodes = [...disk.inodes];
    newInodes[freeInum] = {
      inum: freeInum,
      type: "reg",
      sizeKb: 4,
      nlink: 1,
      ptrs: [freeBlk],
    };
    const newBlocks = [...disk.blocks];
    newBlocks[freeBlk] = {
      bnum: freeBlk,
      kind: "file",
      label: `${name} #1`,
      ownerInum: freeInum,
    };

    setDisk({
      ...disk,
      inodes: newInodes,
      blocks: newBlocks,
      entries: [...disk.entries, { name, inum: freeInum }],
      fileSeq: disk.fileSeq + 1,
    });
    setSelectedInum(freeInum);
    setSelectedEntryName(name);
    setLog({
      bn: `ফাইল **\`${name}\`** তৈরি হলো! **Inode Bitmap[\`${freeInum}\`]=1**, **Data Bitmap[\`${freeBlk}\`]=1**, এবং ডিরেক্টরি ব্লক \`0\`-তে \`${name} → ${freeInum}\` এন্ট্রি যোগ হলো।`,
      en: `Created **\`${name}\`**! Flipped **Inode Bitmap[\`${freeInum}\`]=1**, **Data Bitmap[\`${freeBlk}\`]=1**, and added \`${name} → ${freeInum}\` to root directory block \`0\`.`,
    });
  };

  const handleWriteBlock = () => {
    if (!selectedInode || selectedInode.type !== "reg") {
      setLog({
        bn: "আগে একটি **regular file (`reg`)** ইনোড সিলেক্ট করো যাতে `+1 Block` লেখা যায়।",
        en: "Select a **regular file (`reg`)** inode first to append a data block.",
      });
      return;
    }
    if (selectedInode.ptrs.length >= MAX_DIRECT_PTRS) {
      setLog({
        bn: `Inode \`#${selectedInode.inum}\`-এর ৩টি direct pointer সব পূর্ণ (এই Mini-VSFS-এ indirect pointer নেই)!`,
        en: `Inode \`#${selectedInode.inum}\` already filled all 3 direct pointers (no indirect block in this Mini-VSFS).`,
      });
      return;
    }
    const freeBlk = findFreeBlock();
    if (freeBlk === -1) {
      setLog({
        bn: "কোনো ফ্রি Data Block নেই! Data Bitmap সম্পূর্ণ পূর্ণ (`12/12`)।",
        en: "No free Data Block available! Data Bitmap is full (`12/12`).",
      });
      return;
    }

    const chunkNum = selectedInode.ptrs.length + 1;
    const entryName = activeEntry?.name ?? `inum${selectedInode.inum}`;
    const newInodes = [...disk.inodes];
    newInodes[selectedInode.inum] = {
      ...selectedInode,
      sizeKb: selectedInode.sizeKb + 4,
      ptrs: [...selectedInode.ptrs, freeBlk],
    };
    const newBlocks = [...disk.blocks];
    newBlocks[freeBlk] = {
      bnum: freeBlk,
      kind: "file",
      label: `${entryName} #${chunkNum}`,
      ownerInum: selectedInode.inum,
    };

    setDisk({ ...disk, inodes: newInodes, blocks: newBlocks });
    setLog({
      bn: `\`Write +1 Block\`: Inode \`#${selectedInode.inum}\`-এর \`ptrs[]\`-এ নতুন **Block \`${freeBlk}\`** যুক্ত হলো! **Data Bitmap[\`${freeBlk}\`]=1** এবং \`size = ${selectedInode.sizeKb + 4}KB\`।`,
      en: `\`Write +1 Block\`: Appended **Block \`${freeBlk}\`** to Inode \`#${selectedInode.inum}\`'s \`ptrs[]\`. **Data Bitmap[\`${freeBlk}\`]=1**, \`size = ${selectedInode.sizeKb + 4}KB\`.`,
    });
  };

  const handleHardLink = () => {
    if (!selectedInode || selectedInode.type !== "reg") {
      setLog({
        bn: "Hard Link কেবল **regular file (`reg`)** ইনোডে তৈরি করা যায়।",
        en: "Hard links can only be created for **regular file (`reg`)** inodes.",
      });
      return;
    }
    const baseName = activeEntry?.name ?? `file${selectedInode.inum}`;
    const linkName = `hl${disk.linkSeq}_${baseName}`.slice(0, 14);
    const newInodes = [...disk.inodes];
    newInodes[selectedInode.inum] = {
      ...selectedInode,
      nlink: selectedInode.nlink + 1,
    };

    setDisk({
      ...disk,
      inodes: newInodes,
      entries: [...disk.entries, { name: linkName, inum: selectedInode.inum }],
      linkSeq: disk.linkSeq + 1,
    });
    setSelectedEntryName(linkName);
    setLog({
      bn: `**Hard Link \`${linkName}\` → Inode \`#${selectedInode.inum}\`!** লক্ষ্য করো: **কোনো নতুন inode বা data block বরাদ্দ হয়নি**—কেবল \`nlink\` বেড়ে **\`${selectedInode.nlink + 1}\`** হয়েছে!`,
      en: `**Hard Link \`${linkName}\` → Inode \`#${selectedInode.inum}\`!** Notice: **zero new inodes or data blocks allocated**—only \`nlink\` rose to **\`${selectedInode.nlink + 1}\`**!`,
    });
  };

  const handleSymlink = () => {
    if (!selectedInode || selectedInode.type !== "reg" || !activeEntry) {
      setLog({
        bn: "Symlink তৈরি করতে একটি **regular file** ও তার নাম সিলেক্ট করো।",
        en: "Select a **regular file** entry first to create a symlink pointing to its path.",
      });
      return;
    }
    const freeInum = findFreeInode();
    const freeBlk = findFreeBlock();
    if (freeInum === -1 || freeBlk === -1) {
      setLog({
        bn: "Symlink একটি **নতুন inode ও data block** চায় (path স্ট্রিং রাখার জন্য), কিন্তু ডিস্ক পূর্ণ!",
        en: "A symlink needs a **new inode and data block** to store the target path, and the disk is full!",
      });
      return;
    }
    const targetName = activeEntry.name;
    const symName = `sym${disk.symSeq}`;
    const newInodes = [...disk.inodes];
    newInodes[freeInum] = {
      inum: freeInum,
      type: "sym",
      sizeKb: 4,
      nlink: 1,
      ptrs: [freeBlk],
    };
    const newBlocks = [...disk.blocks];
    newBlocks[freeBlk] = {
      bnum: freeBlk,
      kind: "sym",
      label: `→ /${targetName}`,
      ownerInum: freeInum,
      targetName,
    };

    setDisk({
      ...disk,
      inodes: newInodes,
      blocks: newBlocks,
      entries: [...disk.entries, { name: symName, inum: freeInum }],
      symSeq: disk.symSeq + 1,
    });
    setSelectedInum(freeInum);
    setSelectedEntryName(symName);
    setLog({
      bn: `**Symlink \`${symName}\`** তৈরি হলো (নতুন **Inode \`#${freeInum}\`**, **Block \`${freeBlk}\`**)! এটি সরাসরি inode নয়, বরং পাথনাম **\`"/${targetName}"\`** স্টোর করেছে (target-এর \`nlink\` বদলায়নি!)।`,
      en: `Created **Symlink \`${symName}\`** (new **Inode \`#${freeInum}\`**, **Block \`${freeBlk}\`**)! It stores the path string **\`"/${targetName}"\`** (target \`nlink\` stayed unchanged!).`,
    });
  };

  const handleUnlink = () => {
    if (!activeEntry) {
      setLog({
        bn: "রুট ডিরেক্টরি (`.`) বাদে কোনো ফাইল বা লিংক এন্ট্রি সিলেক্ট করো।",
        en: "Select a file or link entry (other than root `.`) to unlink.",
      });
      return;
    }
    const targetInode = disk.inodes[activeEntry.inum];
    if (!targetInode || targetInode.type === "dir") return;

    const newEntries = disk.entries.filter((e) => e.name !== activeEntry.name);
    const newInodes = [...disk.inodes];
    const newBlocks = [...disk.blocks];
    const nextNlink = targetInode.nlink - 1;

    if (nextNlink > 0) {
      newInodes[targetInode.inum] = { ...targetInode, nlink: nextNlink };
      const newlyDangling = newInodes
        .filter((ino): ino is VsfsInode => ino !== null && ino.type === "sym")
        .filter((ino) => {
          const blk = newBlocks[ino.ptrs[0]];
          return blk?.targetName === activeEntry.name;
        });

      setDisk({ ...disk, inodes: newInodes, entries: newEntries });
      setSelectedEntryName(newEntries.find((e) => e.inum === targetInode.inum)?.name ?? null);
      const dangleBn =
        newlyDangling.length > 0
          ? ` **সতর্কতা:** পাথনাম মুছে যাওয়ায় ${newlyDangling.map((s) => `Inode #${s.inum}`).join(", ")} symlink এখন **DANGLING**!`
          : "";
      const dangleEn =
        newlyDangling.length > 0
          ? ` **Warning:** Since that pathname is gone, symlink ${newlyDangling.map((s) => `Inode #${s.inum}`).join(", ")} is now **DANGLING**!`
          : "";
      setLog({
        bn: `\`unlink("${activeEntry.name}")\`! নামটি মুছে গেছে, কিন্তু **\`nlink = ${nextNlink} > 0\`** থাকায় **Inode \`#${targetInode.inum}\` ও Data Blocks এখনো টিকে আছে!**${dangleBn}`,
        en: `\`unlink("${activeEntry.name}")\`! Removed directory entry, but since **\`nlink = ${nextNlink} > 0\`**, **Inode \`#${targetInode.inum}\` and its data blocks STAY ALIVE!**${dangleEn}`,
      });
    } else {
      const freedBlocks = [...targetInode.ptrs];
      newInodes[targetInode.inum] = null;
      for (const b of freedBlocks) {
        newBlocks[b] = { bnum: b, kind: "free", label: "free", ownerInum: null };
      }

      const newlyDangling = newInodes
        .filter((ino): ino is VsfsInode => ino !== null && ino.type === "sym")
        .filter((ino) => {
          const blk = newBlocks[ino.ptrs[0]];
          return blk?.targetName === activeEntry.name;
        });

      setDisk({ ...disk, inodes: newInodes, blocks: newBlocks, entries: newEntries });
      const fallbackEntry = newEntries.find((e) => e.name !== ".");
      setSelectedInum(fallbackEntry ? fallbackEntry.inum : 0);
      setSelectedEntryName(fallbackEntry ? fallbackEntry.name : null);

      const dangleMsgBn =
        newlyDangling.length > 0
          ? ` **সতর্কতা:** ${newlyDangling.map((s) => `Inode #${s.inum}`).join(", ")} symlink এখন **DANGLING** (ভাঙা লিংক)!`
          : "";
      const dangleMsgEn =
        newlyDangling.length > 0
          ? ` **Warning:** ${newlyDangling.map((s) => `Inode #${s.inum}`).join(", ")} symlink is now **DANGLING**!`
          : "";

      setLog({
        bn: `\`unlink("${activeEntry.name}")\` → **\`nlink == 0\`**! তাই **Inode \`#${targetInode.inum}\`** ও এর Data Block(s) \`[${freedBlocks.join(", ")}]\` মুক্ত হলো (Bitmap → \`0\`)।${dangleMsgBn}`,
        en: `\`unlink("${activeEntry.name}")\` → **\`nlink == 0\`**! Freed **Inode \`#${targetInode.inum}\`** and Data Block(s) \`[${freedBlocks.join(", ")}]\` (bitmaps → \`0\`).${dangleMsgEn}`,
      });
    }
  };

  const resetDisk = () => {
    setDisk(createInitialDisk());
    setSelectedInum(1);
    setSelectedEntryName("hello.txt");
    setLog({
      bn: "Mini-VSFS রিসেট হয়েছে। `hello.txt` (`inum 1`) সিলেক্ট করা আছে।",
      en: "Mini-VSFS reset. `hello.txt` (`inum 1`) is selected.",
    });
  };

  const usedInodeCount = disk.inodes.filter((i) => i !== null).length;
  const usedBlockCount = disk.blocks.filter((b) => b.kind !== "free").length;
  const canModifyReg = selectedInode !== null && selectedInode.type === "reg";

  return (
    <div className="space-y-4">
      {/* Control Bar */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
        <button
          type="button"
          onClick={handleCreateFile}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-blue-500/50 bg-blue-500/15 px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-500/25 dark:text-blue-300"
        >
          <FilePlus2 className="h-3.5 w-3.5" />
          Create File
        </button>

        <button
          type="button"
          disabled={!canModifyReg}
          onClick={handleWriteBlock}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
            canModifyReg
              ? "cursor-pointer border-emerald-500/50 bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25 dark:text-emerald-300"
              : "cursor-not-allowed border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] opacity-45"
          }`}
        >
          <HardDrive className="h-3.5 w-3.5" />
          Write +1 Block
        </button>

        <button
          type="button"
          disabled={!canModifyReg}
          onClick={handleHardLink}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
            canModifyReg
              ? "cursor-pointer border-violet-500/50 bg-violet-500/15 text-violet-700 hover:bg-violet-500/25 dark:text-violet-300"
              : "cursor-not-allowed border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] opacity-45"
          }`}
        >
          <Link2 className="h-3.5 w-3.5" />
          Hard Link
        </button>

        <button
          type="button"
          disabled={!canModifyReg || !activeEntry}
          onClick={handleSymlink}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
            canModifyReg && activeEntry
              ? "cursor-pointer border-amber-500/50 bg-amber-500/15 text-amber-800 hover:bg-amber-500/25 dark:text-amber-300"
              : "cursor-not-allowed border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] opacity-45"
          }`}
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Symlink
        </button>

        <button
          type="button"
          disabled={!activeEntry}
          onClick={handleUnlink}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
            activeEntry
              ? "cursor-pointer border-rose-500/50 bg-rose-500/15 text-rose-700 hover:bg-rose-500/25 dark:text-rose-300"
              : "cursor-not-allowed border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] opacity-45"
          }`}
        >
          <Trash2 className="h-3.5 w-3.5" />
          Unlink{activeEntry ? ` (${activeEntry.name})` : ""}
        </button>

        <button
          type="button"
          onClick={resetDisk}
          className="ml-auto inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text)]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {/* Superblock + Bitmaps Row */}
      <div className="grid gap-3 md:grid-cols-3">
        {/* Superblock */}
        <div className="rounded-xl border border-slate-500/40 bg-slate-500/10 p-3 font-mono-code text-[11px]">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            S: Superblock
          </div>
          <div className="mt-1.5 space-y-0.5 text-[var(--text)]">
            <div>magic: <span className="font-bold">0x56534653</span> (VSFS)</div>
            <div>inodes: <span className="font-bold">{usedInodeCount}/{INODE_COUNT}</span> · blocks: <span className="font-bold">{usedBlockCount}/{BLOCK_COUNT}</span></div>
            <div className="text-[10px] text-[var(--text-muted)]">block_size: 4KB</div>
          </div>
        </div>

        {/* Inode Bitmap */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
          <div className="mb-1.5 flex items-center justify-between font-mono-code text-[10px] font-bold uppercase text-[var(--text-muted)]">
            <span>i: Inode Bitmap (8)</span>
            <span>{usedInodeCount}/8</span>
          </div>
          <div className="grid grid-cols-8 gap-1 font-mono-code text-xs">
            {disk.inodes.map((ino, idx) => {
              const used = ino !== null;
              const isSel = idx === selectedInum;
              return (
                <button
                  key={`ib-${idx}`}
                  type="button"
                  disabled={!used}
                  onClick={() => {
                    if (!used) return;
                    setSelectedInum(idx);
                    const first = disk.entries.find((e) => e.inum === idx && e.name !== ".");
                    setSelectedEntryName(first?.name ?? null);
                  }}
                  className={`flex flex-col items-center rounded border py-1 font-bold transition ${
                    used
                      ? isSel
                        ? "cursor-pointer border-emerald-500 bg-emerald-500/25 text-emerald-800 dark:text-emerald-200 ring-1 ring-emerald-500"
                        : "cursor-pointer border-blue-500/40 bg-blue-500/15 text-blue-700 dark:text-blue-300"
                      : "cursor-default border-[var(--border)] bg-[var(--surface-alt)]/50 text-[var(--text-muted)] opacity-55"
                  }`}
                >
                  <span className="text-[8px] opacity-70">{idx}</span>
                  <span>{used ? "1" : "0"}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Data Bitmap */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
          <div className="mb-1.5 flex items-center justify-between font-mono-code text-[10px] font-bold uppercase text-[var(--text-muted)]">
            <span>d: Data Bitmap (12)</span>
            <span>{usedBlockCount}/12</span>
          </div>
          <div className="grid grid-cols-6 gap-1 font-mono-code text-[11px]">
            {disk.blocks.map((blk) => {
              const used = blk.kind !== "free";
              const isHighlighted = linkedBlockSet.has(blk.bnum);
              return (
                <button
                  key={`db-${blk.bnum}`}
                  type="button"
                  disabled={!used || blk.ownerInum === null}
                  onClick={() => {
                    if (blk.ownerInum === null) return;
                    setSelectedInum(blk.ownerInum);
                    const first = disk.entries.find(
                      (e) => e.inum === blk.ownerInum && e.name !== "."
                    );
                    setSelectedEntryName(first?.name ?? null);
                  }}
                  className={`flex items-center justify-between rounded border px-1.5 py-0.5 font-bold transition ${
                    used
                      ? isHighlighted
                        ? "cursor-pointer border-emerald-500 bg-emerald-500/25 text-emerald-800 dark:text-emerald-200 ring-1 ring-emerald-500"
                        : "cursor-pointer border-violet-500/40 bg-violet-500/15 text-violet-700 dark:text-violet-300"
                      : "cursor-default border-[var(--border)] bg-[var(--surface-alt)]/50 text-[var(--text-muted)] opacity-55"
                  }`}
                >
                  <span className="text-[8px] opacity-70">{blk.bnum}</span>
                  <span>{used ? "1" : "0"}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Inode Table + Data Blocks */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Inode Table */}
        <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
          <div className="border-b border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {lang === "bn" ? "Inode টেবিল (ক্লিক করে দেখো)" : "Inode Table (Click to inspect)"}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono-code text-[11px]">
              <thead>
                <tr className="border-b border-[var(--border)] text-[10px] text-[var(--text-muted)]">
                  <th className="px-2.5 py-2">inum</th>
                  <th className="px-2 py-2">type</th>
                  <th className="px-2 py-2 text-right">size</th>
                  <th className="px-2 py-2 text-right">nlink</th>
                  <th className="px-2.5 py-2">direct ptrs[]</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]/60">
                {disk.inodes.map((ino, idx) => {
                  if (!ino) {
                    return (
                      <tr key={`i-${idx}`} className="text-[var(--text-muted)] opacity-45">
                        <td className="px-2.5 py-1.5">{idx}</td>
                        <td colSpan={4} className="px-2 py-1.5 text-[10px]">
                          (free slot)
                        </td>
                      </tr>
                    );
                  }
                  const symInfo = isSymlinkDangling(ino);
                  const isSel = ino.inum === selectedInum;
                  return (
                    <tr
                      key={`i-${ino.inum}`}
                      onClick={() => {
                        setSelectedInum(ino.inum);
                        const first = disk.entries.find(
                          (e) => e.inum === ino.inum && e.name !== "."
                        );
                        setSelectedEntryName(first?.name ?? null);
                      }}
                      className={`cursor-pointer transition ${
                        isSel ? "bg-emerald-500/12" : "hover:bg-[var(--surface-alt)]/60"
                      }`}
                    >
                      <td className="px-2.5 py-1.5 font-bold">#{ino.inum}</td>
                      <td className="px-2 py-1.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                            ino.type === "dir"
                              ? "bg-blue-500/15 text-blue-700 dark:text-blue-300"
                              : ino.type === "sym"
                                ? symInfo.dangling
                                  ? "bg-rose-500/20 text-rose-700 dark:text-rose-300"
                                  : "bg-amber-500/20 text-amber-800 dark:text-amber-300"
                                : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          }`}
                        >
                          {ino.type === "dir" ? (
                            <FolderOpen className="h-2.5 w-2.5" />
                          ) : ino.type === "sym" ? (
                            <ExternalLink className="h-2.5 w-2.5" />
                          ) : (
                            <FileText className="h-2.5 w-2.5" />
                          )}
                          {ino.type}
                          {symInfo.dangling && " !"}
                        </span>
                      </td>
                      <td className="px-2 py-1.5 text-right">{ino.sizeKb}KB</td>
                      <td
                        className={`px-2 py-1.5 text-right font-bold ${
                          ino.nlink > 1 ? "text-violet-600 dark:text-violet-400" : ""
                        }`}
                      >
                        {ino.nlink}
                      </td>
                      <td className="px-2.5 py-1.5 text-[var(--text-muted)]">
                        [{ino.ptrs.join(", ")}]
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Data Blocks Grid + Root Dir Entries */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3">
          <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            <span>{lang === "bn" ? "Data Blocks (0..11)" : "Data Blocks (0..11)"}</span>
            <span className="font-mono-code text-[10px]">
              {selectedInode ? `Inode #${selectedInode.inum} highlighted` : ""}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {disk.blocks.map((blk) => {
              const isLinked = linkedBlockSet.has(blk.bnum);
              const ownerInode = blk.ownerInum !== null ? disk.inodes[blk.ownerInum] : null;
              const isDangling = blk.kind === "sym" && isSymlinkDangling(ownerInode).dangling;

              return (
                <motion.button
                  key={`blk-${blk.bnum}`}
                  type="button"
                  layout
                  disabled={blk.kind === "free"}
                  onClick={() => {
                    if (blk.ownerInum === null) return;
                    setSelectedInum(blk.ownerInum);
                    const first = disk.entries.find(
                      (e) => e.inum === blk.ownerInum && e.name !== "."
                    );
                    setSelectedEntryName(first?.name ?? null);
                  }}
                  className={`rounded-xl border-2 p-2 text-left font-mono-code text-[10px] transition ${
                    blk.kind === "free"
                      ? "cursor-default border-dashed border-[var(--border)] bg-[var(--surface-alt)]/35 text-[var(--text-muted)] opacity-55"
                      : isLinked
                        ? "cursor-pointer border-emerald-500 bg-emerald-500/15 shadow-sm"
                        : isDangling
                          ? "cursor-pointer border-rose-500/60 bg-rose-500/10"
                          : blk.kind === "dir"
                            ? "cursor-pointer border-blue-500/40 bg-blue-500/10"
                            : blk.kind === "sym"
                              ? "cursor-pointer border-amber-500/40 bg-amber-500/10"
                              : "cursor-pointer border-[var(--border)] bg-[var(--surface-alt)]/60"
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span>B{blk.bnum}</span>
                    {blk.ownerInum !== null && (
                      <span className="text-[9px] opacity-75">i#{blk.ownerInum}</span>
                    )}
                  </div>
                  <div className="mt-1 truncate text-[10px] font-semibold text-[var(--text)]">
                    {blk.label}
                  </div>
                  {isDangling && (
                    <div className="mt-1 inline-flex items-center gap-0.5 rounded bg-rose-500/20 px-1 py-0.5 text-[9px] font-bold text-rose-700 dark:text-rose-300">
                      <AlertTriangle className="h-2.5 w-2.5" />
                      DANGLING
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Interactive Directory Entries for `/` */}
          <div className="mt-3 border-t border-[var(--border)] pt-3">
            <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {lang === "bn"
                ? "রুট ডিরেক্টরি এন্ট্রি (Block B0: [name → inum])"
                : "Root Directory Entries (Block B0: [name → inum])"}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {disk.entries.map((entry) => {
                const isRootDot = entry.name === ".";
                const isSelected = activeEntry?.name === entry.name;
                const targetInode = disk.inodes[entry.inum];
                const dangling = isSymlinkDangling(targetInode).dangling;

                return (
                  <button
                    key={entry.name}
                    type="button"
                    onClick={() => {
                      setSelectedInum(entry.inum);
                      setSelectedEntryName(isRootDot ? null : entry.name);
                    }}
                    className={`cursor-pointer rounded-lg border px-2 py-1 font-mono-code text-[11px] font-bold transition ${
                      isSelected
                        ? "border-emerald-500 bg-emerald-500/20 text-emerald-800 dark:text-emerald-200"
                        : dangling
                          ? "border-rose-500/50 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                          : entry.inum === selectedInum
                            ? "border-violet-500/50 bg-violet-500/15 text-violet-700 dark:text-violet-300"
                            : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)]"
                    }`}
                  >
                    {entry.name} → #{entry.inum}
                    {dangling && " (broken)"}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Live Explanation */}
      <p className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs leading-relaxed sm:text-sm">
        <RichText text={log[lang]} />
      </p>
    </div>
  );
}
