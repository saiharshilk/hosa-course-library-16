import type { RoomData } from "../types";

/* Resource Library. Floor props (world AABBs):
   case A x -5.9..-3.1 z -4.55..-3.85 | case B x -2.9..-0.1 same z | case C (left wall) x -7.9..-7.2 z -2.0..1.2
   chapter rack x 4.05..5.95 z -4.5..-3.8 | reading table x 1.2..3.4 z -0.9..0.1
   chairs (1.8,0.85) (2.8,0.85) (2.3,-1.5) | armchair x 6.9..7.8 z 1.3..2.3 | plant (7,0.2) r.4
   book cart x 6.7..7.3 z -1.9..-0.7 | globe (-6.2,2.3) r.4 | host (-5.2,-2.9) */
const data: RoomData = {
  spots: [
    { id: "events", label: "the event shelf", stand: [-3.0, -2.9], partner: [-1.9, -2.9], face: Math.PI, r: 0.5, color: "#8fb8f5", cam: { pos: [-3.0, 3.2, 1.3], look: [-3.0, 1.6, -3.4] } },
    { id: "chapters", label: "the chapter rack", stand: [5.0, -2.6], partner: [6.1, -2.6], face: Math.PI, r: 0.5, color: "#8fb8f5", cam: { pos: [5.0, 3.2, 1.6], look: [5.0, 1.4, -3.0] } },
  ],
  boxes: [
    [-5.95, -4.6, -3.05, -3.8], // case A
    [-2.95, -4.6, -0.05, -3.8], // case B
    [-8, -2.1, -7.15, 1.3], // case C
    [4.0, -4.6, 6.0, -3.75], // chapter rack
    [1.15, -0.95, 3.45, 0.15], // reading table
    [1.5, 0.55, 2.1, 1.15], // chair
    [2.5, 0.55, 3.1, 1.15], // chair
    [2.0, -1.85, 2.6, -1.15], // chair
    [6.8, 1.2, 8, 2.4], // armchair
    [6.5, -0.3, 7.5, 0.7], // plant
    [6.65, -2.0, 7.4, -0.6], // book cart
    [-6.7, 1.8, -5.7, 2.8], // globe
    [-5.65, -3.4, -4.75, -2.4], // host
  ],
  host: { pos: [-5.2, 0, -2.9], scale: 1.3, costume: "coach", color: "#8fb8f5", head: 1.9, name: "Librarian" },
  wall: ["#f3f8f6", "#8fb8f5"],
};
export default data;
