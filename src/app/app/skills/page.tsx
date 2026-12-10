import type { Metadata } from "next";
import { Skills } from "@/components/app/pages/Skills";

export const metadata: Metadata = { title: "Skills" };

export default function Page() {
  return <Skills />;
}
