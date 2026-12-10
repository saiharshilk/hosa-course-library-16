"use client";

import { useEffect, useState } from "react";
import { loadAttempts, type Attempt } from "@/lib/progress";

/** Saved attempts on this device, read after mount. */
export function useAttempts() {
  const [attempts, setAttempts] = useState<Attempt[] | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads localStorage once after mount
    setAttempts(loadAttempts());
  }, []);
  return attempts;
}

/** A small segmented control. Buttons with aria-pressed, keyboard reachable. */
export function Segmented<T extends string>({ label, options, value, onPick }: { label: string; options: { id: T; name: string }[]; value: T; onPick: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="inline-flex max-w-full flex-wrap gap-px overflow-hidden rounded-[6px] border border-line bg-line">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={o.id === value}
          onClick={() => onPick(o.id)}
          className={`h-8 px-3 text-[13.5px] transition-colors ${o.id === value ? "bg-mint font-medium text-teal-deep" : "bg-surface text-ink/80 hover:bg-paper"}`}
        >
          {o.name}
        </button>
      ))}
    </div>
  );
}

/** Page-level tabs (underline style). */
export function Tabs<T extends string>({ label, tabs, value, onPick }: { label: string; tabs: { id: T; name: string }[]; value: T; onPick: (v: T) => void }) {
  return (
    <div role="tablist" aria-label={label} className="mb-6 flex gap-6 border-b border-line">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          id={`tab-${t.id}`}
          aria-selected={t.id === value}
          aria-controls={`panel-${t.id}`}
          onClick={() => onPick(t.id)}
          className={`-mb-px border-b-2 pb-2.5 text-[15px] transition-colors ${t.id === value ? "border-teal font-medium text-ink" : "border-transparent text-muted hover:text-ink"}`}
        >
          {t.name}
        </button>
      ))}
    </div>
  );
}

export const norm = (s: string) => s.trim().toLowerCase();
