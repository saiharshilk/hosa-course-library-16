import type { Metadata } from "next";
import { SkillsRoom } from "@/components/rooms/SkillsRoom";

export const metadata: Metadata = { title: "Skills Lab" };

export default function Page() {
  return <SkillsRoom />;
}
