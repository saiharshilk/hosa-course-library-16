import type { Metadata } from "next";
import { Test } from "@/components/app/pages/Test";

export const metadata: Metadata = { title: "Written test" };

export default function Page() {
  return <Test />;
}
