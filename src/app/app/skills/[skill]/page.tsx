import { Suspense } from "react";
import type { Metadata } from "next";
import { SkillRun } from "@/components/app/pages/SkillRun";

export const metadata: Metadata = { title: "Practise a skill" };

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
