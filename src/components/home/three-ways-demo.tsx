'use client';
import { useState, type ReactNode } from 'react';
import type { Lang } from '@/lib/i18n';

type Way = { id: string; label: string; lines: ReactNode };

/**
 * One task, three ways: a command, a prompt with a skill, or an agent. The terminal stays dark in both themes. What
 * the command prints stays in English (it is what the CLI prints); what a person writes or reads is translated.
 */
function ways(lang: Lang): { title: string; label: string; items: Way[] } {
  const es = lang === 'es';
  const command: Way = {
    id: 'command',
    label: es ? 'Comando' : 'Command',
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
          {'  '}Tenshi 2.4 ready · <span className="text-[#38bdf8]">GET /health → 200</span>
        </div>
      </>
    ),
  };
  const prompt: Way = {
    id: 'prompt',
    label: 'Prompt',
    lines: (
      <>
        <div>
          <span className="text-[#c4b5fd]">&gt; /tenshi-init</span>{' '}
          {es
            ? 'Vendo una app a panaderías. Cada panadería paga cada mes y su equipo inicia sesión.'
            : 'I sell an app to bakeries. Each bakery pays every month and its team signs in.'}
        </div>
        <div className="mt-2.5">
          <span className="text-[#38bdf8]">●</span> tenshi-saas-shape{'    '}
          <span className="text-[#a9b5c6]">
            {es ? '→ Equipo: una cuenta, varias empresas' : '→ Team: one account, many companies'}
          </span>
        </div>
        <div>
          <span className="text-[#38bdf8]">●</span> tenshi-billing-setup{' '}
          <span className="text-[#a9b5c6]">
            {es ? '→ planes por asientos, una prueba gratis' : '→ plans by seats, a free trial'}
          </span>
        </div>
        <div>
          <span className="text-[#38bdf8]">●</span> tenshi-payments-setup
          <span className="text-[#a9b5c6]">{es ? ' → el sandbox de pagos' : ' → the payment sandbox'}</span>
        </div>
        <div className="mt-2.5 text-[#a9b5c6]">
          {es
            ? 'Escribe la configuración y el archivo de planes, y pregunta antes de todo lo que cueste dinero.'
            : 'It writes the config and the plans file, and asks before anything costs money.'}
        </div>
      </>
    ),
  };
  const agent: Way = {
    id: 'agent',
    label: es ? 'Agente' : 'Agent',
    lines: (
      <>
        <div className="text-[#a9b5c6]">tenshi-advisor · {es ? 'una skill de Claude Code' : 'a Claude Code skill'}</div>
        <div className="mt-1.5">
          {es ? 'Plan para ' : 'Plan for '}
          <span className="text-[#f472b6]">{es ? '«SaaS de panaderías»' : '"bakery SaaS"'}</span>
        </div>
        <div>
          1 {es ? 'Forma del SaaS     ' : 'Shape of the SaaS  '} tenshi-saas-shape{'     '}
          <span className="text-[#34d399]">{es ? 'hecho' : 'done'}</span>
        </div>
        <div>
          2 {es ? 'Planes y precios   ' : 'Plans and prices   '} tenshi-billing-setup{'  '}
          <span className="text-[#34d399]">{es ? 'hecho' : 'done'}</span>
        </div>
        <div>
          3 {es ? 'Pagos, sandbox     ' : 'Payments, sandbox  '} tenshi-payments-setup{' '}
          <span className="text-[#38bdf8]">{es ? 'corriendo' : 'running'}</span>
        </div>
        <div>
          4 {es ? 'Revisar todo       ' : 'Check everything   '} tenshi-verify{'         '}
          <span className="text-[#a9b5c6]">{es ? 'sigue' : 'next'}</span>
        </div>
        <div className="mt-1.5 text-[#a9b5c6]">
          {es
            ? 'Nunca te pide una contraseña ni una API key: esas las escribes tú en .env.'
            : 'It never asks for a password or an API key: you write those in .env.'}
        </div>
      </>
    ),
  };
  return {
    title: es ? 'Montar un SaaS con planes' : 'Set up a SaaS with plans',
    label: es ? 'Cómo hacerlo' : 'How to run it',
    items: [command, prompt, agent],
  };
}

export function ThreeWaysDemo({ lang }: { lang: Lang }) {
  const { title, label, items } = ways(lang);
  const [active, setActive] = useState(items[0]!.id);
  const way = items.find((w) => w.id === active) ?? items[0]!;
  return (
    <div className="overflow-hidden rounded-2xl border border-[#1f2836] bg-[#05070a] shadow-[0_24px_80px_-30px_var(--tenshi-halo)]">
      <div
        role="tablist"
        aria-label={label}
        className="flex flex-wrap items-center gap-1.5 border-b border-[#1f2836] bg-[#0d1117] p-2.5"
      >
        {items.map((w) => {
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
        <span className="ml-auto pr-2 font-mono text-xs text-[#a9b5c6]">{title}</span>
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
