import type { Metadata } from "next";
import { Course } from "@/components/app/pages/Course";

export const metadata: Metadata = { title: "Course" };

export default function Page() {
  return <Course />;
}
