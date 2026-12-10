import type { Metadata } from "next";
import { Drills } from "@/components/app/pages/Drills";

export const metadata: Metadata = { title: "Topic drills" };

export default function Page() {
  return <Drills />;
}
