import type { Metadata } from "next";
import { BuzzRoom } from "@/components/rooms/BuzzRoom";

export const metadata: Metadata = { title: "Terminology Buzzer" };

export default function Page() {
  return <BuzzRoom />;
}
