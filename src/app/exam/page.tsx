import type { Metadata } from "next";
import { ExamRoom } from "@/components/rooms/ExamRoom";

export const metadata: Metadata = { title: "Exam Hall" };

export default function Page() {
  return <ExamRoom />;
}
