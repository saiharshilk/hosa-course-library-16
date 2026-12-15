import { Suspense } from "react";
import type { Metadata } from "next";
import { SkillRun } from "@/components/app/pages/SkillRun";
import { EVENTS } from "@/lib/hosa-config";

export const metadata: Metadata = { title: "Practise a skill" };

/** Every skill on every event's rating sheets, so a static export has a page for each. */
export function generateStaticParams() {
  return [...new Set(EVENTS.flatMap((e) => e.skills.map((s) => s.id)))].map((skill) => ({ skill }));
}

async function Run({ params }: { params: Promise<{ skill: string }> }) {
  const { skill } = await params;
  return <SkillRun key={skill} skillId={decodeURIComponent(skill)} />;
}

export default function Page({ params }: { params: Promise<{ skill: string }> }) {
  return (
    <Suspense fallback={null}>
      <Run params={params} />
    </Suspense>
  );
}
