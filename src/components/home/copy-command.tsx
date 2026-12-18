'use client';
import { useState } from 'react';

/** A command in a dark terminal chip, with a button that copies it. */
export function CopyCommand({
  command,
  labels,
}: {
  command: string;
  labels: { copy: string; copied: string; label: string };
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-[#1f2836] bg-[#05070a] py-2 pl-4 pr-2 font-mono text-[15px] text-[#e6edf5]">
      <span className="text-[#f472b6]">$</span>
      <span>{command}</span>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? labels.copied : labels.label}
        className="ml-2 h-[34px] min-w-16 rounded-lg border border-[#1f2836] bg-[#141b26] px-2 text-xs text-[#a9b5c6] hover:text-[#e6edf5]"
      >
        {copied ? labels.copied : labels.copy}
      </button>
    </div>
  );
}
