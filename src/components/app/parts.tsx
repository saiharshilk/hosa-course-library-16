"use client";

import { PASS_SHARE } from "@/lib/hosa-config";
import type { Attempt } from "@/lib/progress";

/* Building blocks for the study pages, from the rating sheet's own parts: a form panel on a
   clipboard with a coloured name tab on its top edge, ruled rows, a topic-weight bar, and a
   score line with the 70% mark. */

type Tone = "field" | "sun" | "coral" | "ink";
const TAB: Record<Tone, string> = {
  field: "bg-field text-linen",
  sun: "bg-sun text-ink",
  coral: "bg-coral-r2 text-white",
  ink: "bg-ink text-paper",
};

/** A clinical form panel: a name tab on the top edge, an optional form code on the right, a
    white sheet with a hairline border. `clip` adds the clipboard clip at the top centre. */
export function FormPanel({
  tab,
  tone = "field",
  code,
  clip = false,
  className = "",
  bodyClass = "",
  id,
  children,
}: {
  tab: React.ReactNode;
  tone?: Tone;
  code?: React.ReactNode;
  clip?: boolean;
  className?: string;
  bodyClass?: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={`relative pt-[30px] ${className}`}>
      <div className="absolute left-0 right-0 top-0 flex items-end justify-between">
        <h2 id={id} className={`inline-flex h-[30px] items-center rounded-t-[8px] px-3.5 text-[14px] font-semibold ${TAB[tone]}`}>
          {tab}
        </h2>
        {code && <span className="num pb-1.5 text-[12.5px] text-muted">{code}</span>}
      </div>
      {clip && (
        <span aria-hidden className="absolute left-1/2 top-[22px] z-10 h-[14px] w-[64px] -translate-x-1/2 rounded-[4px] border border-[#aab6b4] bg-[#dfe5e3]" />
      )}
      <div className={`rounded-[10px] rounded-tl-none border border-line bg-surface ${bodyClass}`}>{children}</div>
    </section>
  );
}

/** A plain section label for open (unboxed) content: a short coloured rule and the name. */
export function SectionLabel({ children, id, tone = "field", aside }: { children: React.ReactNode; id?: string; tone?: Tone; aside?: React.ReactNode }) {
  const bar = tone === "sun" ? "bg-sun" : tone === "coral" ? "bg-coral-r2" : tone === "ink" ? "bg-ink" : "bg-field";
  return (
    <div className="mb-4 flex items-end justify-between gap-4 border-b border-ink/80 pb-2">
      <h2 id={id} className="display flex items-center gap-2.5 text-[24px] md:text-[26px]" style={{ fontWeight: 700 }}>
        <span className={`h-[18px] w-[5px] rounded-[1px] ${bar}`} aria-hidden />
        {children}
      </h2>
      {aside && <div className="pb-0.5 text-[13.5px] text-muted">{aside}</div>}
    </div>
  );
}

/** Test topics with weights ("Specimen collection: 16%") as one ruled bar plus a legend. */
const SHADES = ["#0f5c57", "#2f7d76", "#5a9d95", "#8fbdb5", "#bcd9d3", "#e2674f", "#f2c14e", "#d8cfbb", "#a9b7b5", "#6c8481"];
export function parseTopics(topics: string[]) {
  return topics.map((t) => {
    const m = t.match(/^(.*?):\s*(\d+(?:\.\d+)?)%\s*$/);
    return m ? { name: m[1].trim(), w: Number(m[2]) } : { name: t, w: 0 };
  });
}
export function TopicWeights({ topics, compact = false }: { topics: string[]; compact?: boolean }) {
  const rows = parseTopics(topics);
  const weighted = rows.filter((r) => r.w > 0);
  if (!weighted.length) {
    return (
      <ul className="columns-1 gap-8 text-[15px] sm:columns-2">
        {rows.map((r) => (
          <li key={r.name} className="break-inside-avoid border-b border-line py-2">
            {r.name}
          </li>
        ))}
      </ul>
    );
  }
  const sorted = [...weighted].sort((a, b) => b.w - a.w);
  return (
    <div>
      <div className="flex h-3 overflow-hidden rounded-[2px]" role="img" aria-label={sorted.map((r) => `${r.name} ${r.w}%`).join(", ")}>
        {sorted.map((r, i) => (
          <span key={r.name} className="h-full border-r border-surface last:border-r-0" style={{ width: `${r.w}%`, background: SHADES[i % SHADES.length] }} />
        ))}
      </div>
      <ol className={`mt-4 grid gap-x-8 ${compact ? "" : "sm:grid-cols-2"}`}>
        {sorted.map((r, i) => (
          <li key={r.name} className="grid grid-cols-[12px_1fr_auto] items-baseline gap-x-3 border-b border-line py-2 text-[14.5px]">
            <span className="h-2.5 w-2.5 translate-y-[1px] rounded-[1px]" style={{ background: SHADES[i % SHADES.length] }} aria-hidden />
            <span className="min-w-0">{r.name}</span>
            <span className="num font-medium">{r.w}%</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** A small line of scores over time, with the 70% mark drawn across. */
export function ScoreLine({ attempts, height = 96, width = 320 }: { attempts: Attempt[]; height?: number; width?: number }) {
  const pts = attempts.slice(-14);
  const W = width;
  const H = height;
  const pad = 8;
  if (pts.length === 0) return null;
  const x = (i: number) => (pts.length === 1 ? W / 2 : pad + (i * (W - pad * 2)) / (pts.length - 1));
  const y = (s: number) => H - pad - s * (H - pad * 2);
  const share = (a: Attempt) => (a.of ? a.got / a.of : 0);
  const d = pts.map((a, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(share(a)).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={`Scores over your last ${pts.length} attempts: ${pts.map((a) => Math.round(share(a) * 100) + "%").join(", ")}`}>
      <line x1={0} x2={W} y1={y(PASS_SHARE)} y2={y(PASS_SHARE)} stroke="var(--ink)" strokeWidth={1} strokeDasharray="3 3" opacity={0.45} />
      <text x={W - 2} y={y(PASS_SHARE) - 4} textAnchor="end" fontSize={W > 400 ? 13 : 10} fill="var(--muted)">
        70%
      </text>
      <path d={d} fill="none" stroke="var(--field)" strokeWidth={W > 400 ? 2.5 : 2} strokeLinejoin="round" strokeLinecap="round" />
      {pts.map((a, i) => (
        <circle key={i} cx={x(i)} cy={y(share(a))} r={W > 400 ? 5 : 3.2} fill={share(a) >= PASS_SHARE ? "var(--field)" : "var(--surface)"} stroke="var(--field)" strokeWidth={1.5} />
      ))}
    </svg>
  );
}

/** A thin share bar with the 70% tick; `empty` draws the untried state. */
export function Meter({ share, empty = false, className = "" }: { share: number; empty?: boolean; className?: string }) {
  const pass = share >= PASS_SHARE;
  return (
    <span className={`relative block h-[6px] rounded-[1px] bg-[#e4eae8] ${className}`} aria-hidden>
      {!empty && <span className={`absolute inset-y-0 left-0 rounded-[1px] ${pass ? "bg-field" : "bg-coral-r2"}`} style={{ width: `${Math.min(100, share * 100)}%` }} />}
      <span className="absolute -top-[3px] h-[12px] w-px bg-ink/70" style={{ left: `${PASS_SHARE * 100}%` }} />
    </span>
  );
}

export const ago = (t: number) => {
  const d = Math.floor((Date.now() - t) / 86400000);
  if (d <= 0) return "Today";
  if (d === 1) return "Yesterday";
  if (d < 14) return `${d} days ago`;
  return new Date(t).toLocaleDateString(undefined, { month: "short", day: "numeric" });
};
