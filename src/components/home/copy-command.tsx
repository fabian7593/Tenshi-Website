'use client';
import { useState } from 'react';

type Labels = { copy: string; copied: string; label: string };

/** A command in a dark terminal chip, with a button that copies it. A long one moves sideways inside its chip. */
export function CopyCommand({ command, labels, prompt = '$' }: { command: string; labels: Labels; prompt?: string }) {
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
    <div className="flex w-full items-center gap-2.5 rounded-xl border border-[#1f2836] bg-[#05070a] py-2 pl-4 pr-2 text-left font-mono text-[13px] text-[#e6edf5] sm:text-[15px]">
      <span className="text-[#f472b6]">{prompt}</span>
      <span className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap">{command}</span>
      <button
        type="button"
        onClick={copy}
        aria-label={`${copied ? labels.copied : labels.label}: ${command}`}
        className="h-[34px] min-w-16 flex-none rounded-lg border border-[#1f2836] bg-[#141b26] px-2 text-xs text-[#a9b5c6] hover:text-[#e6edf5]"
      >
        {copied ? labels.copied : labels.copy}
      </button>
    </div>
  );
}

/** The two lines that install the plugin in Claude Code. Each one is copied alone: Claude Code runs one at a time. */
export function PluginCommands({ title, labels }: { title: string; labels: Labels }) {
  return (
    <div className="flex w-full max-w-[600px] flex-col gap-2">
      <span className="text-[13px] font-semibold text-fd-muted-foreground">{title}</span>
      <CopyCommand prompt=">" command="/plugin marketplace add fabian7593/Tenshi-Backend" labels={labels} />
      <CopyCommand prompt=">" command="/plugin install tenshi@tenshi" labels={labels} />
    </div>
  );
}
