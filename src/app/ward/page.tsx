import type { Metadata } from "next";
import { WardRoom } from "@/components/rooms/WardRoom";

export const metadata: Metadata = { title: "Rounds Ward" };

export default function Page() {
  return <WardRoom />;
}
