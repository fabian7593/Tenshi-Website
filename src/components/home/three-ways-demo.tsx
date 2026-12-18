'use client';
import { useState, type ReactNode } from 'react';

/** One task, three ways: a command, a prompt with a skill, or an agent. The terminal stays dark in both themes. */
const WAYS: { id: string; label: string; lines: ReactNode }[] = [
  {
    id: 'command',
    label: 'Command',
    lines: (
      <>
        <div>
          <span className="text-[#f472b6]">$</span> npm run tenshi init
        </div>
        <div className="text-[#a9b5c6]">
          ? Pick a shortcut Basic · <span className="text-[#38bdf8]">SaaS</span> · One by one
        </div>
        <div>
          <span className="text-[#34d399]">✓</span> tenshi-config.json written, one small file per environment
        </div>
        <div>
          <span className="text-[#34d399]">✓</span> database ready · super admin created
        </div>
        <div>
          <span className="text-[#f472b6]">$</span> npm run dev
        </div>
        <div className="text-[#a9b5c6]">
          {'  '}Tenshi 2.1 ready · <span className="text-[#38bdf8]">GET /health → 200</span>
        </div>
      </>
    ),
  },
  {
    id: 'prompt',
    label: 'Prompt',
    lines: (
      <>
        <div>
          <span className="text-[#c4b5fd]">&gt; /tenshi-init</span> I sell an app to bakeries. Each bakery pays every
          month and its team signs in.
        </div>
        <div className="mt-2.5">
          <span className="text-[#38bdf8]">●</span> tenshi-saas-shape{'    '}
          <span className="text-[#a9b5c6]">→ Team: one account, many companies</span>
        </div>
        <div>
          <span className="text-[#38bdf8]">●</span> tenshi-billing-setup{' '}
          <span className="text-[#a9b5c6]">→ plans by seats, a free trial</span>
        </div>
        <div>
          <span className="text-[#38bdf8]">●</span> tenshi-payments-setup
          <span className="text-[#a9b5c6]"> → the payment sandbox</span>
        </div>
        <div className="mt-2.5 text-[#a9b5c6]">
          It writes the config and the plans file, and asks before anything costs money.
        </div>
      </>
    ),
  },
  {
    id: 'agent',
    label: 'Agent',
    lines: (
      <>
        <div className="text-[#a9b5c6]">tenshi-advisor · arrives with phase 3</div>
        <div className="mt-1.5">
          Plan for <span className="text-[#f472b6]">&quot;bakery SaaS&quot;</span>
        </div>
        <div>
          1 Shape of the SaaS{'   '}tenshi-saas-shape{'     '}
          <span className="text-[#34d399]">done</span>
        </div>
        <div>
          2 Plans and prices{'    '}tenshi-billing-setup{'  '}
          <span className="text-[#34d399]">done</span>
        </div>
        <div>
          3 Payments, sandbox{'   '}tenshi-payments-setup <span className="text-[#38bdf8]">running</span>
        </div>
        <div>
          4 Check everything{'    '}tenshi-verify{'         '}
          <span className="text-[#a9b5c6]">next</span>
        </div>
        <div className="mt-1.5 text-[#a9b5c6]">It never asks for a password or an API key: you write those in .env.</div>
      </>
    ),
  },
];

export function ThreeWaysDemo() {
  const [active, setActive] = useState(WAYS[0]!.id);
  const way = WAYS.find((w) => w.id === active) ?? WAYS[0]!;
  return (
    <div className="overflow-hidden rounded-2xl border border-[#1f2836] bg-[#05070a] shadow-[0_24px_80px_-30px_var(--tenshi-halo)]">
      <div
        role="tablist"
        aria-label="How to run it"
        className="flex flex-wrap items-center gap-1.5 border-b border-[#1f2836] bg-[#0d1117] p-2.5"
      >
        {WAYS.map((w) => {
          const selected = w.id === active;
          return (
            <button
              key={w.id}
              type="button"
              role="tab"
              id={`way-${w.id}`}
              aria-selected={selected}
              aria-controls="way-panel"
              onClick={() => setActive(w.id)}
              className={`rounded-lg border px-4 py-2 text-sm font-semibold ${
                selected ? 'border-[#38bdf8] bg-[#141b26] text-[#38bdf8]' : 'border-[#1f2836] text-[#a9b5c6] hover:text-[#e6edf5]'
              }`}
            >
              {w.label}
            </button>
          );
        })}
        <span className="ml-auto pr-2 font-mono text-xs text-[#a9b5c6]">Set up a SaaS with plans</span>
      </div>
      <div
        id="way-panel"
        role="tabpanel"
        aria-labelledby={`way-${way.id}`}
        className="min-h-[260px] overflow-x-auto whitespace-pre-wrap px-7 py-6 font-mono text-[14.5px] leading-[1.9] text-[#e6edf5]"
      >
        {way.lines}
      </div>
    </div>
  );
}
