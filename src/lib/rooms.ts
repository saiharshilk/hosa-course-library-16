/* The eight rooms off the hospital corridor. Content per room: see ROOMS.md. */

export type RoomId = "skills" | "exam" | "ward" | "buzz" | "nook" | "supply" | "library" | "trophy";

export interface Room {
  id: RoomId;
  name: string;
  href: string;
  /** what you do inside, in one plain line */
  does: string;
  color: string; // door, sign and wayfinding stripe colour
  /** door position along the corridor's back wall (x) */
  x: number;
}

export const ROOMS: Room[] = [
  { id: "ward", name: "Rounds Ward", href: "/ward", does: "Ten quick questions on one topic", color: "#fbe38a", x: -11.55 },
  { id: "exam", name: "Exam Hall", href: "/exam", does: "Your event's written test, on the clock", color: "#9fd6e8", x: -8.25 },
  { id: "buzz", name: "Terminology Buzzer", href: "/buzz", does: "Buzz in on medical terms before your partner", color: "#ffb27a", x: -4.95 },
  { id: "supply", name: "Supply Room", href: "/supply", does: "Pick the right equipment for each skill", color: "#a6e3d3", x: -1.65 },
  { id: "skills", name: "Skills Lab", href: "/skills", does: "Perform a skill while the evaluator ticks the checklist", color: "#f6a6a6", x: 1.65 },
  { id: "library", name: "Resource Library", href: "/library", does: "Your event at a glance: rounds, skills and chapters", color: "#8fb8f5", x: 4.95 },
  { id: "nook", name: "Flashcard Nook", href: "/nook", does: "Flip terms and put skill steps in order", color: "#c9bff0", x: 8.25 },
  { id: "trophy", name: "Trophy Room", href: "/trophy", does: "Your best scores and what to practise next", color: "#f7c948", x: 11.55 },
];

export const roomById = (id: RoomId) => ROOMS.find((r) => r.id === id)!;
